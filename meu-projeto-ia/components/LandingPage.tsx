
import React from 'react';
import { Image as ImageIcon, Zap, ArrowRight, ShieldAlert, Sparkles, Star } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
  onLogin: (type: 'owner' | 'professional' | 'man') => void;
}

const LogoM = ({ size = 32, className = "" }) => (
  <div className={`flex items-center justify-center bg-red-600 rounded-xl font-black italic text-white shadow-lg shadow-red-600/20 ${className}`} style={{ width: size, height: size, fontSize: size * 0.6 }}>
    M
  </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onStart, onLogin }) => {
  return (
    <div className="relative overflow-hidden bg-black text-white min-h-screen flex flex-col">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1000px] bg-gradient-to-b from-red-600/10 via-transparent to-transparent -z-10 pointer-events-none opacity-50"></div>
      
      {/* Navbar */}
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto w-full z-20 relative">
        <div className="flex items-center gap-3 group cursor-pointer">
          <LogoM size={40} className="group-hover:scale-110 transition-transform duration-500" />
          <span className="font-black text-2xl tracking-tighter uppercase italic">MyDesign</span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-[10px] font-black uppercase tracking-[0.2em]">
          <a href="#features" className="text-gray-500 hover:text-white transition-colors">Funcionalidades</a>
          <button onClick={onStart} className="px-8 py-3 bg-red-600 hover:bg-red-700 rounded-full transition-all shadow-xl shadow-red-600/20 active:scale-95">
            Entrar no App
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-12 md:pt-24 pb-32 px-6 flex-1 flex flex-col justify-center">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] animate-fade-in">
              <Sparkles size={14} className="text-red-500" />
              <span>A nova era do design digital</span>
              <div className="w-1 h-1 rounded-full bg-red-500"></div>
              <span className="text-white">v4.0 Elite</span>
            </div>
            
            <div className="space-y-6">
              <h1 className="text-6xl md:text-8xl lg:text-[100px] font-black leading-[0.85] tracking-tighter uppercase italic">
                Crie designs <br />
                <span className="gradient-text">profissionais</span> <br />
                com IA
              </h1>
              <p className="text-lg md:text-xl text-gray-500 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                A ferramenta definitiva para criar imagens de alto impacto, edições inteligentes e gestão completa para o proprietário.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 pt-4">
              <button 
                onClick={onStart} 
                className="w-full sm:w-auto px-12 py-6 bg-red-600 text-white font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-red-700 transition-all group shadow-2xl shadow-red-600/30 uppercase tracking-widest italic text-sm"
              >
                Começar Agora
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
              
              <div className="flex -space-x-3 items-center">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-gray-900 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                  </div>
                ))}
                <div className="pl-6 text-[10px] font-black uppercase tracking-widest text-gray-500">
                  +2.5k designers <span className="text-white">usando hoje</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative lg:block">
            <div className="absolute -inset-10 bg-red-600/20 rounded-full blur-[100px] animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-white/10 to-transparent p-[1px] rounded-[3rem] shadow-2xl overflow-hidden">
              <div className="bg-[#080808] rounded-[3rem] p-2">
                <img 
                  src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000" 
                  alt="MyDesign Preview" 
                  className="rounded-[2.5rem] w-full shadow-2xl border border-white/5 hover:scale-[1.02] transition-transform duration-700 ease-out"
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 right-8 bg-black/80 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl flex items-center gap-4 animate-bounce">
                <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/40">
                  <Star className="text-white" fill="white" size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Qualidade</p>
                  <p className="text-xs font-black uppercase italic">4K Ultra HD</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6 border-t border-white/5 bg-[#030303]" id="features">
        <div className="max-w-7xl mx-auto text-center space-y-20">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">Motor de <span className="text-red-600">Geração Elite</span></h2>
            <p className="text-gray-500 max-w-2xl mx-auto font-medium text-sm uppercase tracking-widest">
              Tecnologia de ponta para resultados comerciais imediatos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="text-red-600" />}
              title="Velocidade"
              description="Renderização instantânea de designs complexos em segundos, sem filas."
            />
            <FeatureCard 
              icon={<ImageIcon className="text-red-600" />}
              title="Editor IA"
              description="Edite suas imagens com comandos de voz ou texto de forma natural e precisa."
            />
            <FeatureCard 
              icon={<Star className="text-red-600" />}
              title="Exclusividade"
              description="Estilos únicos treinados para o mercado publicitário e redes sociais."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-12 text-center">
          <div className="flex items-center gap-3">
            <LogoM size={40} />
            <span className="font-bold text-2xl tracking-tighter uppercase italic">MyDesign</span>
          </div>
          
          <div className="space-y-8">
            <div className="flex justify-center">
              <button 
                onClick={() => onLogin('owner')}
                className="group px-10 py-5 bg-white/5 hover:bg-red-600 text-gray-400 hover:text-white border border-white/10 hover:border-red-600 rounded-2xl transition-all uppercase font-black tracking-widest text-[10px] flex items-center gap-3 shadow-xl"
              >
                <ShieldAlert size={18} className="text-red-600 group-hover:text-white" /> 
                Acesso do Proprietário
              </button>
            </div>
            <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.4em]">© 2024 MyDesign. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <div className="p-12 rounded-[3rem] bg-[#080808] border border-white/5 hover:border-red-600/30 transition-all group text-left space-y-6 relative overflow-hidden">
    <div className="w-16 h-16 rounded-2xl bg-red-600/10 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
      {/* Fix: Check if icon is a valid React element and cast to React.ReactElement<any> to allow passing the 'size' prop to cloned components. */}
      {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<any>, { size: 32 }) : icon}
    </div>
    <div className="space-y-3">
      <h3 className="text-2xl font-black uppercase italic tracking-tighter">{title}</h3>
      <p className="text-gray-500 leading-relaxed font-medium text-sm">{description}</p>
    </div>
    <div className="absolute -bottom-4 -right-4 text-white opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
       {/* Fix: Check if icon is a valid React element and cast to React.ReactElement<any> to allow passing the 'size' prop to cloned components. */}
       {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<any>, { size: 100 }) : icon}
    </div>
  </div>
);

export default LandingPage;
