
import React, { useEffect, useState } from 'react';
import { getMarketRecommendations, analyzeAsset } from '../services/geminiService';
import { Sparkles, TrendingUp, ChevronRight, Loader2, Search, BrainCircuit } from 'lucide-react';
import { AIAnalysis } from '../types';

const Recommendations: React.FC = () => {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTicker, setSearchTicker] = useState('');
  const [customAnalysis, setCustomAnalysis] = useState<AIAnalysis | null>(null);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      const data = await getMarketRecommendations();
      setRecommendations(data);
      setLoading(false);
    };
    fetch();
  }, []);

  const handleCustomSearch = async () => {
    if (!searchTicker) return;
    setSearching(true);
    const res = await analyzeAsset(searchTicker.toUpperCase(), { info: "Busca personalizada via recomendações" });
    setCustomAnalysis(res);
    setSearching(false);
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-20 text-slate-500 gap-4">
      <Loader2 className="animate-spin" size={40} />
      <p className="animate-pulse">Consultando oráculo financeiro IA...</p>
    </div>
  );

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom duration-500">
      {/* Search Section */}
      <section className="bg-gradient-to-br from-indigo-900/20 to-slate-900 border border-slate-800 p-8 rounded-3xl shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <BrainCircuit className="text-blue-500" />
          <h2 className="text-xl font-bold">Análise Customizada por IA</h2>
        </div>
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
            <input 
              type="text" 
              placeholder="Digite um ticker para análise imediata (ex: VALE3, TSLA, MGLU3)..." 
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600 uppercase"
              value={searchTicker}
              onChange={e => setSearchTicker(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleCustomSearch()}
            />
          </div>
          <button 
            onClick={handleCustomSearch}
            disabled={searching}
            className="bg-blue-600 hover:bg-blue-700 px-8 rounded-2xl font-bold flex items-center gap-2 transition-all disabled:opacity-50"
          >
            {searching ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
            Perguntar à IA
          </button>
        </div>

        {customAnalysis && (
          <div className="mt-8 p-6 bg-slate-950/50 rounded-2xl border border-blue-500/20 animate-in fade-in slide-in-from-top duration-300">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-blue-400 uppercase tracking-widest">{searchTicker}</h4>
              <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-full">SCORE: {customAnalysis.rating}/10</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{customAnalysis.summary}</p>
          </div>
        )}
      </section>

      {/* Top Recommendations */}
      <div>
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Sparkles className="text-amber-500" size={20} /> 
          Top 5 Oportunidades do Dia
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recommendations.map((rec, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 p-8 rounded-3xl hover:border-blue-500/50 transition-all group cursor-pointer">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center font-bold">
                    {rec.ticker.substring(0, 2)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{rec.ticker}</h3>
                    <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold mt-1">
                      <TrendingUp size={14} /> Yield Esperado: {rec.expectedYield}
                    </div>
                  </div>
                </div>
                <div className="text-[10px] text-slate-500 font-bold bg-slate-800 px-2 py-1 rounded">IA SELECT</div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {rec.reason}
              </p>
              <button className="flex items-center gap-2 text-blue-500 text-xs font-bold uppercase tracking-widest group-hover:gap-4 transition-all">
                Ver fundamentos completos <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recommendations;
