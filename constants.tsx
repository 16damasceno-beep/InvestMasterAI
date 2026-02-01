
import { AssetData } from './types';

export const MOCK_ASSETS: AssetData[] = [
  {
    ticker: "PETR4",
    name: "Petrobras PN",
    type: "acao",
    price: 36.45,
    change24h: 1.2,
    dividendYield: 17.5,
    lastDividend: 1.15,
    nextDividendDate: "20/05/2024",
    p_l: 3.4,
    p_vp: 1.1,
    history: [
      { date: "10 anos", value: 12 },
      { date: "5 anos", value: 18 },
      { date: "1 ano", value: 25 },
      { date: "6 meses", value: 30 },
      { date: "3 meses", value: 33 },
      { date: "Hoje", value: 36.45 }
    ]
  },
  {
    ticker: "HGLG11",
    name: "CGHG Logística",
    type: "fii",
    price: 162.80,
    change24h: -0.2,
    dividendYield: 8.9,
    lastDividend: 1.10,
    nextDividendDate: "15/05/2024",
    p_vp: 1.02,
    history: [
      { date: "5 anos", value: 140 },
      { date: "1 ano", value: 155 },
      { date: "6 meses", value: 165 },
      { date: "Hoje", value: 162.80 }
    ]
  },
  {
    ticker: "AAPL",
    name: "Apple Inc.",
    type: "us_stock",
    price: 183.20,
    change24h: 0.85,
    dividendYield: 0.52,
    lastDividend: 0.24,
    p_l: 28.5,
    history: [
      { date: "10 anos", value: 20 },
      { date: "5 anos", value: 50 },
      { date: "1 ano", value: 150 },
      { date: "Hoje", value: 183.20 }
    ]
  },
  {
    ticker: "IVV",
    name: "iShares Core S&P 500 ETF",
    type: "us_stock",
    price: 520.40,
    change24h: 0.30,
    dividendYield: 1.35,
    lastDividend: 1.54,
    history: [
      { date: "1 ano", value: 410 },
      { date: "Hoje", value: 520.40 }
    ]
  }
];

export const MY_PORTFOLIO = [
  { ticker: 'PETR4', quantity: 100, averagePrice: 30.50, type: 'acao' },
  { ticker: 'HGLG11', quantity: 50, averagePrice: 158.00, type: 'fii' },
  { ticker: 'AAPL', quantity: 10, averagePrice: 170.00, type: 'us_stock' },
];
