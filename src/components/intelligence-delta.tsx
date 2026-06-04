'use client';

import React from 'react';
import { RealEstateProject } from '@/lib/db';
import { TrendingUp, AlertTriangle } from 'lucide-react';

interface IntelligenceDeltaProps {
  projects: RealEstateProject[];
}

export function IntelligenceDelta({ projects }: IntelligenceDeltaProps) {
  const analyzedProjects = React.useMemo(() => {
    return projects.map(p => {
      const normalizedCss = p.css;
      const normalizedMomentum = p.priceMomentum;
      const delta = parseFloat((normalizedCss - normalizedMomentum).toFixed(2));
      
      let recommendation: 'BUY' | 'RISK' | 'NEUTRAL' = 'NEUTRAL';
      if (delta >= 1.5) recommendation = 'BUY';
      else if (delta <= -1.5) recommendation = 'RISK';

      return {
        ...p,
        delta,
        recommendation
      };
    });
  }, [projects]);

  const buySignals = React.useMemo(() => {
    return analyzedProjects
      .filter(p => p.recommendation === 'BUY')
      .sort((a, b) => b.delta - a.delta)
      .slice(0, 5);
  }, [analyzedProjects]);

  const riskSignals = React.useMemo(() => {
    return analyzedProjects
      .filter(p => p.recommendation === 'RISK')
      .sort((a, b) => a.delta - b.delta)
      .slice(0, 5);
  }, [analyzedProjects]);

  return (
    <div className="bg-white border border-[#e6e5e0] rounded-2xl p-8 shadow-sm space-y-6">
      <div>
        <h2 className="text-xl font-serif font-bold text-stone-850 tracking-tight">Triangulating the Intelligence Delta Panel</h2>
        <p className="text-xs text-stone-500 mt-0.5 font-sans">
          Mathematical gap index mapping: <span className="font-mono text-stone-700">Δ Intel = Physical CSS Progress - Digital Listing Price Momentum</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Undervalued BUY signals */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-emerald-805 bg-emerald-50 px-3.5 py-2.5 rounded-lg border border-emerald-200">
            <TrendingUp className="h-4.5 w-4.5" />
            <span className="text-xs font-bold uppercase tracking-wider font-sans">Top Undervalued Assets (Buy Indicators)</span>
          </div>

          <div className="space-y-3.5">
            {buySignals.length === 0 ? (
              <p className="text-xs text-stone-400 text-center py-4">No significant undervaluation delta tracked.</p>
            ) : (
              buySignals.map(p => (
                <div key={p.id} className="bg-[#fcfcfa] border border-[#e6e5e0] p-4 rounded-xl flex items-center justify-between hover:border-emerald-300 transition-all shadow-sm">
                  <div>
                    <h4 className="text-sm font-serif font-bold text-stone-850">{p.name}</h4>
                    <p className="text-[10px] text-stone-450 font-sans mt-0.5">{p.developer} | {p.microMarket}</p>
                    <div className="flex items-center space-x-3 mt-2 text-[10px] font-mono">
                      <span className="text-stone-700 font-sans font-semibold">CSS: {p.css}/10</span>
                      <span className="text-stone-300">•</span>
                      <span className="text-stone-500">Momentum: {p.priceMomentum}/10</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-250 px-2.5 py-0.5 rounded font-mono">
                      +{p.delta} Δ
                    </span>
                    <p className="text-[10px] font-bold text-emerald-700 mt-1 font-mono">₹{p.bsp.toLocaleString()}/sq.ft</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Overvalued RISK ratings */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-amber-705 bg-amber-50 px-3.5 py-2.5 rounded-lg border border-amber-200">
            <AlertTriangle className="h-4.5 w-4.5" />
            <span className="text-xs font-bold uppercase tracking-wider font-sans">Operational Delivery Risks</span>
          </div>

          <div className="space-y-3.5">
            {riskSignals.length === 0 ? (
              <p className="text-xs text-stone-400 text-center py-4">No critical operational delivery risks tracked.</p>
            ) : (
              riskSignals.map(p => (
                <div key={p.id} className="bg-[#fcfcfa] border border-[#e6e5e0] p-4 rounded-xl flex items-center justify-between hover:border-amber-300 transition-all shadow-sm">
                  <div>
                    <h4 className="text-sm font-serif font-bold text-stone-850">{p.name}</h4>
                    <p className="text-[10px] text-stone-450 font-sans mt-0.5">{p.developer} | {p.microMarket}</p>
                    <div className="flex items-center space-x-3 mt-2 text-[10px] font-mono">
                      <span className="text-stone-700 font-sans font-semibold">CSS: {p.css}/10</span>
                      <span className="text-stone-300">•</span>
                      <span className="text-stone-500">Momentum: {p.priceMomentum}/10</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-250 px-2.5 py-0.5 rounded font-mono">
                      {p.delta} Δ
                    </span>
                    <p className="text-[10px] font-bold text-amber-705 mt-1 font-mono">₹{p.bsp.toLocaleString()}/sq.ft</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
