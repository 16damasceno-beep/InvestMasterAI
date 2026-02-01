
import React from 'react';
import { User, Shield, Bell, Database, LogOut, ChevronRight, Moon, Globe } from 'lucide-react';

interface SettingsProps {
  onLogout: () => void;
  user: string | null;
}

const Settings: React.FC<SettingsProps> = ({ onLogout, user }) => {
  const sections = [
    { icon: Shield, label: 'Segurança da Conta', desc: 'Sincronização via Open Finance Ativa' },
    { icon: Bell, label: 'Alertas de Preço', desc: 'Notificações via Telegram/E-mail' },
    { icon: Globe, label: 'Moeda Padrão', desc: 'Real Brasileiro (BRL)' },
    { icon: Moon, label: 'Tema do Sistema', desc: 'Slate Dark Profissional' },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-10 bg-gradient-to-br from-blue-600/20 to-transparent border-b border-slate-800 flex items-center gap-8">
          <div className="w-24 h-24 rounded-3xl bg-blue-600 flex items-center justify-center text-4xl font-black shadow-lg shadow-blue-500/20">
            {user ? user[0].toUpperCase() : 'IM'}
          </div>
          <div>
            <h2 className="text-3xl font-bold">{user || 'Investidor Master'}</h2>
            <p className="text-slate-400 font-medium">Conta de Investimentos Verificada</p>
            <div className="mt-3 flex gap-2">
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-bold rounded-full border border-emerald-500/20">PREMIUM</span>
                <span className="px-3 py-1 bg-blue-500/10 text-blue-500 text-[10px] font-bold rounded-full border border-blue-500/20">CNPI ANALYTICS</span>
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-800">
          {sections.map((section, i) => (
            <button key={i} className="w-full flex items-center justify-between p-8 hover:bg-slate-800/50 transition-all group">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500 group-hover:text-blue-500 group-hover:border-blue-500/30 transition-all">
                  <section.icon size={22} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-lg">{section.label}</p>
                  <p className="text-sm text-slate-500">{section.desc}</p>
                </div>
              </div>
              <ChevronRight className="text-slate-700" size={24} />
            </button>
          ))}
        </div>
      </div>

      <button 
        onClick={onLogout}
        className="w-full flex items-center justify-center gap-2 p-6 text-red-500 font-bold hover:bg-red-500/10 rounded-3xl transition-all border border-transparent hover:border-red-500/20"
      >
        <LogOut size={24} /> Desconectar todas as Corretoras
      </button>
    </div>
  );
};

export default Settings;
