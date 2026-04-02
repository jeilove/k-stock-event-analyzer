
import React from 'react';
import { ValuationMetrics } from '../types';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceArea
} from 'recharts';

interface Props {
  data: ValuationMetrics;
}

const ValuationSection: React.FC<Props> = ({ data }) => {
  const renderBandChart = (bandData: any[] | undefined, type: 'PER' | 'PBR') => {
    if (!bandData || !Array.isArray(bandData) || bandData.length === 0) {
      return (
        <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm flex items-center justify-center h-72">
          <p className="text-slate-400 font-bold text-sm text-center">
            {type} 밴드 데이터를 시각화할 수 없습니다.<br/>
            <span className="text-[10px] font-medium italic opacity-70">(충분한 히스토리 또는 전망 데이터 부재)</span>
          </p>
        </div>
      );
    }

    const sortedData = [...bandData].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    const forecastStartIndex = sortedData.findIndex(d => d.isForecast);
    const forecastStartLine = forecastStartIndex !== -1 ? sortedData[forecastStartIndex].date : null;

    const colors = type === 'PER' 
      ? { main: '#0f172a', high: '#f43f5e', avg: '#94a3b8', low: '#10b981' }
      : { main: '#0f172a', high: '#f59e0b', avg: '#94a3b8', low: '#3b82f6' };

    return (
      <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col h-full valuation-chart-container">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-sm font-black text-slate-800 flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${type === 'PER' ? 'bg-rose-500' : 'bg-blue-500'}`} />
            {type} 밴드 차트
          </h4>
          {forecastStartLine && (
            <span className="text-[9px] font-black text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full tracking-tighter">FORECAST</span>
          )}
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sortedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id={`forecastFill-${type}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f1f5f9" stopOpacity={0.8}/>
                  <stop offset="100%" stopColor="#f8fafc" stopOpacity={0.4}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="date" 
                tick={{fontSize: 9, fontWeight: 700, fill: '#cbd5e1'}} 
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                tick={{fontSize: 9, fontWeight: 700, fill: '#cbd5e1'}} 
                axisLine={false}
                tickLine={false}
                domain={['auto', 'auto']}
                tickFormatter={(v) => v >= 10000 ? `${(v/10000).toFixed(1)}조` : v.toLocaleString()}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', padding: '12px' }}
                labelStyle={{ fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}
                formatter={(value: any, name: string) => [
                  <span className="font-bold text-slate-800">{(Number(value) || 0).toLocaleString()}원</span>,
                  <span className="text-[10px] text-slate-400 ml-1">{name}</span>
                ]}
              />
              
              {forecastStartLine && (
                <ReferenceArea x1={forecastStartLine} fill={`url(#forecastFill-${type})`} />
              )}

              <Line type="monotone" dataKey="high" stroke={colors.high} strokeWidth={1} strokeDasharray="4 4" dot={false} name="High Band" connectNulls />
              <Line type="monotone" dataKey="avg" stroke={colors.avg} strokeWidth={1} strokeDasharray="4 4" dot={false} name="Avg Band" connectNulls />
              <Line type="monotone" dataKey="low" stroke={colors.low} strokeWidth={1} strokeDasharray="4 4" dot={false} name="Low Band" connectNulls />
              <Line type="monotone" dataKey="price" stroke={colors.main} strokeWidth={3} dot={{ r: 3, fill: colors.main, stroke: '#fff', strokeWidth: 1 }} name="Price" zIndex={20} connectNulls />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 bg-slate-900" />
            <span className="text-[9px] font-black text-slate-500">주가</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0 border-t border-dashed border-rose-500" />
            <span className="text-[9px] font-bold text-slate-400">상단</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0 border-t border-dashed border-slate-400" />
            <span className="text-[9px] font-bold text-slate-400">평균</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0 border-t border-dashed border-blue-500" />
            <span className="text-[9px] font-bold text-slate-400">하단</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 valuation-section">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Trailing PER', value: data?.currentPER, sub: '확정 실적 기준' },
          { label: 'Forward PER', value: data?.forwardPER, sub: '전망 실적 기준' },
          { label: 'Trailing PBR', value: data?.currentPBR, sub: '확정 자본 기준' },
          { label: 'Forward PBR', value: data?.forwardPBR, sub: '전망 자본 기준' }
        ].map((m, i) => (
          <div key={i} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm hover:border-blue-400 transition-all duration-300">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{m.label}</p>
            <p className="text-2xl font-black text-slate-800">
              {m.value || 'N/A'}<span className="text-xs ml-0.5 font-bold">배</span>
            </p>
            <p className="text-[8px] font-bold text-slate-300 mt-1">{m.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {renderBandChart(data?.perBands, 'PER')}
        {renderBandChart(data?.pbrBands, 'PBR')}
      </div>
    </div>
  );
};

export default ValuationSection;
