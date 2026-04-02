
import React, { useState } from 'react';
import { MarketImpact, StockEvent } from '../types';
import { AlertCircle, TrendingUp, TrendingDown, Info, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

interface Props {
  event: StockEvent;
}

const EventCard: React.FC<Props> = ({ event }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getImpactStyles = (type: MarketImpact) => {
    switch (type) {
      case MarketImpact.POSITIVE: 
        return { label: '긍정적', color: 'bg-emerald-100 text-emerald-700', icon: <TrendingUp size={16} /> };
      case MarketImpact.NEGATIVE: 
        return { label: '부정적', color: 'bg-red-100 text-red-700', icon: <TrendingDown size={16} /> };
      case MarketImpact.OVERREACTION_POSITIVE: 
        return { label: '과도한 낙관', color: 'bg-purple-100 text-purple-700', icon: <AlertCircle size={16} /> };
      case MarketImpact.OVERREACTION_NEGATIVE: 
        return { label: '과도한 공포', color: 'bg-amber-100 text-amber-700', icon: <AlertCircle size={16} /> };
      default: 
        return { label: '중립', color: 'bg-slate-100 text-slate-700', icon: <Info size={16} /> };
    }
  };

  const styles = getImpactStyles(event?.impactType || MarketImpact.NEUTRAL);
  const shortMovement = event?.shortTermMovement || '데이터 없음';
  const midMovement = event?.midTermMovement || '데이터 없음';

  return (
    <div 
      id={`event-${event?.id}`}
      className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 flex flex-col h-full scroll-mt-20"
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold text-slate-400 tracking-wider">{event?.date || '날짜 정보 없음'}</span>
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tight ${styles.color}`}>
          {styles.icon}
          {styles.label}
        </div>
      </div>
      
      <h4 className="text-lg font-black text-slate-900 mb-3 leading-tight flex-grow">{event?.title || '이벤트 제목 없음'}</h4>
      <p className="text-slate-600 text-sm mb-5 leading-relaxed line-clamp-2">{event?.description || '설명이 없습니다.'}</p>
      
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
          <p className="text-[9px] uppercase font-black text-slate-400 mb-1">단기 변동성</p>
          <p className={`text-sm font-black ${shortMovement.includes('+') ? 'text-emerald-600' : shortMovement.includes('-') ? 'text-red-600' : 'text-slate-600'}`}>
            {shortMovement}
          </p>
        </div>
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
          <p className="text-[9px] uppercase font-black text-slate-400 mb-1">중기 변동성</p>
          <p className={`text-sm font-black ${midMovement.includes('+') ? 'text-emerald-600' : midMovement.includes('-') ? 'text-red-600' : 'text-slate-600'}`}>
            {midMovement}
          </p>
        </div>
      </div>
      
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full py-2 flex items-center justify-center gap-2 text-xs font-black text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors mb-2"
      >
        {isExpanded ? (
          <>간략히 보기 <ChevronUp size={14} /></>
        ) : (
          <>상세 분석 보기 <ChevronDown size={14} /></>
        )}
      </button>

      {isExpanded && (
        <div className="animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="border-t border-slate-100 pt-4 mt-2">
            <p className="text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">AI 심층 분석</p>
            <div className="text-sm text-slate-700 font-medium leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 italic">
              {event?.aiAnalysis ? (
                `"${event.aiAnalysis}"`
              ) : (
                <span className="text-slate-400 font-bold text-xs italic">심층 분석 데이터를 생성하는 중입니다.</span>
              )}
            </div>
          </div>

          {event?.sources && event.sources.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-50">
              <p className="text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">참고 자료</p>
              <div className="flex flex-wrap gap-2">
                {event.sources.map((src, i) => (
                  <a 
                    key={i} 
                    href={src} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-all shadow-sm"
                  >
                    <ExternalLink size={10} className="text-blue-500" /> 출처 {i + 1}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EventCard;
