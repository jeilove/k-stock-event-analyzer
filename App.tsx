
import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { Search, Loader2, TrendingUp, AlertTriangle, HelpCircle, BarChart3, FileText, Download, Globe, Zap, Cpu, FileSpreadsheet, History, Trash2, Clock, ChevronRight, Target, Lightbulb, FileCode, Users, Quote, Filter, X, FileJson, Calculator, RefreshCw, FileDown, Calendar, Bookmark, Check, Award, Radio } from 'lucide-react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { analyzeStockEvents, fetchLatestNews } from './services/claudeService';
import { MarketImpact, StockAnalysis, StockEvent, NewsItem } from './types';
import StockChart from './components/StockChart';
import EventCard from './components/EventCard';
import NewsFeed from './components/NewsFeed';
import FinancialForecast from './components/FinancialForecast';
import ValuationSection from './components/ValuationSection';
import ConsensusSection from './components/ConsensusSection';
import { POPULAR_STOCKS } from './constants/popularStocks';

interface HistoryItem {
  stockName: string;
  ticker: string;
  summary: string;
  timestamp: number;
  fullAnalysis: StockAnalysis;
  news: NewsItem[];
}

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [newsLoading, setNewsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<StockAnalysis | null>(null);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [filter, setFilter] = useState<MarketImpact | 'ALL'>('ALL');
  
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef<HTMLDivElement>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedHistory = localStorage.getItem('k_stock_analysis_history_v3');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  const saveToHistory = useCallback((newAnalysis: StockAnalysis, newsData: NewsItem[]) => {
    const historyEntry: HistoryItem = {
      stockName: newAnalysis.stockName,
      ticker: newAnalysis.ticker,
      summary: newAnalysis.summary,
      fullAnalysis: newAnalysis,
      news: newsData,
      timestamp: Date.now()
    };
    setHistory(prev => {
      const filtered = prev.filter(item => item.stockName.toLowerCase() !== historyEntry.stockName.toLowerCase());
      const updated = [historyEntry, ...filtered].slice(0, 10); 
      localStorage.setItem('k_stock_analysis_history_v3', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isCurrentSaved = useMemo(() => {
    if (!analysis) return false;
    return history.some(h => h.stockName.toLowerCase() === analysis.stockName.toLowerCase());
  }, [analysis, history]);

  const handleSearch = useCallback(async (e?: React.FormEvent, stockToSearch?: string, forceRefresh: boolean = false) => {
    if (e) e.preventDefault();
    const targetQuery = (stockToSearch || query).trim();
    if (!targetQuery) return;

    if (!forceRefresh) {
      const existing = history.find(h => 
        h.stockName.toLowerCase() === targetQuery.toLowerCase() || 
        h.ticker.toLowerCase() === targetQuery.toLowerCase()
      );
      if (existing) {
        setAnalysis(existing.fullAnalysis);
        setNews(existing.news);
        setQuery(existing.stockName);
        setError(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }

    setLoading(true);
    setNewsLoading(true);
    setError(null);
    setShowSuggestions(false);
    
    try {
      // Claude Opus API를 사용하여 분석을 수행합니다.
      const analysisResult = await analyzeStockEvents(targetQuery);
      
      // 뉴스 데이터를 병렬로 가져옵니다.
      const newsResult = await fetchLatestNews(targetQuery);
      
      setAnalysis(analysisResult);
      setNews(newsResult);
      saveToHistory(analysisResult, newsResult);
    } catch (err: any) {
      setError(err.message || '분석 중 오류가 발생했습니다.');
      console.error("Search Error:", err);
    } finally {
      setLoading(false);
      setNewsLoading(false);
    }
  }, [query, history, saveToHistory]);

  const exportToPDF = useCallback(async () => {
    if (!analysis || !reportRef.current) return;
    setPdfLoading(true);
    try {
      const element = reportRef.current;
      const originalStyle = element.getAttribute('style') || '';
      element.setAttribute('style', originalStyle + '; width: 1100px !important; background-color: #f8fafc;');

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#f8fafc',
        logging: false,
        onclone: (clonedDoc) => {
          const valSection = clonedDoc.querySelector('.valuation-section') as HTMLElement;
          if (valSection) {
            valSection.style.display = 'block';
            valSection.style.width = '100%';
          }
          const charts = clonedDoc.querySelectorAll('.valuation-chart-container') as NodeListOf<HTMLElement>;
          charts.forEach(c => {
            c.style.marginBottom = '60px';
            c.style.breakInside = 'avoid';
          });
          const ping = clonedDoc.querySelectorAll('.animate-ping, .animate-pulse');
          ping.forEach(p => (p as HTMLElement).style.display = 'none');
        }
      });

      element.setAttribute('style', originalStyle);

      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdf.internal.pageSize.getHeight();

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pdf.internal.pageSize.getHeight();
      }
      pdf.save(`${analysis.stockName}_Intelligence_Report.pdf`);
    } catch (err) {
      console.error("PDF generation error:", err);
      alert("PDF 저장 중 오류가 발생했습니다.");
    } finally {
      setPdfLoading(false);
    }
  }, [analysis]);

  const exportToHTML = useCallback(async () => {
    if (!analysis) return;
    const generateHTML = (data: StockAnalysis, newsList: NewsItem[]) => `
      <!DOCTYPE html>
      <html lang="ko">
      <head>
        <meta charset="UTF-8">
        <title>${data.stockName} 마켓 리포트</title>
        <style>
          body { font-family: 'Noto Sans KR', sans-serif; padding: 40px; color: #334155; max-width: 1000px; margin: auto; background: #f8fafc; }
          .container { background: white; padding: 50px; border-radius: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
          .header { border-bottom: 5px solid #3b82f6; padding-bottom: 25px; margin-bottom: 50px; }
          .section { margin-bottom: 50px; }
          h1 { margin: 0; color: #1e293b; font-size: 2.5rem; font-weight: 900; }
          h2 { color: #1e293b; border-left: 6px solid #3b82f6; padding-left: 20px; font-size: 1.8rem; margin-bottom: 30px; }
          .box { background: #f8fafc; padding: 30px; border-radius: 20px; border: 1px solid #e2e8f0; }
          .summary { font-size: 1.3rem; font-weight: bold; line-height: 1.7; color: #1e40af; border-left: 4px solid #3b82f6; }
          table { width: 100%; border-collapse: collapse; margin-top: 25px; border-radius: 15px; overflow: hidden; border: 1px solid #e2e8f0; }
          th, td { padding: 15px; border-bottom: 1px solid #e2e8f0; text-align: left; }
          th { background: #f1f5f9; font-weight: 900; color: #475569; }
          .event { margin-bottom: 25px; padding: 25px; border-radius: 20px; background: white; border: 1px solid #e2e8f0; }
          .news { margin-bottom: 20px; border-bottom: 1px solid #f1f5f9; padding-bottom: 15px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>${data.stockName} (${data.ticker})</h1>
            <p>AI 마켓 인텔리전스 | 리포트 생성일: ${new Date().toLocaleDateString()}</p>
          </div>
          <div class="section">
            <h2>1. AI 분석 요약</h2>
            <div class="box summary">"${data.summary}"</div>
          </div>
          <div class="section">
            <h2>2. 실적 전망 (2022-2027)</h2>
            <table>
              <thead><tr><th>연도</th><th>매출(억)</th><th>영업이익(억)</th><th>이익률</th><th>구분</th></tr></thead>
              <tbody>
                ${data.financials.map(f => `
                  <tr>
                    <td>${f.year}</td>
                    <td>${f.revenue?.toLocaleString()}</td>
                    <td>${f.profit?.toLocaleString()}</td>
                    <td>${f.revenue > 0 ? ((f.profit / f.revenue) * 100).toFixed(1) : '0.0'}%</td>
                    <td>${f.isForecast ? '전망' : '실적'}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="section">
            <h2>3. 주요 이벤트 타임라인</h2>
            ${data.events.map(e => `
              <div class="event">
                <div style="font-weight:900; color:#3b82f6; margin-bottom:5px;">${e.date} | ${e.impactType}</div>
                <strong style="font-size:1.2rem; display:block; margin-bottom:10px;">${e.title}</strong>
                <p style="color:#64748b; margin-bottom:15px;">${e.description}</p>
                <div style="background:#f1f5f9; padding:15px; border-radius:10px; font-weight:bold;">AI 분석: ${e.aiAnalysis}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </body>
      </html>
    `;
    const blob = new Blob([generateHTML(analysis, news)], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${analysis.stockName}_Intelligence_Report.html`;
    link.click();
  }, [analysis, news]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setAnalysis(null); setQuery(''); }}>
            <div className="bg-blue-600 p-1.5 rounded-lg text-white"><BarChart3 size={20} /></div>
            <h1 className="text-xl font-black tracking-tight text-slate-800">K-Stock Intelligence</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 mt-8">
        <section className="bg-slate-900 rounded-[2.5rem] p-10 md:p-16 shadow-2xl mb-12 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
              기업 가치와 시장 이벤트를 <br /><span className="text-blue-500">완벽하게 정렬합니다.</span>
            </h2>
            <div className="max-w-3xl relative" ref={suggestionRef}>
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text" 
                  value={query} 
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuery(val);
                    if (val.trim()) {
                      setSuggestions(POPULAR_STOCKS.filter(s => s.includes(val)).slice(0, 5));
                      setShowSuggestions(true);
                    } else {
                      setShowSuggestions(false);
                    }
                  }}
                  onFocus={() => query.trim() && setShowSuggestions(true)}
                  placeholder="종목명을 입력하세요 (예: 삼성전자)"
                  className="w-full h-16 pl-14 pr-36 rounded-2xl bg-white text-slate-900 shadow-xl focus:outline-none text-lg font-bold"
                />
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
                <button
                  type="submit" disabled={loading}
                  className="absolute right-2 top-2 bottom-2 px-8 rounded-xl bg-blue-600 text-white font-black hover:bg-blue-700 disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : '분석 실행'}
                </button>
              </form>
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl z-50 overflow-hidden border border-slate-100">
                  {suggestions.map((s, idx) => (
                    <button key={idx} onClick={() => { setQuery(s); handleSearch(undefined, s); }} className="w-full px-6 py-3 text-left hover:bg-slate-50 font-bold text-slate-700 transition-colors border-b border-slate-50 last:border-0">{s}</button>
                  ))}
                </div>
              )}
            </div>
            {history.length > 0 && !loading && !analysis && (
              <div className="mt-8">
                <p className="text-xs font-black text-slate-500 uppercase mb-3 flex items-center gap-2"><History size={12}/> 최근 분석 기록</p>
                <div className="flex flex-wrap gap-2">
                  {history.slice(0, 5).map((h, i) => (
                    <button key={i} onClick={() => handleSearch(undefined, h.stockName)} className="bg-white/10 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-white/20 transition-all border border-white/10">{h.stockName}</button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]"></div>
        </section>

        {error && (
          <div className="mb-12 bg-rose-50 border-2 border-rose-200 p-8 rounded-3xl animate-in fade-in duration-300 shadow-xl shadow-rose-100/50">
            <div className="flex items-start gap-4">
              <div className="p-4 bg-rose-100 text-rose-600 rounded-2xl shadow-sm">
                <AlertTriangle size={32} />
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-black text-rose-800 mb-2">분석 과정에서 문제가 발생했습니다</h3>
                <p className="text-sm text-rose-600 font-bold leading-relaxed whitespace-pre-line bg-white/50 p-4 rounded-xl border border-rose-100">{error}</p>
                <div className="mt-6 flex gap-3">
                  <button 
                    onClick={() => handleSearch(undefined, query, true)} 
                    className="px-8 py-3 bg-rose-600 text-white rounded-xl font-black text-sm shadow-lg shadow-rose-300 hover:bg-rose-700 transition-all flex items-center gap-2"
                  >
                    <RefreshCw size={18} /> 재시도하기
                  </button>
                  <p className="text-[10px] text-rose-400 font-bold flex items-center italic">
                    * Claude API 호출 시 오류가 발생했습니다. API 키와 네트워크 연결을 확인해주세요.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div className="py-32 text-center animate-pulse">
            <div className="relative w-28 h-28 mx-auto mb-8">
              <div className="absolute inset-0 bg-blue-600/10 rounded-full animate-ping"></div>
              <div className="relative z-10 w-full h-full bg-white rounded-full flex items-center justify-center border-4 border-blue-600 border-t-transparent animate-spin">
                <Loader2 className="text-blue-600" size={48} />
              </div>
            </div>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">Claude Opus 분석 중...</h3>
            <p className="mt-4 text-slate-400 font-bold max-w-md mx-auto leading-relaxed">
              고급 AI 분석으로 종합 리포트를 생성하고 있습니다. <br/>
              (2027년 전망 데이터 포함)
            </p>
          </div>
        )}

        {analysis && !loading && (
          <div className="space-y-12 animate-in fade-in duration-1000">
            <div className="flex flex-wrap gap-4 justify-between items-center bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 text-white px-5 py-2.5 rounded-2xl font-black shadow-lg shadow-blue-200">{analysis.ticker}</div>
                <div>
                  <h3 className="text-3xl font-black text-slate-900">{analysis.stockName}</h3>
                  <p className="text-[10px] font-black text-slate-400 tracking-widest uppercase flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> Analysis Active
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={exportToHTML} className="px-6 py-3 bg-slate-50 text-slate-600 border border-slate-200 rounded-2xl font-bold hover:bg-slate-100 transition-all text-sm">HTML 보고서</button>
                <button 
                  onClick={exportToPDF} 
                  disabled={pdfLoading} 
                  className="px-8 py-3 bg-rose-600 text-white rounded-2xl font-black hover:bg-rose-700 transition-all text-sm flex items-center gap-2 shadow-lg shadow-rose-200 disabled:opacity-50"
                >
                  {pdfLoading ? <Loader2 className="animate-spin" size={18} /> : <FileDown size={18} />} PDF 리포트
                </button>
              </div>
            </div>

            <div ref={reportRef} className="space-y-16 bg-slate-50 p-4 rounded-[3rem]">
              <section className="bg-blue-600 rounded-[2.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6 opacity-80">
                    <Zap size={20} className="text-yellow-300" />
                    <h4 className="text-[11px] font-black uppercase tracking-[0.3em]">AI Executive Summary</h4>
                  </div>
                  <p className="text-2xl md:text-4xl font-black leading-tight italic tracking-tight group-hover:scale-[1.01] transition-transform">
                    "{analysis.summary}"
                  </p>
                </div>
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-60 h-60 bg-blue-400/20 rounded-full blur-[80px]"></div>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-10 px-4">
                  <div className="p-3 bg-rose-100 text-rose-600 rounded-2xl shadow-sm"><Award size={28} /></div>
                  <div>
                    <h4 className="text-3xl font-black text-slate-800">컨센서스 및 리포트</h4>
                    <p className="text-xs text-slate-400 font-bold mt-1">최근 발행된 주요 증권사 투자의견 및 리포트 요약</p>
                  </div>
                </div>
                <ConsensusSection consensus={analysis.analystConsensus} />
              </section>

              <section>
                <div className="flex items-center gap-3 mb-10 px-4">
                  <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl shadow-sm"><Calculator size={28} /></div>
                  <div>
                    <h4 className="text-3xl font-black text-slate-800">밸류에이션 밴드 분석</h4>
                    <p className="text-xs text-slate-400 font-bold mt-1">역사적 PER/PBR 수준 대비 현재 가치 평가</p>
                  </div>
                </div>
                <ValuationSection data={analysis.valuation} />
              </section>

              <section>
                <div className="flex items-center gap-3 mb-10 px-4">
                  <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl shadow-sm"><TrendingUp size={28} /></div>
                  <div>
                    <h4 className="text-3xl font-black text-slate-800">중장기 실적 전망</h4>
                    <p className="text-xs text-slate-400 font-bold mt-1">2027년까지의 매출 및 영업이익 시뮬레이션</p>
                  </div>
                </div>
                <FinancialForecast data={analysis.financials} />
              </section>

              <section>
                <div className="flex items-center gap-3 mb-10 px-4">
                  <div className="p-3 bg-rose-100 text-rose-600 rounded-2xl shadow-sm"><Radio size={28} /></div>
                  <div>
                    <h4 className="text-3xl font-black text-slate-800">실시간 마켓 인텔리전스</h4>
                    <p className="text-xs text-slate-400 font-bold mt-1">시장에 영향을 미치는 최신 핵심 뉴스</p>
                  </div>
                </div>
                <NewsFeed news={news} loading={newsLoading} />
              </section>

              <section>
                <div className="flex items-center gap-3 mb-10 px-4">
                  <div className="p-3 bg-purple-100 text-purple-600 rounded-xl shadow-sm"><Calendar size={28} /></div>
                  <div>
                    <h4 className="text-3xl font-black text-slate-800">주가 및 이벤트 타임라인</h4>
                    <p className="text-xs text-slate-400 font-bold mt-1">주가 변동을 일으킨 주요 공시 및 이벤트 분석</p>
                  </div>
                </div>
                <div className="space-y-12">
                  <StockChart data={analysis} />
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {analysis.events.map(e => <EventCard key={e.id} event={e} />)}
                  </div>
                </div>
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
