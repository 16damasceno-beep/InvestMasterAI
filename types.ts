
export type AssetType = 'acao' | 'fii' | 'us_stock' | 'selic' | 'dollar';

export interface AssetData {
  ticker: string;
  name: string;
  type: AssetType;
  price: number;
  change24h: number;
  dividendYield: number;
  lastDividend: number;
  nextDividendDate?: string;
  p_l?: number;
  p_vp?: number;
  history: { date: string; value: number }[];
}

export interface PortfolioItem {
  ticker: string;
  quantity: number;
  averagePrice: number;
  type: AssetType;
}

export interface AIAnalysis {
  rating: number; // 1-10
  verdict: 'Comprar' | 'Neutro' | 'Vender';
  summary: string;
  risks: string[];
  positives: string[];
}
