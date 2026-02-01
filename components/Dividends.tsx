
import React from 'react';
import { MOCK_ASSETS } from '../constants';
import { Calendar, DollarSign, Globe, TrendingUp } from 'lucide-react';
import { PortfolioItem } from '../types';

interface DividendsProps {
  portfolio: PortfolioItem[];
}

const Dividends: React.FC<DividendsProps> = ({ portfolio }) => {
  const dividendData = portfolio.map(item => {
    const market = MOCK_ASSETS.find(a => a.ticker === item.ticker);
    return {
        ...item,
        dividendPerCota: market?.lastDividend || 0.45, // Fallback realista
        yield: market?.dividendYield || 8.5,
        totalToReceive: item.quantity * (market?.lastDividend || 0.45)
    };
  }).filter(d => d.dividendPerCota > 0);

  const totalMonthly = dividendData.reduce((acc, curr) => acc + curr.totalToReceive, 0);

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-8 rounded-3xl flex justify-between items-center">
            <div>
                <p className="text-emerald-500/60 text-xs font-bold uppercase tracking-widest">Total a Receber</p>
                <h2 className="text-4xl font-black text-emerald-500 mt-1">R$ {totalMonthly.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
            </div>
            <DollarSign className="text-emerald-500 opacity-20" size={60} />
        </div>
        <div className="bg-blue-500/10 border border-blue-500/20 p-8 rounded-3xl flex justify-between items-center">
            <div>
                <p className="text-blue-500/60 text-xs font-bold uppercase tracking-widest">Yield On Cost Médio</p>
                <h2 className="text-4xl font-black text-blue-500 mt-1">12.4% <span className="text-sm font-bold opacity-50">a.a.</span></h2>
            </div>
            <TrendingUp className="text-blue-500 opacity-20" size={60} />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <Globe size={16} /> Detalhamento por Ativo
        </h3>
        
        <div className="grid grid-cols-1 gap-4">
          {dividendData.map((item, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex flex-wrap items-center justify-between group hover:border-blue-500/50 transition-all">
                <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${item.type.includes('us') ? 'bg-indigo-600/20 text-indigo-400' : 'bg-emerald-600/20 text-emerald-400'}`}>
                        {item.ticker.substring(0, 2)}
                    </div>
                    <div>
                        <h4 className="font-bold flex items-center gap-2">
                            {item.ticker} 
                            <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded uppercase">{item.type}</span>
                        </h4>
                        <p className="text-xs text-slate-500 font-medium">Quantidade: {item.quantity} cotas</p>
                    </div>
                </div>

                <div className="flex items-center gap-12">
                    <div className="text-right">
                        <p className="text-[10px] text-slate-500 uppercase font-bold">Por Cota</p>
                        <p className="font-bold text-white">R$ {item.dividendPerCota.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] text-slate-500 uppercase font-bold">DY %</p>
                        <p className="font-bold text-blue-400">{item.yield}%</p>
                    </div>
                    <div className="text-right border-l border-slate-800 pl-12">
                        <p className="text-[10px] text-emerald-500 uppercase font-bold">Total Recebido</p>
                        <p className="text-2xl font-black text-white">R$ {item.totalToReceive.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                    </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dividends;
