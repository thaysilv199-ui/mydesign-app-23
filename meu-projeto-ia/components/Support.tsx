
import React from 'react';
import { MessageCircle, HelpCircle, Zap, ShieldCheck } from 'lucide-react';

const Support: React.FC = () => {
  const WHATSAPP_LINK = "https://wa.me/message/MYQ6HDG33HSJD1";

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12 bg-black min-h-screen">
      <header className="space-y-2 text-center md:text-left">
        <div className="flex items-center gap-2 text-red-600 font-black text-xs uppercase tracking-[0.3em] justify-center md:justify-start">
          <HelpCircle size={14} />
          Central de Suporte MyDesign
        </div>
        <h1 className="text-4xl font-black uppercase italic">Como podemos <span className="text-red-600">ajudar?</span></h1>
        <p className="text-gray-500 font-medium">Suporte exclusivo para nossos assinantes Elite.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#0a0a0a] border border-white/5 rounded-[3rem] p-10 space-y-8 hover:border-red-600/30 transition-all group">
          <div className="w-16 h-16 rounded-2xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-all">
            <MessageCircle size={32} />
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-black uppercase italic">WhatsApp Direto</h3>
            <p className="text-gray-500 font-medium text-sm leading-relaxed">
              Dúvidas sobre sua assinatura, faturamento ou suporte técnico prioritário.
            </p>
            <button 
              onClick={() => window.open(WHATSAPP_LINK, '_blank')}
              className="w-full py-5 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-2xl font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-xl shadow-[#25D366]/10"
            >
              Falar com Consultor
            </button>
          </div>
        </div>

        <div className="bg-[#0a0a0a] border border-white/5 rounded-[3rem] p-10 space-y-8 hover:border-red-600/30 transition-all group">
          <div className="w-16 h-16 rounded-2xl bg-red-600/10 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
            <ShieldCheck size={32} />
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-black uppercase italic">Elite Engine</h3>
            <p className="text-gray-500 font-medium text-sm leading-relaxed">
              O MyDesign utiliza servidores de processamento neural de alto custo para garantir resultados ultra-realistas.
            </p>
          </div>
        </div>
      </div>

      <section className="space-y-6">
        <h2 className="text-xl font-black uppercase italic border-l-4 border-red-600 pl-4">Dúvidas Frequentes (FAQ)</h2>
        <div className="space-y-4">
          <FAQItem 
            question="O sistema possui plano gratuito?" 
            answer="Não. O MyDesign é uma ferramenta profissional de alto desempenho que exige processamento dedicado. Oferecemos planos de assinatura para manter a qualidade superior de todas as gerações."
          />
          <FAQItem 
            question="Como funciona o suporte para assinantes?" 
            answer="Todos os membros Elite possuem canal direto via WhatsApp para resolução de problemas de acesso ou dúvidas sobre as ferramentas de IA."
          />
          <FAQItem 
            question="Posso cancelar minha assinatura quando quiser?" 
            answer="Sim, a gestão da assinatura é flexível. No entanto, o acesso às ferramentas de edição avançada e geração 4K é interrompido ao final do período pago."
          />
        </div>
      </section>
    </div>
  );
};

const FAQItem: React.FC<{ question: string, answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-all"
      >
        <span className="font-black uppercase italic text-xs tracking-widest">{question}</span>
        <Zap size={14} className={`text-red-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="p-6 pt-0 text-sm text-gray-500 font-medium leading-relaxed animate-in slide-in-from-top-2">
          {answer}
        </div>
      )}
    </div>
  );
};

export default Support;
