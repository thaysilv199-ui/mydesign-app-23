
import React, { useState, useRef, useEffect } from 'react';
import { User, ChatMessage } from '../types';
import { 
  orchestrateTask, 
  editImage, 
  removeBackground, 
  upscaleImage, 
  adjustColors
} from '../services/gemini';
import { 
  Send, Brain, Download, 
  Mic, MicOff, Zap, Plus, Palette, Eraser, Wand2, Image as ImageIcon
} from 'lucide-react';

interface ImageEditorProps {
  user: User | null;
}

const LogoM = ({ size = 24, className = "" }) => (
  <div className={`flex items-center justify-center bg-red-600 rounded-lg font-black italic text-white ${className}`} style={{ width: size, height: size, fontSize: size * 0.6 }}>
    M
  </div>
);

const ImageEditor: React.FC<ImageEditorProps> = ({ user }) => {
  const [image, setImage] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handler para Ctrl + V (Colar Imagem)
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          const blob = items[i].getAsFile();
          if (blob) {
            const reader = new FileReader();
            reader.onload = (event) => {
              const base64 = event.target?.result as string;
              setImage(base64);
              setMessages(prev => [...prev, { role: 'ai', content: 'Imagem colada com sucesso da área de transferência!' }]);
            };
            reader.readAsDataURL(blob);
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const startVoiceCapture = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputText(transcript);
    };
    recognition.start();
  };

  const handleSendMessage = async (customText?: string) => {
    const textToProcess = customText || inputText;
    if (!textToProcess.trim() || !image || isProcessing) return;

    setInputText('');
    setMessages(prev => [...prev, { role: 'user', content: textToProcess }]);
    setIsProcessing(true);

    try {
      let result = image;
      const plan = await orchestrateTask(image, textToProcess);
      
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: plan.tool !== 'chat' ? plan.response : (plan.response || "Processando seu pedido...")
      }]);

      if (plan.tool !== 'chat') {
        switch (plan.tool) {
          case 'background': result = await removeBackground(image); break;
          case 'upscale': result = await upscaleImage(image); break;
          case 'colors': result = await adjustColors(image); break;
          case 'edit': result = await editImage(image, textToProcess); break;
        }
      }
      
      setImage(result);
      setMessages(prev => [...prev, { role: 'ai', content: `Alterações aplicadas com sucesso.` }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: 'Tive um problema ao editar. Tente novamente com uma instrução clara.' }]);
    } finally {
      setIsProcessing(false);
    }
  };

  const suggestions = [
    { icon: <Palette size={14} />, label: "Mudar cor", prompt: "Mude a cor principal para um tom vibrante" },
    { icon: <Eraser size={14} />, label: "Remover Fundo", prompt: "Remova o fundo desta imagem" },
    { icon: <Wand2 size={14} />, label: "Melhorar IA", prompt: "Melhore a qualidade e nitidez desta imagem" },
  ];

  return (
    <div className="h-screen flex flex-col md:flex-row bg-black overflow-hidden">
      <div className="w-full md:w-[450px] border-r border-white/5 flex flex-col bg-[#050505] shadow-2xl relative z-20">
        <header className="p-8 border-b border-white/5 bg-[#0a0a0a]/50 backdrop-blur-md">
          <div className="flex items-center gap-3 mb-2">
            <LogoM size={32} />
            <h2 className="text-xl font-black uppercase italic tracking-tighter">Editor <span className="text-red-600">IA</span></h2>
          </div>
          <div className="flex items-center gap-2 text-[9px] font-black text-gray-500 uppercase tracking-[0.2em]">
            <Zap size={10} className="text-red-600" />
            Processamento Neural Ativado
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {!image && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-30">
              <div className="p-10 border-2 border-dashed border-white/10 rounded-[3rem] w-full">
                <Brain size={64} className="text-red-600 mx-auto mb-6" />
                <p className="text-sm font-black uppercase tracking-widest">Aguardando Imagem</p>
                <p className="text-[10px] font-bold mt-2 uppercase">Use Ctrl+V ou clique no botão +</p>
              </div>
            </div>
          )}

          {image && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-2">
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    disabled={isProcessing}
                    onClick={() => handleSendMessage(s.prompt)}
                    className="flex items-center gap-3 p-4 bg-white/5 border border-white/5 hover:border-red-600/50 rounded-2xl text-left transition-all group disabled:opacity-30"
                  >
                    <div className="w-8 h-8 rounded-lg bg-red-600/10 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                      {s.icon}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-white">{s.label}</span>
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} animate-in slide-in-from-bottom-2`}>
                    <div className={`max-w-[85%] p-5 rounded-2xl text-sm font-medium ${msg.role === 'user' ? 'bg-red-600 shadow-lg shadow-red-600/20 text-white' : 'bg-[#0a0a0a] border border-white/10 text-gray-300'}`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-[#0a0a0a] border-t border-white/5">
          <div className="relative flex items-center gap-2">
            <button 
              onClick={startVoiceCapture}
              className={`p-4 rounded-2xl transition-all ${isListening ? 'bg-red-600 text-white animate-pulse shadow-lg' : 'bg-white/5 text-gray-500 hover:text-white'}`}
            >
              {isListening ? <Mic size={20} /> : <MicOff size={20} />}
            </button>
            <div className="relative flex-1 group">
              <input 
                disabled={!image || isProcessing}
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                placeholder={image ? "Descreva a alteração..." : "Coloque uma imagem primeiro"}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 pr-12 focus:ring-2 focus:ring-red-600 outline-none transition-all font-bold disabled:opacity-30 placeholder:text-gray-700"
              />
              <button 
                onClick={() => handleSendMessage()} 
                disabled={!inputText.trim() || isProcessing}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-red-600 disabled:opacity-0 transition-opacity"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 relative bg-black flex flex-col p-12 items-center justify-center">
        {image ? (
          <div className="relative group max-w-full">
            {isProcessing && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/80 backdrop-blur-md rounded-[3rem]">
                <div className="flex flex-col items-center gap-6">
                  <div className="relative w-20 h-20">
                    <div className="absolute inset-0 border-4 border-red-600/10 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-t-red-600 rounded-full animate-spin"></div>
                  </div>
                  <p className="text-xl font-black uppercase italic animate-pulse tracking-widest">Processando...</p>
                </div>
              </div>
            )}
            <img 
              src={image} 
              className="max-w-full max-h-[85vh] rounded-[3rem] shadow-[0_0_100px_rgba(0,0,0,1)] border border-white/10" 
              alt="Editor Result" 
            />
            <div className="absolute top-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-all">
              <button 
                onClick={() => {const l=document.createElement('a');l.href=image;l.download='mydesign-edit.png';l.click();}} 
                className="p-4 bg-black/80 text-white rounded-2xl backdrop-blur-xl border border-white/10 hover:bg-red-600 transition-all shadow-2xl"
              >
                <Download size={24} />
              </button>
              <button 
                onClick={() => setImage(null)}
                className="p-4 bg-black/80 text-white rounded-2xl backdrop-blur-xl border border-white/10 hover:bg-red-600 transition-all shadow-2xl"
              >
                <Plus size={24} className="rotate-45" />
              </button>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center gap-8 group"
          >
            <div className="w-32 h-32 rounded-[2.5rem] bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-red-600 transition-all group-hover:scale-110 shadow-2xl">
              <Plus size={48} className="text-gray-600 group-hover:text-red-600 transition-colors" />
            </div>
            <div className="text-center space-y-2">
              <p className="font-black uppercase tracking-[0.5em] text-gray-500">Enviar Imagem</p>
              <p className="text-[10px] font-bold text-gray-700 uppercase tracking-widest">ou use Ctrl + V para colar</p>
            </div>
          </button>
        )}
        
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = (ev) => setImage(ev.target?.result as string);
              reader.readAsDataURL(file);
            }
          }} 
          className="hidden" 
          accept="image/*" 
        />
      </div>
    </div>
  );
};

export default ImageEditor;
