
import React from 'react';
import { AnalystConsensus } from '../types';
import { Target, Users, Quote, TrendingUp, FileText, User, Building2, Calendar } from 'lucide-react';

interface Props {
  consensus: AnalystConsensus;
}

const ConsensusSection: React.FC<Props> = ({ consensus }) => {
  const getScoreInfo = (score: number) => {
    if (score >= 4.5) return { label: '강력 매수', color: 'bg-rose-500', text: 'text-rose-600' };
    if (score >= 3.5) return { label: '매수', color: 'bg-orange-500', text: 'text-orange-600' };
    if (score >= 2.5) return { label: '보유', color: 'bg-slate-400', text: 'text-slate-600' };
    return { label: '매도', color: 'bg-blue-500', text: 'text-blue-600' };
  };

  const info = getScoreInfo(consensus.consensusScore || 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Target Price & Rating Card */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col justify-center h-full group hover:border-blue-300 transition-all">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Target size={14} className="text-blue-500" /> Analyst Consensus
            </p>
            
            <div className="space-y-6">
              <div>
                <p className="text-sm font-bold text-slate-500 mb-1">투자의견</p>
                <div className="flex items-baseline gap-2">
                  <span className={`text-4xl font-black ${info.text}`}>{consensus.rating || 'N/A'}</span>
                  <span className="text-slate-300 font-bold">/ 5.0</span>
                </div>
              </div>

              <div>
                <p className="text-sm font-bold text-slate-500 mb-1">목표주가 (평균)</p>
                <p className="text-3xl font-black text-slate-900 tracking-tight">
                  {consensus.targetPrice || 'N/A'}
                </p>
              </div>

              <div className="pt-4">
                <div className="flex justify-between text-[10px] font-black mb-2">
                  <span className="text-slate-400">CONSENSUS SCORE</span>
                  <span className={info.text}>{info.label} ({consensus.consensusScore || 0})</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden flex">
                  <div 
                    className={`h-full transition-all duration-1000 ${info.color}`} 
                    style={{ width: `${((consensus.consensusScore || 0) / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Opinions Card */}
        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm h-full group hover:border-emerald-300 transition-all">
            <div className="flex items-center justify-between mb-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Quote size={14} className="text-emerald-500" /> 핵심 투자 포인트
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(consensus.keyOpinions || []).map((opinion, idx) => (
                <div key={idx} className="flex gap-4 p-5 bg-slate-50 rounded-3xl border border-transparent hover:border-emerald-100 hover:bg-emerald-50/30 transition-all">
                  <div className="flex-shrink-0 w-8 h-8 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center">
                    <span className="text-xs font-black text-emerald-500">{idx + 1}</span>
                  </div>
                  <p className="text-sm text-slate-700 font-medium leading-relaxed">
                    {opinion}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50/50 border border-blue-100 rounded-2xl flex items-start gap-3">
              <TrendingUp size={18} className="text-blue-600 mt-0.5" />
              <p className="text-xs text-blue-700 font-bold leading-relaxed">
                본 컨센서스는 AI가 최근 3개월간 발행된 주요 증권사 리포트의 투자 의견을 종합 분석한 수치입니다.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Analyst Reports Section */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h4 className="text-xl font-black text-slate-800 flex items-center gap-3">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-xl"><FileText size={20} /></div>
            최근 증권사 리포트 요약
          </h4>
        </div>

        <div className="space-y-4">
          {(consensus.recentReports || []).length > 0 ? (
            consensus.recentReports.map((report, idx) => (
              <div key={idx} className="group bg-slate-50 rounded-3xl p-6 border border-transparent hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-full text-[10px] font-black text-slate-600 shadow-sm">
                      <Building2 size={12} className="text-blue-500" /> {report.institution}
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-full text-[10px] font-black text-slate-600 shadow-sm">
                      <User size={12} className="text-emerald-500" /> {report.analyst}
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-full text-[10px] font-black text-slate-400">
                      <Calendar size={12} /> {report.date}
                    </div>
                  </div>
                  <div className="text-sm font-black text-slate-900 bg-blue-50 px-4 py-1.5 rounded-2xl border border-blue-100">
                    목표가: <span className="text-blue-600">{report.targetPrice}</span>
                  </div>
                </div>
                
                <h5 className="text-lg font-black text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {report.title}
                </h5>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">
                  {report.summary}
                </p>
              </div>
            ))
          ) : (
            <div className="py-20 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
              <p className="text-slate-400 font-bold">최근 분석 리포트 정보를 불러오는 중이거나 데이터가 없습니다.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConsensusSection;
