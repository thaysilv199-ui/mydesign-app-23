
import React, { useState } from 'react';
import { Check, Sparkles, Zap, Shield, Copy, CheckCircle, MessageCircle, ArrowRight, User as UserIcon, Mail } from 'lucide-react';
import { PlanType } from '../types';
import { createPixPayment } from '../services/payment';

interface PricingProps {
  onSelectPlan: (plan: PlanType, status: 'active' | 'pending', userData: { name: string, email: string }) => void;
  currentPlan?: PlanType;
}

const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  const [selectedPlan, setSelectedPlan] = useState<PlanType | null>(null);
  const [step, setStep] = useState<'select' | 'identify' | 'pix'>('select');
  const [isProcessing, setIsProcessing] = useState(false);
  const [pixData, setPixData] = useState<{qrCodeUrl: string, pixCode: string, whatsappUrl: string, recebedor: string} | null>(null);
  const [copied, setCopied] = useState(false);
  
  const [formData, setFormData] = useState({ name: '', email: '' });

  const plans = [
    {
      id: PlanType.STARTER,
      name: 'Starter',
      price: '20',
      features: ['50 imagens/mês', 'IA Standard', 'Editor básico', 'Qualidade HD'],
      description: 'Essencial.'
    },
    {
      id: PlanType.PRO,
      name: 'Pro',
      price: '49',
      popular: true,
      features: ['200 imagens/mês', 'IA Avançada', 'Upscaling Pro', 'Remoção de fundo', 'Acesso Prioritário'],
      description: 'Nível Elite.'
    },
    {
      id: PlanType.PREMIUM,
      name: 'Premium',
      price: '79',
      features: ['Geração Ilimitada', 'Suporte VIP 24h', 'Pincel Mágico IA', 'Luz Cinematográfica', 'Comandos Custom'],
      description: 'Poder Máximo.'
    }
  ];

  const handlePlanClick = (plan: PlanType) => {
    setSelectedPlan(plan);
    setStep('identify');
  };

  const handleIdentify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsProcessing(true);
    try {
      const data = await createPixPayment(selectedPlan!, formData.name, formData.email);
      setPixData(data);
      setStep('pix');
    } catch (err) {
      alert("Erro no servidor.");
    } finally {
      setIsProcessing(false);
    }
  };

  const copyToClipboard = () => {
    if (pixData) {
      navigator.clipboard.writeText(pixData.pixCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (step === 'identify') {
    return (
      <div className="flex items-center justify-center min-h-[80vh] p-6 bg-black">
        <div className="bg-[#0a0a0a] border border-white/5 max-w-md w-full p-12 rounded-[3rem] shadow-2xl space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black uppercase italic">Identificação</h2>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Vincule seu pagamento à sua conta elite.</p>
          </div>
          <form onSubmit={handleIdentify} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-red-600 uppercase tracking-widest ml-1">Nome Completo</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 focus:ring-2 focus:ring-red-600 outline-none transition-all font-bold"
                placeholder="Ex: Thay Silva"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-red-600 uppercase tracking-widest ml-1">E-mail Principal</label>
              <input 
                required
                type="email" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 focus:ring-2 focus:ring-red-600 outline-none transition-all font-bold"
                placeholder="email@dominio.com"
              />
            </div>
            <button 
              type="submit"
              disabled={isProcessing}
              className="w-full py-5 bg-red-600 hover:bg-red-700 rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl shadow-red-600/20 flex items-center justify-center gap-2"
            >
              {isProcessing ? 'Validando...' : 'Avançar para o Pix'}
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (step === 'pix' && pixData) {
    const planInfo = plans.find(p => p.id === selectedPlan);
    return (
      <div className="flex items-center justify-center min-h-[90vh] p-4 md:p-10 bg-black">
        <div className="bg-[#0a0a0a] border border-red-900/30 max-w-2xl w-full p-8 md:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8 text-center md:text-left">
              <div className="space-y-2">
                <span className="px-4 py-1 bg-red-600/20 text-red-500 rounded-full text-[10px] font-black uppercase tracking-widest">Passo Final</span>
                <h2 className="text-4xl font-black uppercase italic leading-none">Pagamento <span className="text-red-600">PIX</span></h2>
                <p className="text-gray-500 font-bold uppercase text-xs">Total: R${planInfo?.price},00</p>
              </div>
              <div className="bg-white p-4 rounded-[2.5rem] inline-block shadow-2xl border-8 border-red-600/10">
                <img src={pixData.qrCodeUrl} alt="QR Code" className="w-48 h-48 md:w-56 md:h-56" />
              </div>
            </div>
            <div className="flex flex-col justify-center space-y-6">
              <div className="space-y-4 font-bold text-xs uppercase tracking-widest">
                <p className="text-gray-400">1. Escaneie ou copie a chave.</p>
                <button onClick={copyToClipboard} className="w-full p-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between hover:bg-white/10 transition-all font-mono text-[10px]">
                  {pixData.pixCode}
                  {copied ? <CheckCircle size={14} className="text-green-500" /> : <Copy size={14} />}
                </button>
                <p className="text-white">2. Envie o comprovante abaixo.</p>
              </div>
              <button 
                onClick={() => { window.open(pixData.whatsappUrl, '_blank'); onSelectPlan(selectedPlan!, 'pending', formData); }}
                className="w-full py-6 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-3xl font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-2xl"
              >
                <MessageCircle size={28} />
                WhatsApp Dono
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-24 px-6 max-w-7xl mx-auto space-y-20 bg-black">
      <div className="text-center space-y-6">
        <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter">Planos <span className="text-red-600">Elite</span></h2>
        <p className="text-xl text-gray-500 font-medium uppercase tracking-widest">Desbloqueie o potencial máximo da criação.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div key={plan.id} className={`relative p-12 rounded-[3.5rem] bg-[#0a0a0a] flex flex-col h-full border ${plan.popular ? 'border-red-600 shadow-2xl shadow-red-600/10 scale-105' : 'border-white/5 hover:border-red-900/50'} transition-all`}>
            {plan.popular && (
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-8 py-2 bg-red-600 text-white text-[10px] font-black rounded-full tracking-widest uppercase italic">Recomendado</div>
            )}
            <div className="mb-12">
              <h3 className="text-3xl font-black uppercase italic mb-3">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-6xl font-black text-white">R${plan.price}</span>
                <span className="text-gray-700 font-black text-sm uppercase">/mês</span>
              </div>
            </div>
            <ul className="space-y-5 mb-16 flex-1">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-start gap-4 text-gray-500 text-xs font-bold uppercase tracking-widest">
                  <Check className="text-red-600 mt-0.5" size={16} /> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => handlePlanClick(plan.id)}
              className={`w-full py-6 rounded-2xl font-black uppercase tracking-widest transition-all ${plan.popular ? 'bg-red-600 text-white hover:bg-red-700 shadow-xl' : 'bg-white text-black hover:bg-gray-200'}`}
            >
              Assinar via PIX
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
