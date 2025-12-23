
import React, { useState, useEffect } from 'react';
import { PlanType, User, AppState, GeneratedImage } from './types';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import ImageCreator from './components/ImageCreator';
import ImageEditor from './components/ImageEditor';
import Support from './components/Support';
import HistoryView from './components/HistoryView';
import AdminPanel from './components/AdminPanel';
import WaitingRoom from './components/WaitingRoom';
import { LayoutDashboard, Image as ImageIcon, LogOut, Zap, HelpCircle, History, Menu, X, ShieldAlert } from 'lucide-react';

const LogoM = ({ size = 24, className = "" }) => (
  <div className={`flex items-center justify-center bg-red-600 rounded-lg font-black italic text-white ${className}`} style={{ width: size, height: size, fontSize: size * 0.6 }}>
    M
  </div>
);

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    user: null,
    history: [],
    isLoggedIn: false,
    activeView: 'landing'
  });

  const [isSidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('mydesign_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setState(prev => ({ ...prev, user, isLoggedIn: true }));
    }
    const savedHistory = localStorage.getItem('mydesign_history');
    if (savedHistory) {
      setState(prev => ({ ...prev, history: JSON.parse(savedHistory) }));
    }
  }, []);

  const handleLogin = (type: 'owner' | 'professional' | 'man') => {
    let defaultUser: User;
    
    if (type === 'owner') {
      defaultUser = {
        id: 'owner-master',
        name: 'Proprietário Master',
        email: 'admin@mydesign.com',
        plan: PlanType.PREMIUM,
        status: 'active',
        role: 'admin',
        imageCount: 0
      };
    } else if (type === 'professional') {
      defaultUser = {
        id: 'professional-user',
        name: 'Profissional Elite',
        email: 'profissional@mydesign.com',
        plan: PlanType.PRO,
        status: 'active',
        role: 'user',
        imageCount: 0
      };
    } else {
      defaultUser = {
        id: 'male-user',
        name: 'Usuário Homem',
        email: 'homem@mydesign.com',
        plan: PlanType.STARTER,
        status: 'active',
        role: 'user',
        imageCount: 0
      };
    }

    const allUsers = JSON.parse(localStorage.getItem('mydesign_all_users') || '[]');
    const existing = allUsers.find((u: User) => u.email === defaultUser.email);
    if (!existing) {
      allUsers.push(defaultUser);
      localStorage.setItem('mydesign_all_users', JSON.stringify(allUsers));
    }

    localStorage.setItem('mydesign_user', JSON.stringify(defaultUser));
    setState(prev => ({ 
      ...prev, 
      user: defaultUser, 
      isLoggedIn: true, 
      activeView: type === 'owner' ? 'admin' : 'dashboard' 
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem('mydesign_user');
    setState(prev => ({ ...prev, user: null, isLoggedIn: false, activeView: 'landing' }));
  };

  const handleNavigate = (view: AppState['activeView']) => {
    // Bloqueio extra para garantir que ninguém entre no painel sem role de admin
    if (view === 'admin' && state.user?.role !== 'admin') {
      setState(prev => ({ ...prev, activeView: 'dashboard' }));
      return;
    }
    setState(prev => ({ ...prev, activeView: view }));
    setSidebarOpen(false);
  };

  const addImageToHistory = (image: GeneratedImage) => {
    const newHistory = [image, ...state.history];
    setState(prev => ({ ...prev, history: newHistory }));
    localStorage.setItem('mydesign_history', JSON.stringify(newHistory));

    if (state.user) {
      const updatedUser = { ...state.user, imageCount: (state.user.imageCount || 0) + 1 };
      localStorage.setItem('mydesign_user', JSON.stringify(updatedUser));
      
      const allUsers = JSON.parse(localStorage.getItem('mydesign_all_users') || '[]');
      const updatedUsers = allUsers.map((u: User) => u.email === updatedUser.email ? updatedUser : u);
      localStorage.setItem('mydesign_all_users', JSON.stringify(updatedUsers));
      
      setState(prev => ({ ...prev, user: updatedUser }));
    }
  };

  const deleteFromHistory = (id: string) => {
    const newHistory = state.history.filter(img => img.id !== id);
    setState(prev => ({ ...prev, history: newHistory }));
    localStorage.setItem('mydesign_history', JSON.stringify(newHistory));
  };

  const checkStatus = () => {
    const allUsers = JSON.parse(localStorage.getItem('mydesign_all_users') || '[]');
    const freshUser = allUsers.find((u: User) => u.email === state.user?.email);
    if (freshUser) {
      localStorage.setItem('mydesign_user', JSON.stringify(freshUser));
      setState(prev => ({ ...prev, user: freshUser }));
    }
  };

  const renderContent = () => {
    if (!state.isLoggedIn) return (
      <LandingPage 
        onStart={() => handleLogin('professional')} 
        onLogin={(type) => handleLogin(type)} 
      />
    );

    if (state.user?.isBlocked || state.user?.status === 'pending') {
      return (
        <WaitingRoom 
          userName={state.user.name} 
          plan={state.user.plan} 
          isBlocked={state.user.isBlocked} 
          onRefresh={checkStatus} 
        />
      );
    }

    switch (state.activeView) {
      case 'dashboard': return <Dashboard history={state.history} user={state.user} onAction={handleNavigate} />;
      case 'creator': return <ImageCreator user={state.user} historyCount={state.history.length} onImageGenerated={addImageToHistory} onEdit={() => handleNavigate('editor')} />;
      case 'editor': return <ImageEditor user={state.user} />;
      case 'history': return <HistoryView history={state.history} onDelete={deleteFromHistory} />;
      case 'support': return <Support />;
      case 'admin': 
        return state.user?.role === 'admin' 
          ? <AdminPanel onRefresh={checkStatus} /> 
          : <Dashboard history={state.history} user={state.user} onAction={handleNavigate} />;
      default: return <Dashboard history={state.history} user={state.user} onAction={handleNavigate} />;
    }
  };

  const isAdmin = state.user?.role === 'admin';

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-black text-white selection:bg-red-600">
      {state.isLoggedIn && !state.user?.isBlocked && state.user?.status === 'active' && (
        <>
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="md:hidden fixed top-6 right-6 z-50 p-3 bg-red-600 rounded-xl shadow-lg"
          >
            {isSidebarOpen ? <X /> : <Menu />}
          </button>

          <aside className={`fixed md:sticky top-0 left-0 h-screen w-72 bg-[#050505] border-r border-white/5 p-8 flex flex-col z-40 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
            <div className="flex items-center gap-3 mb-12">
              <LogoM size={36} />
              <span className="font-black text-2xl tracking-tighter uppercase italic">MyDesign</span>
            </div>
            
            <nav className="flex-1 space-y-2">
              {isAdmin && (
                <SidebarItem icon={<ShieldAlert size={20} className="text-red-600" />} label="PAINEL MESTRE" active={state.activeView === 'admin'} onClick={() => handleNavigate('admin')} />
              )}
              <SidebarItem icon={<LayoutDashboard size={20} />} label="Painel" active={state.activeView === 'dashboard'} onClick={() => handleNavigate('dashboard')} />
              <SidebarItem icon={<LogoM size={20} className="rounded-md" />} label="Gerador IA" active={state.activeView === 'creator'} onClick={() => handleNavigate('creator')} />
              <SidebarItem icon={<ImageIcon size={20} />} label="Editor IA" active={state.activeView === 'editor'} onClick={() => handleNavigate('editor')} />
              <SidebarItem icon={<History size={20} />} label="Biblioteca" active={state.activeView === 'history'} onClick={() => handleNavigate('history')} />
              <SidebarItem icon={<HelpCircle size={20} />} label="Suporte" active={state.activeView === 'support'} onClick={() => handleNavigate('support')} />
            </nav>
            
            <div className="mt-auto pt-8 border-t border-white/5">
              <div className="mb-6 px-2 text-center md:text-left">
                <p className="text-[9px] text-red-600 font-black uppercase tracking-[0.2em] mb-1">Status do Acesso</p>
                <p className="text-xs font-bold text-white uppercase italic">{isAdmin ? 'PROPRIETÁRIO' : 'MEMBRO ELITE'}</p>
              </div>
              <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-white hover:bg-red-600/10 w-full rounded-xl transition-all font-bold uppercase text-[10px] tracking-widest">
                <LogOut size={16} /> Sair do Sistema
              </button>
            </div>
          </aside>
        </>
      )}
      <main className="flex-1 min-w-0">
        {renderContent()}
      </main>
    </div>
  );
};

const SidebarItem: React.FC<{ icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`flex items-center gap-4 px-5 py-4 w-full rounded-2xl transition-all uppercase text-[10px] font-black tracking-widest ${active ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
    {icon}
    <span>{label}</span>
  </button>
);

export default App;
