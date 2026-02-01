
import React, { useState } from 'react';
import { X, Lock, ShieldCheck, Loader2 } from 'lucide-react';

interface BrokerLoginModalProps {
  broker: string;
  onClose: () => void;
  onSuccess: (broker: string, user: string) => void;
}

const BrokerLoginModal: React.FC<BrokerLoginModalProps> = ({ broker, onClose, onSuccess }) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulando validação e sincronização de API
    setTimeout(() => {
      setLoading(false);
      onSuccess(broker, user);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in duration-300">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold">{broker[0]}</div>
            <h3 className="font-bold">Conectar ao {broker}</h3>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white"><X size={20} /></button>
        </div>
        
        <form onSubmit={handleLogin} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Usuário / CPF</label>
            <input 
              required
              type="text" 
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600 transition-all"
              placeholder="000.000.000-00"
              value={user}
              onChange={e => setUser(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Senha Eletrônica</label>
            <div className="relative">
              <input 
                required
                type="password" 
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                placeholder="••••••"
                value={pass}
                onChange={e => setPass(e.target.value)}
              />
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-700" size={18} />
            </div>
          </div>

          <div className="bg-blue-600/5 border border-blue-600/10 p-4 rounded-2xl flex gap-3 items-start">
            <ShieldCheck className="text-blue-500 shrink-0" size={20} />
            <p className="text-[10px] text-slate-400">
              Suas credenciais são criptografadas e enviadas diretamente para a API do <strong>{broker}</strong> via protocolo seguro. Não armazenamos sua senha.
            </p>
          </div>

          <button 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : null}
            {loading ? 'Sincronizando Custódia...' : 'Autorizar Conexão'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BrokerLoginModal;
