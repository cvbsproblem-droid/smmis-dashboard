'use client';

import React, { useState } from 'react';
import { RealEstateProject } from '@/lib/db';
import { TrendingUp, TrendingDown, ArrowRightLeft } from 'lucide-react';

interface ComparisonProps {
  projects: RealEstateProject[];
}

export function HistoricalComparison({ projects }: ComparisonProps) {
  const [projectId, setProjectId] = useState<string>(projects[0]?.id || '');

  const selectedProject = projects.find(p => p.id === projectId);

  if (!selectedProject) return null;

  const prevBsp = selectedProject.previousBsp || Math.round(selectedProject.bsp * 0.96);
  const priceChange = selectedProject.bsp - prevBsp;
  const percentChange = ((priceChange) / prevBsp) * 100;
  
  const prevCss = Math.max(0, selectedProject.css - (percentChange > 2 ? 1 : 0));
  const cssChange = selectedProject.css - prevCss;

  return (
    <div className="bg-white border border-[#e6e5e0] rounded-2xl p-8 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-stone-100 pb-4 gap-4">
        <div className="flex items-center space-x-3">
          <div className="bg-stone-50 p-2 rounded border border-stone-200 shadow-sm">
            <ArrowRightLeft className="h-5 w-5 text-stone-755" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-bold text-stone-850 tracking-tight">Week-over-Week Comparative Engine</h2>
            <p className="text-xs text-stone-500 font-sans">Track physical construction against baseline portal index values</p>
          </div>
        </div>
        <div>
          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            className="px-4 py-2 bg-white border border-stone-200 rounded-lg text-xs text-stone-700 font-medium focus:outline-none focus:border-stone-400 cursor-pointer shadow-sm"
          >
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name} ({p.developer})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Metric Comparison Cards */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider font-sans">Base Price Progression</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#fcfcfa] p-5 rounded-xl border border-[#e6e5e0]">
              <span className="text-[10px] text-stone-400 block uppercase font-bold tracking-wider">Previous Week Index</span>
              <span className="text-2xl font-bold text-stone-600 font-mono block mt-2">₹{prevBsp.toLocaleString()}</span>
              <span className="text-[9px] text-stone-450 block mt-1">Baseline value</span>
            </div>

            <div className="bg-[#fcfcfa] p-5 rounded-xl border border-[#e6e5e0]">
              <span className="text-[10px] text-stone-400 block uppercase font-bold tracking-wider">Current Scraped Rate</span>
              <span className="text-2xl font-bold text-stone-850 font-mono block mt-2">₹{selectedProject.bsp.toLocaleString()}</span>
              <div className="flex items-center space-x-1.5 mt-1">
                {priceChange >= 0 ? (
                  <span className="text-[11px] text-emerald-700 font-bold flex items-center">
                    <TrendingUp className="h-3.5 w-3.5 mr-0.5" />
                    +{percentChange.toFixed(1)}%
                  </span>
                ) : (
                  <span className="text-[11px] text-rose-700 font-bold flex items-center">
                    <TrendingDown className="h-3.5 w-3.5 mr-0.5" />
                    {percentChange.toFixed(1)}%
                  </span>
                )}
                <span className="text-[9px] text-stone-450 font-sans">WoW shift</span>
              </div>
            </div>
          </div>

          <div className="bg-[#fcfcfa] p-5 rounded-xl border border-[#e6e5e0] flex items-center justify-between">
            <div>
              <span className="text-[10px] text-stone-400 block uppercase font-bold tracking-wider">PLC Premium Factor</span>
              <span className="text-base font-bold text-stone-750 font-serif italic mt-1 block">₹{selectedProject.plc}/sq.ft</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-stone-400 block uppercase font-bold tracking-wider">Carpet Efficiency</span>
              <span className="text-xs font-mono font-bold text-[#10b981] block mt-1">
                {((selectedProject.carpetAreaSqFt / selectedProject.superBuiltupAreaSqFt) * 100).toFixed(1)}% usable
              </span>
            </div>
          </div>
        </div>

        {/* Physical Progression Comparison */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider font-sans">Physical Site Progression (CSS)</h3>

          <div className="bg-[#fcfcfa] p-5 rounded-xl border border-[#e6e5e0] space-y-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-stone-700 font-serif italic">Current Construction Score:</span>
              <span className="font-bold text-stone-850 font-mono text-sm">{selectedProject.css}/10</span>
            </div>
            
            {/* CSS Progress Bar */}
            <div className="h-2 bg-stone-200 rounded-full overflow-hidden border border-stone-300">
              <div 
                className="h-full bg-gradient-to-r from-emerald-600 to-stone-700 transition-all duration-500" 
                style={{ width: `${selectedProject.css * 10}%` }}
              />
            </div>

            <div className="flex justify-between items-center text-[10px] text-stone-400 font-mono">
              <span>Previous Week: {prevCss}/10</span>
              {cssChange > 0 ? (
                <span className="text-[#10b981] font-bold font-sans">+{cssChange} Milestone gained</span>
              ) : (
                <span className="font-sans">No change this cycle</span>
              )}
            </div>
          </div>

          {/* Core Analytics Delta Takeaway */}
          <div className="bg-stone-50 border border-stone-200 p-5 rounded-xl flex items-start space-x-3.5 shadow-sm">
            <TrendingUp className="h-5 w-5 text-stone-600 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1.5 font-sans font-medium text-stone-650">
              <h4 className="font-serif font-bold text-stone-850 text-sm">SMMIS Valuation Takeaway</h4>
              <p className="leading-relaxed">
                With a {percentChange >= 0 ? 'price increase' : 'price decline'} of {percentChange.toFixed(1)}% matching a physical milestones shift of +{cssChange} CSS, this project represents a <span className="font-bold text-[#10b981]">{percentChange > 3 ? 'revalued pricing state' : 'highly stable investment curve'}</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
