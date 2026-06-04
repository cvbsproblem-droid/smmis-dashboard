'use client';

import React from 'react';
import { RealEstateProject } from '@/lib/db';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { Info } from 'lucide-react';

interface CvpaChartProps {
  projects: RealEstateProject[];
}

export function CvpaChart({ projects }: CvpaChartProps) {
  const chartData = projects.map(p => ({
    name: p.name,
    developer: p.developer,
    css: p.css,
    bsp: p.bsp,
    superBuiltupAreaSqFt: p.superBuiltupAreaSqFt,
    loading: (p.superBuiltupAreaSqFt - p.carpetAreaSqFt) / p.carpetAreaSqFt,
    market: p.microMarket
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white border border-stone-250 p-4 rounded-xl shadow-lg space-y-1.5 text-xs text-stone-700 font-sans max-w-[280px]">
          <p className="font-serif font-bold text-stone-900 border-b border-stone-100 pb-1">{data.name}</p>
          <p><span className="text-stone-400">Developer:</span> {data.developer}</p>
          <p><span className="text-stone-400">Micro-market:</span> {data.market}</p>
          <div className="flex justify-between mt-1 pt-1 border-t border-stone-100 font-bold">
            <span className="text-emerald-705">BSP: ₹{data.bsp}/sq.ft</span>
            <span className="text-indigo-650">CSS: {data.css}/10</span>
          </div>
          <p className="text-[10px] text-stone-400 mt-1">
            Loading: {(data.loading * 105).toFixed(0)}% | Super: {data.superBuiltupAreaSqFt} sq.ft
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-serif font-bold text-stone-850 tracking-tight">Construction Velocity to Price Appreciation (CVPA)</h2>
          <p className="text-xs text-stone-500 mt-0.5">Correlation mapping of construction milestones (CSS) against active listing metrics</p>
        </div>
        <div className="flex items-center space-x-2 bg-stone-50 px-3 py-1.5 rounded-lg border border-stone-200 text-[10px] text-stone-600 font-medium shadow-sm">
          <Info className="h-3.5 w-3.5 text-stone-550 shrink-0" />
          <span>Optimal valuation curves tend upwards and to the right.</span>
        </div>
      </div>

      <div className="h-[380px] w-full bg-stone-50/50 rounded-xl border border-stone-200 p-4 shadow-inner">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart
            margin={{ top: 20, right: 20, bottom: 20, left: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.6} />
            <XAxis 
              type="number" 
              dataKey="css" 
              name="Construction Score" 
              unit="" 
              domain={[0, 10]}
              tickCount={11}
              stroke="#64748b"
              fontSize={11}
            />
            <YAxis 
              type="number" 
              dataKey="bsp" 
              name="Price" 
              unit="" 
              domain={['auto', 'auto']}
              stroke="#64748b"
              fontSize={11}
              tickFormatter={(value) => `₹${value}`}
            />
            <ZAxis type="number" dataKey="superBuiltupAreaSqFt" range={[60, 320]} name="Area" />
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: '#cbd5e1' }} />
            
            <ReferenceLine y={8000} stroke="#94a3b8" strokeDasharray="3 3" opacity={0.5} label={{ value: "Premium Segment Threshold", fill: '#64748b', fontSize: 10, position: 'top' }} />
            
            <Scatter 
              name="Lucknow Developments" 
              data={chartData} 
              shape={(props: any) => {
                const { cx, cy } = props;
                return (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={8}
                    className="fill-[#10b981] stroke-[#047857] hover:fill-[#2563eb] hover:stroke-[#1d4ed8] transition-colors duration-150 cursor-pointer"
                  />
                );
              }}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div className="bg-[#fcfcfa] p-4 rounded-xl border border-[#e6e5e0]">
          <div className="text-[10px] text-stone-400 uppercase tracking-wider font-bold">Pre-Excavation (CSS 0-3)</div>
          <div className="text-sm font-bold text-amber-700 mt-1 font-mono">₹5,800 - ₹6,900</div>
          <div className="text-[10px] text-stone-500 mt-0.5">Entry opportunities</div>
        </div>
        <div className="bg-[#fcfcfa] p-4 rounded-xl border border-[#e6e5e0]">
          <div className="text-[10px] text-stone-400 uppercase tracking-wider font-bold">Mid-Structure (CSS 4-6)</div>
          <div className="text-sm font-bold text-indigo-700 mt-1 font-mono">₹6,500 - ₹8,500</div>
          <div className="text-[10px] text-stone-500 mt-0.5">Appreciation inflection</div>
        </div>
        <div className="bg-[#fcfcfa] p-4 rounded-xl border border-[#e6e5e0]">
          <div className="text-[10px] text-stone-400 uppercase tracking-wider font-bold">Finishing / Possession (CSS 7-9)</div>
          <div className="text-sm font-bold text-emerald-700 mt-1 font-mono">₹7,200 - ₹12,100</div>
          <div className="text-[10px] text-stone-500 mt-0.5 font-sans">Yield realization stage</div>
        </div>
        <div className="bg-[#fcfcfa] p-4 rounded-xl border border-[#e6e5e0]">
          <div className="text-[10px] text-stone-400 uppercase tracking-wider font-bold">Completed / Ready (CSS 10)</div>
          <div className="text-sm font-bold text-stone-850 mt-1 font-mono">₹7,400 - ₹14,000</div>
          <div className="text-[10px] text-stone-500 mt-0.5 font-sans">Premium pricing peak</div>
        </div>
      </div>
    </div>
  );
}
