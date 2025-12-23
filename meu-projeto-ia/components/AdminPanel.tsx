
import React, { useState, useEffect } from 'react';
import { User, PlanType } from '../types';
import { Users, ShieldAlert, Trash2, CheckCircle, Ban, Clock, Search, Zap, ImageIcon, RefreshCw } from 'lucide-react';

interface AdminPanelProps {
  onRefresh: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onRefresh }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const loadUsers = () => {
    const saved = localStorage.getItem('mydesign_all_users');
    if (saved) {
      setUsers(JSON.parse(saved));
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const updateUserInList = (updatedUser: User) => {
    const newList = users.map(u => u.email === updatedUser.email ? updatedUser : u);
    setUsers(newList);
    localStorage.setItem('mydesign_all_users', JSON.stringify(newList));
    
    // Sincronizar se o usuário alterado for o atual logado
    const current = JSON.parse(localStorage.getItem('mydesign_user') || '{}');
    if (current.email === updatedUser.email) {
      localStorage.setItem('mydesign_user', JSON.stringify(updatedUser));
    }
    onRefresh();
  };

  const handleBlock = (user: User) => {
    updateUserInList({ ...user, isBlocked: !user.isBlocked });
  };

  const handleActivate = (user: User) => {
    updateUserInList({ 
      ...user, 
      status: 'active', 
      isBlocked: false, 
      expiresAt: Date.now() + (30 * 24 * 60 * 60 * 1000) 
    });
  };

  const handleDelete = (email: string) => {
    if (window.confirm('Excluir este usuário definitivamente? Esta ação é irreversível.')) {
      const newList = users.filter(u => u.email !== email);
      setUsers(newList);
      localStorage.setItem('mydesign_all_users', JSON.stringify(newList));
      onRefresh();
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10 bg-black min-h-screen">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-red-600 font-black text-xs uppercase tracking-[0.3em]">
            <ShieldAlert size={14} />
            Painel Mestre (Proprietária)
          </div>
          <h1 className="text-4xl font-black uppercase italic leading-none">Gestão de <span className="text-red-600">Clientes</span></h1>
          <p className="text-gray-500 font-medium">Você tem controle total sobre quem acessa o MyDesign.</p>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={loadUsers}
            className="p-4 bg-white/5 border border-white/10 rounded-2xl text-gray-500 hover:text-white transition-all"
            title="Recarregar dados"
          >
            <RefreshCw size={20} />
          </button>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar cliente..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 w-full md:w-80 focus:ring-2 focus:ring-red-600 outline-none font-bold text-sm"
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {filteredUsers.length === 0 ? (
          <div className="p-20 text-center border-2 border-dashed border-white/5 rounded-[4rem] opacity-20">
            <Users size={64} className="mx-auto mb-4" />
            <p className="font-black uppercase tracking-widest italic">Nenhum cliente registrado no banco de dados</p>
          </div>
        ) : (
          filteredUsers.map(u => (
            <div key={u.email} className={`p-8 rounded-[3rem] bg-[#0a0a0a] border ${u.isBlocked ? 'border-red-600/50 bg-red-600/5' : 'border-white/5'} flex flex-col md:flex-row items-center justify-between gap-8 transition-all hover:border-red-600/30 group`}>
              <div className="flex items-center gap-8 flex-1 min-w-0">
                <div className={`w-20 h-20 rounded-3xl flex items-center justify-center font-black text-3xl italic transition-all ${u.isBlocked ? 'bg-red-600 text-white' : 'bg-white/5 text-gray-600 group-hover:bg-red-600 group-hover:text-white'}`}>
                  {u.name.charAt(0)}
                </div>
                <div className="truncate space-y-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-black uppercase italic text-2xl leading-none">
                      {u.name}
                    </h3>
                    {u.role === 'admin' && <span className="px-3 py-1 bg-red-600 text-[9px] rounded-full uppercase font-black tracking-widest italic">Dono</span>}
                    {u.isBlocked && <span className="px-3 py-1 bg-white text-red-600 text-[9px] rounded-full uppercase font-black tracking-widest italic border border-red-600/20">Bloqueado</span>}
                  </div>
                  <p className="text-xs text-gray-500 font-bold">{u.email}</p>
                  
                  <div className="flex flex-wrap gap-5 pt-4">
                    <div className="flex flex-col">
                      <span className="text-[8px] font-black uppercase text-gray-600 tracking-widest">Plano Ativo</span>
                      <span className="text-[10px] font-black uppercase text-red-600 flex items-center gap-1"><Zap size={12} /> {u.plan}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] font-black uppercase text-gray-600 tracking-widest">Uso de IA</span>
                      <span className="text-[10px] font-black uppercase text-white flex items-center gap-1"><ImageIcon size={12} className="text-red-600" /> {u.imageCount || 0} Criadas</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] font-black uppercase text-gray-600 tracking-widest">Expiração</span>
                      <span className="text-[10px] font-black uppercase text-gray-400 flex items-center gap-1"><Clock size={12} /> {u.expiresAt ? new Date(u.expiresAt).toLocaleDateString() : 'Ativo'}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {u.status === 'pending' ? (
                  <button 
                    onClick={() => handleActivate(u)}
                    className="px-8 py-5 bg-green-600 text-white hover:bg-green-700 rounded-2xl transition-all flex items-center gap-3 font-black text-xs uppercase tracking-widest italic shadow-xl shadow-green-600/10"
                  >
                    <CheckCircle size={20} /> Ativar Conta
                  </button>
                ) : (
                  <>
                    <button 
                      onClick={() => handleBlock(u)}
                      disabled={u.role === 'admin'}
                      className={`px-8 py-5 rounded-2xl transition-all flex items-center gap-3 font-black text-xs uppercase tracking-widest italic disabled:opacity-0 ${u.isBlocked ? 'bg-green-600 text-white hover:bg-green-700 shadow-xl shadow-green-600/10' : 'bg-red-600/10 text-red-600 hover:bg-red-600 hover:text-white border border-red-600/20'}`}
                    >
                      {u.isBlocked ? <CheckCircle size={20} /> : <Ban size={20} />}
                      {u.isBlocked ? 'Desbloquear' : 'Bloquear'}
                    </button>
                  </>
                )}
                <button 
                  onClick={() => handleDelete(u.email)}
                  disabled={u.role === 'admin'}
                  className="p-5 bg-white/5 text-gray-700 hover:bg-white hover:text-black border border-white/10 rounded-2xl transition-all disabled:opacity-0"
                  title="Excluir Definitivamente"
                >
                  <Trash2 size={22} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
