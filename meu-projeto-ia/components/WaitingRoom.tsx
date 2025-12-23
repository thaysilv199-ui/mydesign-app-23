
import React from 'react';
import { MessageCircle, Zap, RefreshCcw, Lock } from 'lucide-react';

interface WaitingRoomProps {
  userName: string;
  plan: string;
  isBlocked?: boolean;
  onRefresh: () => void;
}

const LogoM = ({ size = 48, className = "" }) => (
  <div className={`flex items-center justify-center bg-red-600 rounded-2xl font-black italic text-white shadow-lg shadow-red-600/30 ${className}`} style={{ width: size, height: size, fontSize: size * 0.6 }}>
    M
  </div>
);

const WaitingRoom: React.FC<WaitingRoomProps> = ({ userName, plan, isBlocked, onRefresh }) => {
  const WHATSAPP_LINK = "https://wa.me/message/MYQ6HDG33HSJD1";

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/5 blur-[150px] rounded-full"></div>
      
      <div className="bg-[#0a0a0a] border border-white/5 max-w-xl w-full p-12 md:p-20 rounded-[4rem] text-center space-y-10 relative z-10 shadow-2xl">
        <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 border-4 border-red-600/10 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-t-red-600 rounded-full animate-spin"></div>
          {isBlocked ? (
            <div className="relative z-10 p-4 bg-red-600 rounded-2xl shadow-2xl">
              <Lock size={32} className="text-white" />
            </div>
          ) : (
            <LogoM size={64} className="relative z-10 animate-pulse" />
          )}
        </div>

        <div className="space-y-4">
          <div className="flex justify-center">
             <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${isBlocked ? 'bg-red-600 text-white' : 'bg-red-600/10 text-red-600'}`}>
               {isBlocked ? 'Assinatura Bloqueada' : 'Protocolo de Ativação'}
             </span>
          </div>
          <h1 className="text-4xl font-black uppercase italic">
            {isBlocked ? 'Acesso Interrompido' : 'Em Análise...'}
          </h1>
          <p className="text-gray-500 font-medium leading-relaxed">
            Olá, <span className="text-white font-black">{userName}</span>! {isBlocked ? (
              <>Sua assinatura do plano <span className="text-red-600 font-black">{plan}</span> expirou ou foi bloqueada. Regularize seu pagamento para continuar criando designs de elite.</>
            ) : (
              <>Seu plano <span className="text-red-600 font-black">{plan}</span> está em fase de ativação manual pela nossa equipe.</>
            )}
          </p>
        </div>

        <div className="space-y-4 pt-6">
          <button 
            onClick={onRefresh}
            className="w-full py-5 bg-white text-black font-black rounded-2xl hover:bg-gray-200 transition-all flex items-center justify-center gap-3 shadow-xl uppercase tracking-widest text-sm italic"
          >
            <RefreshCcw size={20} />
            Verificar Status
          </button>
          
          <button 
            onClick={() => window.open(WHATSAPP_LINK, '_blank')}
            className="w-full py-5 bg-[#25D366] text-white font-black rounded-2xl hover:bg-[#128C7E] transition-all flex items-center justify-center gap-3 shadow-2xl uppercase tracking-widest text-sm italic"
          >
            <MessageCircle size={24} />
            Falar com Suporte
          </button>
        </div>

        <div className="pt-6">
           <p className="text-[10px] text-gray-600 uppercase tracking-[0.2em] font-medium">
             {isBlocked ? 'O desbloqueio é imediato após a confirmação do Pix.' : 'A liberação ocorre em até 15 minutos após o envio do comprovante.'}
           </p>
        </div>
      </div>
    </div>
  );
};

export default WaitingRoom;
