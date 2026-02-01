
import React, { useState, useEffect } from 'react';
import { Landmark, Calculator, Info, ArrowRight, TrendingUp } from 'lucide-react';

const Treasury: React.FC = () => {
  const [capital, setCapital] = useState<number>(10000);
  const [months, setMonths] = useState<number>(12);
  const [selic, setSelic] = useState<number>(10.75);
  const [results, setResults] = useState({ brute: 0, net: 0, tax: 0, profit: 0 });

  const calculate = () => {
    const annualRate = selic / 100;
    const monthlyRate = Math.pow(1 + annualRate, 1/12) - 1;
    const brute = capital * Math.pow(1 + monthlyRate, months);
    const profit = brute - capital;
    
    // Alíquota regressiva de IR
    let taxRate = 0.225;
    if (months > 24) taxRate = 0.15;
    else if (months > 12) taxRate = 0.175;
    else if (months > 6) taxRate = 0.20;

    const tax = profit * taxRate;
    const net = brute - tax;

    setResults({ brute, net, tax, profit: net - capital });
  };

  useEffect(() => {
    calculate();
  }, [capital, months, selic]);

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl">
        <div className="flex items-center gap-3 mb-6">
          <Landmark className="text-blue-500" />
          <h2 className="text-2xl font-bold">Simulador Tesouro Selic</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Valor Inicial (R$)</label>
              <input 
                type="number" 
                value={capital}
                onChange={(e) => setCapital(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Período (Meses)</label>
              <input 
                type="range" 
                min="1" max="60"
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs font-bold text-slate-400 mt-2">
                <span>{months} meses</span>
                <span>5 anos</span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Taxa Selic (% a.a.)</label>
              <input 
                type="number" 
                step="0.25"
                value={selic}
                onChange={(e) => setSelic(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold"
              />
            </div>
          </div>

          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl flex flex-col justify-center">
              <p className="text-slate-500 text-[10px] font-bold uppercase mb-1">Valor Bruto</p>
              <h3 className="text-2xl font-bold">R$ {results.brute.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
            </div>
            <div className="bg-emerald-500/5 border border-emerald-500/10 p-6 rounded-2xl flex flex-col justify-center">
              <p className="text-emerald-500/50 text-[10px] font-bold uppercase mb-1">Valor Líquido (Pós-IR)</p>
              <h3 className="text-3xl font-bold text-emerald-500">R$ {results.net.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
            </div>
            <div className="bg-red-500/5 border border-red-500/10 p-6 rounded-2xl">
              <p className="text-red-400/50 text-[10px] font-bold uppercase mb-1">Imposto de Renda</p>
              <p className="text-xl font-bold text-red-400">- R$ {results.tax.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="bg-blue-500/5 border border-blue-500/10 p-6 rounded-2xl">
              <p className="text-blue-400/50 text-[10px] font-bold uppercase mb-1">Rentabilidade Real</p>
              <p className="text-xl font-bold text-blue-400">+ R$ {results.profit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 p-4 bg-slate-800/30 border border-slate-800 rounded-2xl flex items-center gap-3">
          <Info className="text-slate-500" size={18} />
          <p className="text-[10px] text-slate-400 uppercase tracking-widest leading-relaxed">
            Simulação baseada na taxa Selic atual. O Tesouro Direto possui liquidez diária e é considerado o investimento mais seguro do Brasil.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Treasury;
