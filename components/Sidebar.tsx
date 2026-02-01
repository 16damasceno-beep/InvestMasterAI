
import React from 'react';
import { LayoutDashboard, Search, Wallet, Calendar, TrendingUp, Landmark, Settings, Link as LinkIcon } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'analyzer', label: 'Analisar Ativo', icon: Search },
    { id: 'portfolio', label: 'Minha Carteira', icon: Wallet },
    { id: 'dividends', label: 'Dividendos', icon: Calendar },
    { id: 'recommendations', label: 'Sugestões IA', icon: TrendingUp },
    { id: 'treasury', label: 'Tesouro Selic', icon: Landmark },
    { id: 'broker', label: 'Conectar Corretora', icon: LinkIcon },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen fixed left-0 top-0 z-[60]">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-500/20">
            <TrendingUp className="text-white w-6 h-6" />
          </div>
          <span className="font-bold text-xl tracking-tight">InvestMaster<span className="text-blue-500">AI</span></span>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-blue-600/10 text-blue-500 border border-blue-600/20' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6">
        <button 
          onClick={() => setActiveTab('settings')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
            activeTab === 'settings' 
              ? 'bg-blue-600/10 text-blue-500 border border-blue-600/20' 
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Settings size={20} />
          <span className="font-medium">Configurações</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
