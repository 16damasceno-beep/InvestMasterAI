
import React from 'react';
import { MOCK_ASSETS } from '../constants';
import { TrendingUp, TrendingDown, Wallet, Plus } from 'lucide-react';
import { PortfolioItem } from '../types';

interface PortfolioProps {
  portfolio: PortfolioItem[];
}

const Portfolio: React.FC<PortfolioProps> = ({ portfolio }) => {
  if (portfolio.length === 0) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center border border-slate-800">
          <Wallet className="text-slate-600" size={32} />
        </div>
        <div>
          <h3 className="text-xl font-bold">Nenhum ativo encontrado</h3>
          <p className="text-slate-500">Conecte sua corretora para importar sua custódia real.</p>
        </div>
      </div>
    );
  }

  const portfolioData = portfolio.map(item => {
    const marketAsset = MOCK_ASSETS.find(a => a.ticker === item.ticker);
    const currentPrice = marketAsset?.price || item.averagePrice * 1.05; // Simula variação se não houver mock
    const totalValue = currentPrice * item.quantity;
    const investedValue = item.averagePrice * item.quantity;
    const profit = totalValue - investedValue;
    const profitPercent = (profit / investedValue) * 100;

    return { ...item, currentPrice, totalValue, profit, profitPercent };
  });

  const totalPortfolioValue = portfolioData.reduce((acc, curr) => acc + curr.totalValue, 0);
  const totalProfit = portfolioData.reduce((acc, curr) => acc + curr.profit, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl flex justify-between items-center">
        <div>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">Valor de Mercado</p>
          <h2 className="text-4xl font-bold mt-1">R$ {totalPortfolioValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
        </div>
        <div className="text-right">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Resultado Total</p>
          <div className={`flex items-center justify-end gap-1 font-bold text-xl ${totalProfit >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
            {totalProfit >= 0 ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
            R$ {Math.abs(totalProfit).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <table className="w-full text-left">
          <thead className="bg-slate-800/50 text-slate-500 text-[10px] uppercase font-black tracking-widest">
            <tr>
              <th className="px-6 py-4">Ativo</th>
              <th className="px-6 py-4 text-right">Qtd</th>
              <th className="px-6 py-4 text-right">Preço Médio</th>
              <th className="px-6 py-4 text-right">Cotação</th>
              <th className="px-6 py-4 text-right">Total</th>
              <th className="px-6 py-4 text-right">Rent.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {portfolioData.map((item, i) => (
              <tr key={i} className="hover:bg-slate-800/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center font-bold text-blue-500 group-hover:scale-110 transition-transform">
                      {item.ticker.substring(0, 2)}
                    </div>
                    <div>
                      <p className="font-bold">{item.ticker}</p>
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">{item.type}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right font-medium">{item.quantity}</td>
                <td className="px-6 py-4 text-right text-slate-400">R$ {item.averagePrice.toFixed(2)}</td>
                <td className="px-6 py-4 text-right font-bold">R$ {item.currentPrice.toFixed(2)}</td>
                <td className="px-6 py-4 text-right font-black text-white">R$ {item.totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                <td className={`px-6 py-4 text-right font-bold ${item.profit >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                  {item.profit >= 0 ? '+' : ''}{item.profitPercent.toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Portfolio;
