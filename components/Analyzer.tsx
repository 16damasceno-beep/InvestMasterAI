
import React, { useState } from 'react';
import { Search, BrainCircuit, CheckCircle2, AlertTriangle, TrendingUp, TrendingDown, Info, Loader2 } from 'lucide-react';
import { analyzeAsset } from '../services/geminiService';
import { MOCK_ASSETS } from '../constants';
import { AIAnalysis, AssetData } from '../types';

const Analyzer: React.FC = () => {
  const [ticker, setTicker] = useState('');
  const [selectedAsset, setSelectedAsset] = useState<Partial<AssetData> | null>(null);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!ticker) return;
    setLoading(true);
    setAnalysis(null);
    
    const assetInMock = MOCK_ASSETS.find(a => a.ticker.toUpperCase() === ticker.toUpperCase());
    
    const assetToAnalyze = assetInMock || { 
      ticker: ticker.toUpperCase(), 
      name: "Ativo não mapeado localmente",
      price: 0,
      dividendYield: 0
    };

    setSelectedAsset(assetToAnalyze);
    
    const res = await analyzeAsset(ticker.toUpperCase(), assetInMock || { info: "Ticker desconhecido no mock, use conhecimento geral." });
    setAnalysis(res);
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom duration-500">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl">
        <h2 className="text-2xl font-bold mb-2">Analisador de Ativos com IA</h2>
        <p className="text-slate-400 mb-8">Digite qualquer ticker (Ação, FII ou Stocks) para uma análise instantânea baseada em fundamentos.</p>
        
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
            <input 
              type="text" 
              placeholder="Ex: WEGE3, IVVB11, TSLA..." 
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-blue-600 outline-none transition-all uppercase font-bold"
              value={ticker}
              onChange={(e) => setTicker(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <button 
            onClick={handleSearch}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white px-8 rounded-2xl font-bold transition-all flex items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <BrainCircuit size={20} />}
            {loading ? 'Consultando IA...' : 'Analisar'}
          </button>
        </div>
      </div>

      {selectedAsset && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-bold">{selectedAsset.ticker}</h3>
                  <p className="text-slate-400 text-xs">{selectedAsset.name}</p>
                </div>
                {selectedAsset.change24h && (
                    <div className={`px-3 py-1 rounded-lg text-sm font-bold ${selectedAsset.change24h > 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                        {selectedAsset.change24h > 0 ? '+' : ''}{selectedAsset.change24h}%
                    </div>
                )}
              </div>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Preço Estimado</span>
                  <span className="font-bold">{selectedAsset.price ? `R$ ${selectedAsset.price}` : 'Consultando...'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Dividend Yield</span>
                  <span className="font-bold text-blue-400">{selectedAsset.dividendYield}%</span>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-800">
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Status do Ativo</p>
                    <p className="text-xs text-slate-400 mt-2">Dados em tempo real via IA. Verifique sempre com sua corretora antes de operar.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            {analysis ? (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                <div className="bg-slate-800/80 p-6 flex justify-between items-center border-b border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center font-black text-xl shadow-lg shadow-blue-500/20">
                      {analysis.rating}
                    </div>
                    <div>
                      <h4 className="font-bold">Relatório de IA Master</h4>
                      <p className="text-xs text-slate-400">Análise de fundamentos e sentimento</p>
                    </div>
                  </div>
                  <div className={`px-4 py-2 rounded-xl font-bold flex items-center gap-2 ${
                    analysis.verdict === 'Comprar' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 
                    analysis.verdict === 'Vender' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-slate-700 text-slate-300'
                  }`}>
                    {analysis.verdict === 'Comprar' ? <TrendingUp size={18} /> : analysis.verdict === 'Vender' ? <TrendingDown size={18} /> : <div />}
                    {analysis.verdict}
                  </div>
                </div>
                <div className="p-8 space-y-8">
                  <div>
                    <h5 className="font-bold mb-3 flex items-center gap-2 text-blue-400 uppercase text-xs tracking-widest">
                        <BrainCircuit size={16} /> Resumo Estratégico
                    </h5>
                    <p className="text-slate-300 leading-relaxed text-sm">{analysis.summary}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-800">
                    <div className="space-y-4">
                      <h5 className="font-bold text-emerald-500 flex items-center gap-2 text-xs uppercase tracking-widest">PONTOS FORTES</h5>
                      <ul className="space-y-3">
                        {analysis.positives.map((p, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
                            <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h5 className="font-bold text-amber-500 flex items-center gap-2 text-xs uppercase tracking-widest">FATORES DE RISCO</h5>
                      <ul className="space-y-3">
                        {analysis.risks.map((r, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
                            <AlertTriangle size={16} className="text-amber-500 mt-0.5 flex-shrink-0" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ) : loading ? (
              <div className="h-64 flex flex-col items-center justify-center bg-slate-900 border border-slate-800 rounded-3xl p-12 text-slate-400 gap-4">
                <Loader2 className="animate-spin text-blue-500" size={32} />
                <p className="font-medium">A IA está processando anos de dados financeiros...</p>
              </div>
            ) : (
                <div className="h-64 flex flex-col items-center justify-center bg-slate-900 border border-slate-800 rounded-3xl border-dashed p-12 text-slate-500">
                  <BrainCircuit size={48} className="mb-4 opacity-10" />
                  <p>Aguardando ativo para gerar análise preditiva...</p>
                </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Analyzer;
