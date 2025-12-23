
import React from 'react';
import { GeneratedImage, AppState, User } from '../types';
import { Image as ImageIcon, ArrowRight, Zap, History, HelpCircle, Sparkles } from 'lucide-react';

interface DashboardProps {
  history: GeneratedImage[];
  user: User | null;
  onAction: (view: AppState['activeView']) => void;
}

const LogoM = ({ size = 24, className = "" }) => (
  <div className={`flex items-center justify-center bg-red-600 rounded-lg font-black italic text-white ${className}`} style={{ width: size, height: size, fontSize: size * 0.6 }}>
    M
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ history, user, onAction }) => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10 bg-black min-h-screen">
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-red-600 font-black text-xs uppercase tracking-[0.3em]">
          <Zap size={14} />
          Acesso Elite Desbloqueado
        </div>
        <h1 className="text-4xl font-black uppercase italic">Dashboard <span className="text-red-600">MyDesign</span></h1>
        <p className="text-gray-500 font-medium">Sua central criativa sem limites de geração.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ActionCard 
          icon={<LogoM size={32} />}
          title="Novo Design"
          description="Gere imagens ultra-realistas agora."
          onClick={() => onAction('creator')}
          gradient="from-red-600/10"
        />
        <ActionCard 
          icon={<ImageIcon className="text-red-600" />}
          title="Editor IA"
          description="Edite com comandos de voz."
          onClick={() => onAction('editor')}
          gradient="from-red-600/10"
        />
        <ActionCard 
          icon={<History className="text-red-600" />}
          title="Biblioteca"
          description="Seus designs salvos."
          onClick={() => onAction('history')}
          gradient="from-red-600/10"
        />
        <ActionCard 
          icon={<HelpCircle className="text-red-600" />}
          title="Suporte"
          description="Central de ajuda."
          onClick={() => onAction('support')}
          gradient="from-red-600/10"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
         <StatItem label="Total Criado" value={history.length.toString()} icon={<Zap size={16} />} color="bg-red-600" />
         <StatItem label="Limite Mensal" value="∞" icon={<Sparkles size={16} />} />
         <StatItem label="Nível" value="Premium Elite" highlight />
      </div>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black uppercase italic">Criações Recentes</h2>
          <button onClick={() => onAction('history')} className="text-red-500 hover:text-red-400 flex items-center gap-1 text-[10px] font-black uppercase tracking-widest">
            Ver Tudo <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {history.slice(0, 12).map((img) => (
            <div key={img.id} className="aspect-square bg-white/5 rounded-2xl overflow-hidden group cursor-pointer relative border border-white/5 hover:border-red-600/50 transition-all">
               <img src={img.url} alt={img.prompt} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-3 flex items-end">
                 <p className="text-[9px] font-bold text-white uppercase line-clamp-2">{img.prompt}</p>
               </div>
            </div>
          ))}
          {history.length === 0 && (
            <div className="col-span-full py-24 text-center border-2 border-dashed border-white/5 rounded-[3rem]">
              <p className="text-gray-600 mb-6 font-bold uppercase tracking-widest">Inicie sua primeira criação.</p>
              <button onClick={() => onAction('creator')} className="px-10 py-4 bg-red-600 text-white rounded-xl font-black uppercase tracking-widest hover:bg-red-700 transition-all flex items-center justify-center gap-3">
                <LogoM size={20} /> Criar Agora
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

const ActionCard: React.FC<{ icon: React.ReactNode, title: string, description: string, onClick: () => void, gradient: string }> = ({ icon, title, description, onClick, gradient }) => (
  <button 
    onClick={onClick}
    className="p-6 rounded-[2rem] bg-[#0a0a0a] text-left transition-all hover:scale-[1.02] border border-white/5 relative overflow-hidden group flex flex-col"
  >
    <div className={`absolute inset-0 bg-gradient-to-br ${gradient} to-transparent -z-10 opacity-0 group-hover:opacity-100 transition-opacity`}></div>
    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-red-600 group-hover:text-white transition-all">
      {icon}
    </div>
    <h3 className="text-sm font-black uppercase italic mb-1">{title}</h3>
    <p className="text-gray-600 font-medium text-[10px] leading-tight">{description}</p>
  </button>
);

const StatItem: React.FC<{ label: string, value: string, color?: string, icon?: React.ReactNode, highlight?: boolean }> = ({ label, value, color, icon, highlight }) => (
  <div className={`p-6 rounded-2xl bg-[#0a0a0a] border border-white/5 ${highlight ? 'bg-red-600/5 border-red-900/40' : ''}`}>
    <div className="flex items-center gap-2 text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-3">
      {icon}
      {label}
    </div>
    <span className={`text-3xl font-black ${highlight ? 'text-red-600' : 'text-white'}`}>{value}</span>
  </div>
);

export default Dashboard;
