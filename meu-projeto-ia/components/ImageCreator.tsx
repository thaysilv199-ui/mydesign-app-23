
import React, { useState } from 'react';
import { generateImage } from '../services/gemini';
import { GeneratedImage, User, ImageGenConfig } from '../types';
import { Download, Edit3, Image as ImageIcon, Mic, MicOff, Zap, Sparkles, Settings2 } from 'lucide-react';

interface ImageCreatorProps {
  user: User | null;
  historyCount: number;
  onImageGenerated: (image: GeneratedImage) => void;
  onEdit: (image: GeneratedImage) => void;
}

const LogoM = ({ size = 24, className = "" }) => (
  <div className={`flex items-center justify-center bg-red-600 rounded-lg font-black italic text-white ${className}`} style={{ width: size, height: size, fontSize: size * 0.6 }}>
    M
  </div>
);

const STYLES = ['Publicitário', 'Minimalista', 'Cinematográfico', 'Criativo', 'Realista', 'Artístico'];
const TYPES = ['Post Redes Sociais', 'Story', 'Anúncio', 'Capa', 'Banner', 'Criativo Publicitário'];
const LIGHTINGS = ['Estúdio Profissional', 'Luz Suave', 'Luz Natural', 'Iluminação Cinematográfica'];

const ImageCreator: React.FC<ImageCreatorProps> = ({ user, historyCount, onImageGenerated, onEdit }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [genConfig, setGenConfig] = useState<ImageGenConfig>({
    style: STYLES[0],
    type: TYPES[0],
    lighting: LIGHTINGS[0]
  });

  const startVoiceCapture = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setPrompt(prev => (prev ? prev + " " : "") + transcript);
    };
    recognition.start();
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    try {
      const data = await generateImage(prompt, genConfig);
      setResult(data.url);
      onImageGenerated({
        id: Date.now().toString(),
        url: data.url,
        prompt: prompt,
        createdAt: Date.now()
      });
    } catch (err: any) {
      alert("Erro ao gerar imagem. Verifique sua conexão ou limite de plano.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12 bg-black min-h-screen">
      <header className="text-center space-y-6">
        <div className="flex justify-center">
           <span className="px-6 py-2 bg-red-600/10 text-red-600 border border-red-600/30 rounded-full text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-2">
             <Zap size={14} /> MyDesign Elite Model v4.0
           </span>
        </div>
        <h1 className="text-7xl font-black tracking-tighter uppercase italic leading-none">Criação <span className="text-red-600">IA</span></h1>
      </header>

      <div className="space-y-6">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-900 rounded-[3rem] blur opacity-20 group-focus-within:opacity-50 transition duration-700"></div>
          <div className="relative bg-[#080808] border border-white/10 rounded-[3rem] p-4 flex flex-col gap-4 shadow-2xl">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex-1 w-full flex items-center gap-4 pl-4">
                <button 
                  onClick={startVoiceCapture}
                  className={`p-6 rounded-2xl transition-all ${isListening ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'bg-white/5 text-gray-500 hover:text-white'}`}
                  title="Captura de Voz"
                >
                  {isListening ? <Mic size={28} /> : <MicOff size={28} />}
                </button>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Descreva o design que você deseja criar..."
                  className="flex-1 bg-transparent border-none focus:ring-0 py-4 text-xl font-bold resize-none min-h-[100px] placeholder:text-gray-800"
                />
              </div>
              <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
                <button
                  onClick={() => setShowConfig(!showConfig)}
                  className={`p-6 rounded-2xl transition-all flex items-center justify-center gap-2 font-black uppercase text-[10px] tracking-widest ${showConfig ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'bg-white/5 text-gray-500 hover:text-white border border-white/5'}`}
                >
                  <Settings2 size={24} />
                  Estilos
                </button>
                <button
                  onClick={handleGenerate}
                  disabled={isLoading || !prompt.trim()}
                  className="flex-1 md:flex-none bg-red-600 hover:bg-red-700 disabled:opacity-30 rounded-3xl px-14 py-8 font-black uppercase tracking-widest flex items-center justify-center gap-4 transition-all shadow-2xl shadow-red-600/40 italic"
                >
                  {isLoading ? (
                    <div className="w-8 h-8 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Sparkles size={24} />
                      Gerar
                    </>
                  )}
                </button>
              </div>
            </div>

            {showConfig && (
              <div className="border-t border-white/5 pt-6 pb-2 px-6 animate-in slide-in-from-top-4 duration-300">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase text-red-600 tracking-[0.2em]">Estilo Visual</p>
                    <div className="flex flex-wrap gap-2">
                      {STYLES.map(s => (
                        <button
                          key={s}
                          onClick={() => setGenConfig({...genConfig, style: s})}
                          className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${genConfig.style === s ? 'bg-red-600 text-white shadow-lg shadow-red-600/10' : 'bg-white/5 text-gray-500 hover:text-white border border-white/5'}`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase text-red-600 tracking-[0.2em]">Tipo de Imagem</p>
                    <div className="flex flex-wrap gap-2">
                      {TYPES.map(t => (
                        <button
                          key={t}
                          onClick={() => setGenConfig({...genConfig, type: t})}
                          className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${genConfig.type === t ? 'bg-red-600 text-white shadow-lg shadow-red-600/10' : 'bg-white/5 text-gray-500 hover:text-white border border-white/5'}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase text-red-600 tracking-[0.2em]">Iluminação</p>
                    <div className="flex flex-wrap gap-2">
                      {LIGHTINGS.map(l => (
                        <button
                          key={l}
                          onClick={() => setGenConfig({...genConfig, lighting: l})}
                          className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${genConfig.lighting === l ? 'bg-red-600 text-white shadow-lg shadow-red-600/10' : 'bg-white/5 text-gray-500 hover:text-white border border-white/5'}`}
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="min-h-[500px] bg-[#030303] border border-white/5 rounded-[5rem] p-10 flex items-center justify-center relative shadow-2xl overflow-hidden">
        {isLoading ? (
          <div className="text-center space-y-10 animate-in fade-in duration-700">
            <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-red-600/5 animate-pulse"></div>
              <div className="absolute inset-0 rounded-full border-4 border-t-red-600 animate-spin"></div>
              <LogoM size={80} className="animate-bounce" />
            </div>
            <p className="font-black text-4xl uppercase italic tracking-tighter">Renderizando Design Elite...</p>
          </div>
        ) : result ? (
          <div className="w-full max-w-4xl space-y-12 animate-in zoom-in duration-700">
            <div className="rounded-[4rem] overflow-hidden shadow-2xl border border-white/10 relative group bg-[#0a0a0a]">
              <img src={result} alt="Result" className="w-full h-auto object-cover" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 pb-12">
                <button onClick={() => {const l = document.createElement('a'); l.href=result; l.download='mydesign.png'; l.click();}} className="px-8 py-4 bg-white text-black rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 hover:bg-red-600 hover:text-white transition-all">
                  <Download size={20} /> Baixar
                </button>
                <button onClick={() => onEdit({ id: 'temp', url: result, prompt, createdAt: Date.now() })} className="px-8 py-4 bg-red-600 text-white rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 hover:bg-red-700 transition-all">
                  <Edit3 size={20} /> Editar
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-800 space-y-10 py-32">
            <ImageIcon size={120} className="mx-auto opacity-[0.03]" />
            <div className="space-y-4">
              <p className="font-black uppercase text-base tracking-[0.6em]">Pronto para Produzir</p>
              <p className="text-[10px] font-medium uppercase tracking-widest opacity-20">Acesso via Assinatura Premium</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageCreator;
