
import React, { useMemo, useState } from 'react';
import { 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceDot,
  ComposedChart
} from 'recharts';
import { StockAnalysis, MarketImpact } from '../types';

interface Props {
  data: StockAnalysis;
}

const StockChart: React.FC<Props> = ({ data }) => {
  const [hoveredEventId, setHoveredEventId] = useState<string | null>(null);

  const getImpactColor = (type: MarketImpact) => {
    switch (type) {
      case MarketImpact.POSITIVE: return '#10b981';
      case MarketImpact.NEGATIVE: return '#ef4444';
      case MarketImpact.OVERREACTION_POSITIVE: return '#8b5cf6';
      case MarketImpact.OVERREACTION_NEGATIVE: return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const chartData = useMemo(() => {
    if (!data?.historicalPrices || data.historicalPrices.length === 0) return [];
    return data.historicalPrices;
  }, [data.historicalPrices]);

  const scrollToEvent = (id: string) => {
    const element = document.getElementById(`event-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      element.classList.add('ring-4', 'ring-blue-500/20', 'bg-blue-50');
      setTimeout(() => {
        element.classList.remove('ring-4', 'ring-blue-500/20', 'bg-blue-50');
      }, 2000);
    }
  };

  const renderEventLabel = (props: any, eventId: string) => {
    const { cx, cy, value, fill } = props;
    if (!cx || !cy) return null;
    const isHovered = hoveredEventId === eventId;
    const displayValue = value && value.length > 8 ? value.substring(0, 7) + '..' : (value || '');

    return (
      <g 
        className="cursor-pointer transition-all duration-200"
        onMouseEnter={() => setHoveredEventId(eventId)}
        onMouseLeave={() => setHoveredEventId(null)}
        onClick={() => scrollToEvent(eventId)}
      >
        <rect x={cx - 40} y={cy - (isHovered ? 50 : 45)} width={80} height={20} rx={4} fill={isHovered ? fill : "white"} stroke={fill} strokeWidth={1.5} className="filter drop-shadow-md" />
        <text x={cx} y={cy - (isHovered ? 36 : 31)} textAnchor="middle" fill={isHovered ? "white" : fill} fontSize={9} fontWeight="bold">{displayValue}</text>
        <circle cx={cx} cy={cy} r={isHovered ? 6 : 4} fill={fill} stroke="white" strokeWidth={1.5} />
      </g>
    );
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const dataPoint = payload[0].payload;
      return (
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xl max-w-xs">
          <p className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">{label}</p>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500">주가</span>
              <span className="text-sm font-black text-blue-600">{(dataPoint.price || 0).toLocaleString()}원</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const chartWidth = Math.max(1200, chartData.length * 50);

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm overflow-hidden chart-container">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            주가 차트
            <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md font-black">STOCK PRICE</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">이벤트 발생 시점의 주가 흐름을 시각화합니다</p>
        </div>
        <div className="flex flex-wrap gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-1.5 text-[9px] font-black text-blue-600">
            <div className="w-3 h-0.5 bg-blue-600" /> 주가 추이
          </div>
        </div>
      </div>
      
      <div className="overflow-x-auto pb-4 custom-scrollbar">
        <div style={{ width: `${chartWidth}px`, height: '500px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 60, right: 80, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fontWeight: 500 }} stroke="#94a3b8" tickMargin={12} />
              <YAxis domain={['auto', 'auto']} tick={{ fontSize: 10, fontWeight: 500 }} stroke="#2563eb" tickFormatter={(v) => v?.toLocaleString() + '원'} />
              <Tooltip content={<CustomTooltip />} />
              
              <Line type="monotone" dataKey="price" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />

              {(data?.events || []).map((event) => {
                const dateKey = event.date.substring(0, 10);
                const match = chartData.find(p => p.date.substring(0, 10) === dateKey);
                if (match) {
                  return (
                    <ReferenceDot key={event.id} x={match.date} y={match.price} r={0} isFront={true} label={{ content: (props) => renderEventLabel({ ...props, value: event.title, fill: getImpactColor(event.impactType) }, event.id) }} />
                  );
                }
                return null;
              })}
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default StockChart;
