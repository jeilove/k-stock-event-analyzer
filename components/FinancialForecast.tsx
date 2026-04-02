
import React from 'react';
import { FinancialYearData } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Line, ComposedChart, ReferenceArea, Cell
} from 'recharts';

interface Props {
  data: FinancialYearData[];
}

const FinancialForecast: React.FC<Props> = ({ data }) => {
  const sortedData = [...(data || [])].sort((a, b) => a.year.localeCompare(b.year));
  const forecastStartIndex = sortedData.findIndex(d => d.isForecast);
  const forecastStartYear = forecastStartIndex !== -1 ? sortedData[forecastStartIndex].year : null;

  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h4 className="text-xl font-black text-slate-800 flex items-center gap-2">
            <div className="w-2 h-6 bg-blue-600 rounded-full" />
            매출 및 영업이익 중장기 전망 (2022-2027)
          </h4>
          <p className="text-xs text-slate-400 mt-1 font-medium">과거 실적 및 2027년까지의 증권사 컨센서스 전망치 포함</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 bg-blue-500 rounded-sm" />
            <span className="text-[10px] font-bold text-slate-500">매출액 (좌측)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 bg-rose-500" />
            <span className="text-[10px] font-bold text-slate-500">영업이익 (우측)</span>
          </div>
        </div>
      </div>
      
      <div className="h-96 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={sortedData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={1}/>
                <stop offset="100%" stopColor="#2563eb" stopOpacity={0.8}/>
              </linearGradient>
              <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94a3b8" stopOpacity={0.1}/>
                <stop offset="100%" stopColor="#94a3b8" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="year" 
              tick={{fontSize: 12, fontWeight: 800, fill: '#64748b'}} 
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <YAxis 
              yAxisId="left" 
              tick={{fontSize: 10, fontWeight: 600, fill: '#94a3b8'}} 
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => v >= 10000 ? `${(v/10000).toFixed(1)}조` : (v?.toLocaleString() || '0')}
              label={{ value: '매출액 (억원)', angle: -90, position: 'insideLeft', offset: -20, fontSize: 10, fill: '#94a3b8', fontWeight: 700 }}
            />
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              tick={{fontSize: 10, fontWeight: 600, fill: '#94a3b8'}} 
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(1)}천억` : (v?.toLocaleString() || '0')}
              label={{ value: '영업이익 (억원)', angle: 90, position: 'insideRight', offset: -20, fontSize: 10, fill: '#f43f5e', fontWeight: 700 }}
            />
            <Tooltip 
              cursor={{fill: '#f8fafc'}}
              contentStyle={{ 
                borderRadius: '24px', 
                border: 'none', 
                boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
                padding: '16px'
              }}
              formatter={(value: any, name: string) => [
                <span className="font-black text-slate-800">{(value || 0).toLocaleString()} 억원</span>,
                <span className="text-slate-400 font-bold">{name === 'revenue' ? '매출액' : '영업이익'}</span>
              ]}
            />
            
            {forecastStartYear && (
              <ReferenceArea 
                yAxisId="left"
                x1={forecastStartYear} 
                fill="url(#forecastGradient)" 
                strokeOpacity={0.3}
              />
            )}

            <Bar 
              yAxisId="left" 
              dataKey="revenue" 
              name="매출액" 
              barSize={50}
              radius={[10, 10, 0, 0]}
            >
              {sortedData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.isForecast ? '#94a3b8' : 'url(#barGradient)'} 
                  fillOpacity={entry.isForecast ? 0.3 : 1}
                />
              ))}
            </Bar>
            
            <Line 
              yAxisId="right" 
              type="monotone" 
              dataKey="profit" 
              name="영업이익"
              stroke="#f43f5e" 
              strokeWidth={4} 
              dot={{ r: 6, fill: "#f43f5e", strokeWidth: 3, stroke: "#fff" }}
              activeDot={{ r: 8, strokeWidth: 0 }}
              connectNulls
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {sortedData.map((item, idx) => (
          <div key={idx} className={`p-5 rounded-[2rem] border transition-all hover:shadow-md ${item.isForecast ? 'bg-slate-50 border-slate-200 border-dashed' : 'bg-white border-slate-100 shadow-sm'}`}>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-black text-slate-800">{item.year}</span>
              {item.isForecast && (
                <span className="text-[9px] font-black bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">예상</span>
              )}
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-bold text-slate-400">매출액</span>
                <span className="text-sm font-black text-slate-700">
                  {item.revenue >= 10000 ? `${(item.revenue/10000).toFixed(2)}조` : `${(item.revenue || 0).toLocaleString()}억`}
                </span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-bold text-slate-400">영업이익</span>
                <span className="text-sm font-black text-rose-600">
                  {item.profit >= 1000 ? `${(item.profit/1000).toFixed(1)}천억` : `${(item.profit || 0).toLocaleString()}억`}
                </span>
              </div>
              <div className="pt-2 mt-2 border-t border-slate-100 flex justify-between items-center">
                <span className="text-[9px] font-bold text-slate-300">영업이익률</span>
                <span className="text-[10px] font-black text-blue-600">
                  {item.revenue > 0 ? ((item.profit / item.revenue) * 100).toFixed(1) : '0.0'}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FinancialForecast;
