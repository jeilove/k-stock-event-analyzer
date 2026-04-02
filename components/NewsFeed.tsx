
import React, { useMemo } from 'react';
import { NewsItem } from '../types';
import { Globe, ExternalLink, Clock, Radio } from 'lucide-react';

interface Props {
  news: NewsItem[];
  loading: boolean;
}

const NewsFeed: React.FC<Props> = ({ news, loading }) => {
  // 최신순으로 정렬
  const sortedNews = useMemo(() => {
    return [...news].sort((a, b) => {
      try {
        const dateA = new Date(a.time).getTime();
        const dateB = new Date(b.time).getTime();
        return dateB - dateA;
      } catch {
        return 0;
      }
    });
  }, [news]);

  const formatTime = (timeStr: string): string => {
    try {
      const date = new Date(timeStr);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      
      if (diffDays === 0) {
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        if (diffHours === 0) {
          return '방금 전';
        }
        return `${diffHours}시간 전`;
      } else if (diffDays === 1) {
        return '어제';
      } else if (diffDays < 7) {
        return `${diffDays}일 전`;
      } else {
        return date.toLocaleDateString('ko-KR');
      }
    } catch {
      return timeStr;
    }
  };
  if (loading) {
    return (
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-2 h-2 bg-rose-500 rounded-full animate-ping" />
          <h4 className="text-xl font-black text-slate-800">실시간 마켓 인텔리전스</h4>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-24 bg-slate-50 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!news || news.length === 0) return null;

  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
          </div>
          <h4 className="text-xl font-black text-slate-800">실시간 마켓 인텔리전스</h4>
        </div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
          실시간 업데이트
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sortedNews.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col p-5 bg-slate-50 rounded-3xl border border-transparent hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-3">
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
                item.relevance === 'HIGH' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600'
              }`}>
                {item.relevance === 'HIGH' ? '긴급' : '주요 소식'}
              </span>
              <div className="flex items-center gap-2 text-slate-400">
                <Clock size={12} />
                <span className="text-[10px] font-bold">{formatTime(item.time)}</span>
              </div>
            </div>
            
            <h5 className="text-sm font-black text-slate-900 mb-2 line-clamp-2 leading-snug">
              {item.title}
            </h5>
            
            <p className="text-xs text-slate-500 mb-4 line-clamp-2 leading-relaxed font-medium">
              {item.snippet}
            </p>

            <div className="mt-auto flex items-center justify-between pt-3 border-t border-slate-100/50">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center border border-slate-200 shadow-xs">
                  <Globe size={10} className="text-blue-500" />
                </div>
                <span className="text-[10px] font-bold text-slate-600 uppercase">{item.source}</span>
              </div>
              
              <a 
                href={item.url}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-sm"
              >
                <span className="text-[10px] font-black">원문 보기</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsFeed;
