
export enum MarketImpact {
  POSITIVE = 'POSITIVE',
  NEGATIVE = 'NEGATIVE',
  OVERREACTION_POSITIVE = 'OVERREACTION_POSITIVE',
  OVERREACTION_NEGATIVE = 'OVERREACTION_NEGATIVE',
  NEUTRAL = 'NEUTRAL'
}

export interface StockEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  impactType: MarketImpact;
  shortTermMovement: string; 
  midTermMovement: string;   
  aiAnalysis: string;
  sources: string[];
}

export interface NewsItem {
  id: string;
  title: string;
  snippet: string;
  source: string;
  time: string;
  url: string;
  relevance: 'HIGH' | 'MEDIUM';
}

export interface FutureScenario {
  probability: number;
  reasons: string[];
}

export interface FinancialYearData {
  year: string;
  revenue: number; // 억원 단위
  profit: number;  // 억원 단위
  isForecast: boolean;
}

export interface ValuationMetrics {
  currentPER: number;
  currentPBR: number;
  forwardPER: number;
  forwardPBR: number;
  perBands: { date: string; price: number; high: number; avg: number; low: number; isForecast?: boolean }[];
  pbrBands: { date: string; price: number; high: number; avg: number; low: number; isForecast?: boolean }[];
}

export interface AnalystReport {
  date: string;
  institution: string;
  analyst: string;
  title: string;
  summary: string;
  targetPrice: string;
}

export interface AnalystConsensus {
  rating: string;
  targetPrice: string;
  keyOpinions: string[];
  consensusScore: number; // 1-5 scale
  recentReports: AnalystReport[];
}

export interface StockAnalysis {
  stockName: string;
  ticker: string;
  summary: string;
  events: StockEvent[];
  historicalPrices: { date: string; price: number }[];
  futurePredictions: {
    rise: FutureScenario;
    neutral: FutureScenario;
    fall: FutureScenario;
  };
  analystConsensus: AnalystConsensus;
  financials: FinancialYearData[];
  valuation: ValuationMetrics;
}
