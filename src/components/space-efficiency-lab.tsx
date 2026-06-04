'use client';

import React, { useState, useEffect } from 'react';
import { RealEstateProject } from '@/lib/db';
import { LayoutGrid, Sliders, Info } from 'lucide-react';

interface SpaceEfficiencyLabProps {
  projects: RealEstateProject[];
}

export function SpaceEfficiencyLab({ projects }: SpaceEfficiencyLabProps) {
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id || '');
  
  // Interactive Simulator Variables (Stateful overrides)
  const [carpetArea, setCarpetArea] = useState<number>(938);
  const [loadingFactor, setLoadingFactor] = useState<number>(25.0);
  const [basePrice, setBasePrice] = useState<number>(8000);

  // Sync state when project changes
  const selectedProject = projects.find(p => p.id === selectedId);

  useEffect(() => {
    if (selectedProject) {
      setCarpetArea(selectedProject.carpetAreaSqFt);
      const derivedLoading = ((selectedProject.superBuiltupAreaSqFt - selectedProject.carpetAreaSqFt) / selectedProject.carpetAreaSqFt) * 100;
      setLoadingFactor(parseFloat(derivedLoading.toFixed(1)));
      setBasePrice(selectedProject.bsp);
    }
  }, [selectedId, selectedProject]);

  // Derived Calculations
  const loadingRatio = loadingFactor / 100;
  const superBuiltUp = Math.round(carpetArea * (1 + loadingRatio));
  const builtUp = Math.round(carpetArea * 1.12);
  
  const totalCost = superBuiltUp * basePrice;
  const truePrice = Math.round(totalCost / carpetArea);
  const premiumPerSqFt = truePrice - basePrice;

  // Determine spacing efficiency profiles
  let profileStyle = "text-[#10b981]";
  let profileText = "efficient profile";
  if (loadingFactor > 38) {
    profileStyle = "text-rose-600";
    profileText = "highly inefficient profile";
  } else if (loadingFactor > 34) {
    profileStyle = "text-amber-600";
    profileText = "moderate profile";
  }

  // Visual Sizing Calculations for nested blueprint boxes
  const baseScale = 280;
  const maxSbu = Math.max(1800, superBuiltUp);
  const sbuSize = baseScale;
  const builtUpSize = Math.max(120, (builtUp / maxSbu) * baseScale);
  const carpetSize = Math.max(80, (carpetArea / maxSbu) * baseScale);

  return (
    <div className="bg-white border border-[#e6e5e0] rounded-2xl p-8 shadow-sm space-y-6">
      {/* Module Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-stone-100 pb-4 gap-4">
        <div className="flex items-center space-x-3">
          <div className="bg-stone-50 p-2 rounded border border-stone-200 shadow-sm">
            <LayoutGrid className="h-5 w-5 text-stone-700" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-bold text-stone-850 tracking-tight">Space Efficiency Lab</h2>
            <p className="text-xs text-stone-500 font-sans">ValueMap Space & Layout Spacing Ratios</p>
          </div>
        </div>
        <div>
          <label className="text-[10px] text-stone-400 block uppercase font-bold mb-1">Target Project</label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="px-4 py-2 bg-white border border-stone-200 rounded-lg text-xs text-stone-700 font-medium focus:outline-none focus:border-stone-450 cursor-pointer shadow-sm"
          >
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name} ({p.developer})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Sliders Controller (Left side) */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2 text-stone-600 text-xs font-semibold">
            <Sliders className="h-4 w-4 text-stone-700" />
            <span>Simulator Variables</span>
          </div>

          {/* Carpet Area Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-stone-700 font-medium">Carpet Area (Inner Living Space)</span>
              <span className="font-bold text-[#10b981] font-mono">{carpetArea} sq.ft</span>
            </div>
            <input
              type="range"
              min={600}
              max={3000}
              step={10}
              value={carpetArea}
              onChange={(e) => setCarpetArea(Number(e.target.value))}
              className="w-full accent-emerald-650 cursor-ew-resize bg-stone-200 h-1 rounded-lg appearance-none"
            />
            <p className="text-[10px] text-stone-400">The actual floor space you populate with furniture and occupancy.</p>
          </div>

          {/* Loading Factor Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-stone-700 font-medium">Loading Factor (Shared Commons)</span>
              <span className="font-bold text-cyan-700 font-mono">{loadingFactor.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min={15.0}
              max={50.0}
              step={0.5}
              value={loadingFactor}
              onChange={(e) => setLoadingFactor(Number(e.target.value))}
              className="w-full accent-cyan-600 cursor-ew-resize bg-stone-200 h-1 rounded-lg appearance-none"
            />
            <p className="text-[10px] text-stone-400">Markup added for shared hallways, elevators, reception lobbies, and clubs.</p>
          </div>

          {/* Base Quoted Price Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-stone-700 font-medium">Base Quoted Price (per SBU sq.ft)</span>
              <span className="font-bold text-stone-850 font-mono">₹{basePrice.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min={4000}
              max={15000}
              step={100}
              value={basePrice}
              onChange={(e) => setBasePrice(Number(e.target.value))}
              className="w-full accent-stone-600 cursor-ew-resize bg-stone-200 h-1 rounded-lg appearance-none"
            />
          </div>

          {/* Derived Calculation Cards */}
          <div className="bg-[#fcfcfa] p-5 rounded-xl border border-[#e6e5e0] space-y-4">
            <span className="text-[10px] text-stone-400 uppercase font-bold tracking-wider block border-b border-stone-100 pb-2">Derived Calculations</span>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-3 rounded-lg border border-stone-200 shadow-sm">
                <span className="text-[9px] text-stone-400 uppercase font-bold">Super Built-Up (SBU)</span>
                <div className="text-base font-extrabold text-stone-800 mt-0.5 font-mono">{superBuiltUp} sq.ft</div>
              </div>
              <div className="bg-white p-3 rounded-lg border border-stone-200 shadow-sm">
                <span className="text-[9px] text-stone-400 uppercase font-bold">Structural Built-Up</span>
                <div className="text-base font-extrabold text-stone-800 mt-0.5 font-mono">{builtUp} sq.ft</div>
              </div>
            </div>

            {/* True Price Indicator Box */}
            <div className="bg-stone-50 border border-stone-200 p-4 rounded-xl flex items-center justify-between shadow-sm">
              <div>
                <h4 className="text-xs font-bold text-stone-750 font-serif italic">True Price on Net Carpet Area:</h4>
                <p className="text-[10px] text-stone-450 mt-0.5 font-sans">Price calculated against actual usable carpet space.</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-black text-rose-700 font-mono">₹{truePrice.toLocaleString()} / sq.ft</div>
                <div className="text-[9px] text-stone-400 font-sans">Quoted SBU rate: ₹{basePrice}/sq.ft</div>
              </div>
            </div>
          </div>

        </div>

        {/* Spatial Blueprint Container (Right side) */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="bg-slate-50 border border-stone-200 rounded-xl p-6 flex flex-col items-center justify-center min-h-[350px] relative shadow-inner">
            <span className="absolute top-3 left-3 text-[10px] text-stone-400 font-mono uppercase font-bold">Interactive Spatial Blueprint Diagram</span>
            <span className="absolute top-3 right-3 text-[9px] text-stone-400 font-mono">1:1 Mathematical Model Ratio</span>

            {/* Nested Ratios Blueprint Box Visual */}
            <div 
              style={{ width: `${sbuSize}px`, height: `${sbuSize * 0.7}px` }}
              className="border-2 border-dashed border-cyan-500 bg-white rounded-lg flex items-center justify-center relative transition-all duration-300 shadow-sm"
            >
              <span className="absolute bottom-1 right-2 text-[9px] text-cyan-705 font-mono">Super Built-Up Area</span>
              
              {/* Built-Up Area Box */}
              <div 
                style={{ width: `${builtUpSize}px`, height: `${builtUpSize * 0.7}px` }}
                className="border border-amber-500 bg-[#fbfbf9] rounded-md flex items-center justify-center relative transition-all duration-300"
              >
                <span className="absolute bottom-1 right-2 text-[8px] text-amber-600 font-mono">Built-Up Area</span>

                {/* Usable Carpet Box */}
                <div 
                  style={{ width: `${carpetSize}px`, height: `${carpetSize * 0.7}px` }}
                  className="border-2 border-emerald-500 bg-emerald-50/60 rounded flex flex-col items-center justify-center text-center p-1 transition-all duration-300 shadow-sm"
                >
                  <span className="text-[8px] font-bold text-emerald-700 uppercase tracking-tight block">Net Carpet Area</span>
                  <span className="text-xs font-black text-emerald-805 font-mono block mt-0.5">{carpetArea} sq.ft</span>
                </div>
              </div>
            </div>

            {/* Visual Legend */}
            <div className="flex flex-wrap justify-center gap-4 mt-6 text-[10px] font-mono">
              <span className="flex items-center space-x-1.5">
                <span className="w-3 h-1.5 border border-emerald-500 bg-emerald-50 rounded" />
                <span className="text-stone-500 font-sans">Carpet Area</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-3 h-1.5 border border-amber-500 bg-[#fbfbf9] rounded" />
                <span className="text-stone-500 font-sans">Built-Up Area</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-3 h-1.5 border-2 border-dashed border-cyan-500 bg-white rounded" />
                <span className="text-stone-500 font-sans">Super Built-Up Area</span>
              </span>
            </div>
          </div>

          {/* Efficiency dynamic takeaway paragraph */}
          <div className="bg-[#fcfcfa] border border-[#e6e5e0] p-5 rounded-xl flex items-start space-x-3.5 shadow-sm">
            <Info className="h-5 w-5 text-stone-600 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1.5 font-sans font-medium text-stone-650">
              <h4 className="font-serif font-bold text-stone-850 uppercase tracking-wider text-[10px]">Efficiency Takeaway</h4>
              <p className="leading-relaxed">
                By structuring space plans at <span className="font-bold text-stone-705 font-mono">{loadingFactor}% loading</span>, this unit offers an <span className={`font-bold ${profileStyle}`}>{profileText}</span>. A buyer spends <span className="font-bold text-stone-705 font-mono">₹{totalCost.toLocaleString()}</span> in total, paying an effective premium of <span className="font-bold text-rose-600 font-mono">+₹{premiumPerSqFt.toLocaleString()} per sq.ft</span> on actual inner floor space to support shared community amenities.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
