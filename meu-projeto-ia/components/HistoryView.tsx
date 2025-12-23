
import React, { useState } from 'react';
import { GeneratedImage } from '../types';
import { Download, Trash2, Calendar, Search, Grid, List } from 'lucide-react';

interface HistoryViewProps {
  history: GeneratedImage[];
  onDelete: (id: string) => void;
}

const HistoryView: React.FC<HistoryViewProps> = ({ history, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'new' | 'old'>('new');

  const filtered = history
    .filter(img => img.prompt.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => sortBy === 'new' ? b.createdAt - a.createdAt : a.createdAt - b.createdAt);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10 bg-black min-h-screen">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-red-600 font-black text-xs uppercase tracking-[0.3em]">
            <Calendar size={14} />
            Minha Biblioteca de Designs
          </div>
          <h1 className="text-4xl font-black uppercase italic">Meu <span className="text-red-600">Histórico</span></h1>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input 
              type="text"
              placeholder="Buscar design..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs font-bold focus:ring-2 focus:ring-red-600 outline-none"
            />
          </div>
          <select 
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-black uppercase outline-none"
          >
            <option value="new">Mais Novos</option>
            <option value="old">Mais Antigos</option>
          </select>
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filtered.map(img => (
          <div key={img.id} className="group relative aspect-square rounded-[2rem] overflow-hidden bg-white/5 border border-white/5 hover:border-red-600/50 transition-all">
            <img src={img.url} alt={img.prompt} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-between">
              <button 
                onClick={() => { if(window.confirm('Excluir este design?')) onDelete(img.id); }}
                className="self-end p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all shadow-lg"
              >
                <Trash2 size={16} />
              </button>
              
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-white line-clamp-3 uppercase tracking-wider">{img.prompt}</p>
                <button 
                  onClick={() => { const a = document.createElement('a'); a.href=img.url; a.download=`mydesign-${img.id}.png`; a.click(); }}
                  className="w-full py-2 bg-white text-black rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-red-600 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Download size={14} /> Baixar
                </button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full py-32 text-center opacity-20">
            <p className="font-black uppercase tracking-[0.5em]">Nenhum design encontrado</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryView;
