
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Analyzer from './components/Analyzer';
import Portfolio from './components/Portfolio';
import Recommendations from './components/Recommendations';
import Dividends from './components/Dividends';
import Settings from './components/Settings';
import Treasury from './components/Treasury';
import BrokerLoginModal from './components/BrokerLoginModal';
import { simulateUserCustody } from './services/geminiService';
import { Bell, User, CheckCircle2, Loader2 } from 'lucide-react';
import { PortfolioItem } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [connectedBroker, setConnectedBroker] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [pendingBroker, setPendingBroker] = useState<string | null>(null);
  const [userPortfolio, setUserPortfolio] = useState<PortfolioItem[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);

  const handleConnectSuccess = async (broker: string, user: string) => {
    setPendingBroker(null);
    setIsSyncing(true);
    setConnectedBroker(broker);
    setCurrentUser(user);

    // Simula a busca real de dados via IA para o usuário específico
    const fetchedData = await simulateUserCustody(user);
    setUserPortfolio(fetchedData);
    setIsSyncing(false);
    setActiveTab('portfolio');
  };

  const handleDisconnect = () => {
    setConnectedBroker(null);
    setCurrentUser(null);
    setUserPortfolio([]);
    setActiveTab('dashboard');
  };

  const renderContent = () => {
    if (isSyncing) {
      return (
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
          <Loader2 className="animate-spin text-blue-500" size={48} />
          <div className="text-center">
            <h2 className="text-xl font-bold">Sincronizando com {connectedBroker}...</h2>
            <p className="text-slate-500 text-sm">Buscando sua custódia e proventos via Open Finance</p>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'dashboard': return <Dashboard connectedBroker={connectedBroker} portfolio={userPortfolio} />;
      case 'analyzer': return <Analyzer />;
      case 'portfolio': return <Portfolio portfolio={userPortfolio} />;
      case 'dividends': return <Dividends portfolio={userPortfolio} />;
      case 'recommendations': return <Recommendations />;
      case 'settings': return <Settings onLogout={handleDisconnect} user={currentUser} />;
      case 'treasury': return <Treasury />;
      case 'broker': 
        return (
          <div className="max-w-xl mx-auto p-12 bg-slate-900 rounded-3xl border border-slate-800 text-center space-y-6 animate-in zoom-in">
             <h2 className="text-3xl font-bold">Conectar Corretora</h2>
             <p className="text-slate-400">Escolha sua instituição para importar dados reais via API Segura.</p>
             <div className="grid grid-cols-2 gap-4">
                {['XP', 'BTG', 'Inter', 'Clear'].map(b => (
                  <button 
                    key={b}
                    onClick={() => setPendingBroker(b)}
                    className="p-8 bg-slate-800 rounded-2xl font-bold hover:border-blue-500 border border-transparent transition-all"
                  >
                    {b}
                  </button>
                ))}
             </div>
          </div>
        );
      default: return <Dashboard connectedBroker={connectedBroker} portfolio={userPortfolio} />;
    }
  };

  return (
    <div className="flex bg-slate-950 min-h-screen text-slate-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {pendingBroker && (
        <BrokerLoginModal 
          broker={pendingBroker} 
          onClose={() => setPendingBroker(null)} 
          onSuccess={handleConnectSuccess}
        />
      )}

      <main className="flex-1 ml-64 p-8 pb-24">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight capitalize">
              {activeTab.replace('-', ' ')}
            </h1>
            {connectedBroker && (
              <p className="text-emerald-500 text-xs font-bold flex items-center gap-1 mt-1">
                <CheckCircle2 size={12} /> CONECTADO: {currentUser} @ {connectedBroker}
              </p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <button className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-slate-400 hover:text-white transition-all relative">
              <Bell size={20} />
            </button>
            <div 
              onClick={() => setActiveTab('settings')}
              className="flex items-center gap-3 p-2 pr-4 bg-slate-900 border border-slate-800 rounded-2xl cursor-pointer hover:border-blue-500 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold">
                {currentUser ? currentUser[0].toUpperCase() : 'U'}
              </div>
              <div>
                <p className="text-xs font-bold">{currentUser || 'Minha Conta'}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">Ver Perfil</p>
              </div>
            </div>
          </div>
        </header>

        {renderContent()}
      </main>

      <footer className="fixed bottom-0 left-64 right-0 p-3 bg-slate-950/80 backdrop-blur-md border-t border-slate-900 flex justify-center gap-8 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
          <span>USD: 5.14</span>
          <span>SELIC: 10.75%</span>
          <span>IBOV: 128.430</span>
          <span className="text-blue-500">IA Ativa</span>
      </footer>
    </div>
  );
};

export default App;
