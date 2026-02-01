
import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, Wallet, Calendar, Percent, Landmark } from 'lucide-react';
import { MOCK_ASSETS } from '../constants';
import { PortfolioItem } from '../types';

interface DashboardProps {
  connectedBroker: string | null;
  portfolio: PortfolioItem[];
}

const Dashboard: React.FC<DashboardProps> = ({ connectedBroker, portfolio }) => {
  const stats = useMemo(() => {
    const total = portfolio.reduce((acc, item) => {
      const market = MOCK_ASSETS.find(a => a.ticker === item.ticker);
      return acc + (item.quantity * (market?.price || item.averagePrice));
    }, 0);

    const monthlyDividends = portfolio.reduce((acc, item) => {
      const market = MOCK_ASSETS.find(a => a.ticker === item.ticker);
      return acc + (item.quantity * (market?.lastDividend || 0));
    }, 0);

    return [
      { label: 'Patrimônio', value: `R$ ${total.toLocaleString('pt-BR')}`, icon: Wallet, color: 'text-blue-500' },
      { label: 'Proventos Est.', value: `R$ ${monthlyDividends.toLocaleString('pt-BR')}`, icon: DollarSign, color: 'text-emerald-500' },
      { label: 'Renda Fixa', value: 'Selic 10.75%', icon: Landmark, color: 'text-purple-500' },
      { label: 'Status API', value: connectedBroker ? 'Sincronizado' : 'Offline', icon: Percent, color: connectedBroker ? 'text-blue-400' : 'text-slate-500' },
    ];
  }, [portfolio, connectedBroker]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-2xl bg-slate-950 border border-slate-800 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">{stat.label}</p>
                <h3 className="text-xl font-bold">{stat.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!connectedBroker && (
        <div className="p-12 bg-blue-600/5 border border-blue-600/20 border-dashed rounded-3xl text-center space-y-4">
           <h2 className="text-xl font-bold">Conecte sua conta para ver dados reais</h2>
           <p className="text-slate-400 max-w-md mx-auto">Sincronize via Open Finance para analisar seu patrimônio, dividendos e evolução patrimonial com IA.</p>
        </div>
      )}

      {portfolio.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl h-96">
            <h3 className="font-bold mb-6 flex items-center gap-2 uppercase tracking-widest text-xs text-slate-500">
                <Calendar size={16} /> Evolução Patrimonial
            </h3>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_ASSETS[0].history}>
                <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="date" stroke="#475569" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px' }}
                />
                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
              </AreaChart>
            </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
