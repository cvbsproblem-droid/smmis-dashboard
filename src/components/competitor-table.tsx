'use client';

import React, { useState, useMemo } from 'react';
import { RealEstateProject } from '@/lib/db';
import { Search, ArrowUpDown, Trash2 } from 'lucide-react';

interface CompetitorTableProps {
  projects: RealEstateProject[];
}

export function CompetitorTable({ projects }: CompetitorTableProps) {
  const [search, setSearch] = useState('');
  const [selectedMarket, setSelectedMarket] = useState<string>('All');
  const [selectedDeveloper, setSelectedDeveloper] = useState<string>('All');
  const [selectedConfig, setSelectedConfig] = useState<string>('All');
  
  const [sortBy, setSortBy] = useState<keyof RealEstateProject>('bsp');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const markets = useMemo(() => ['All', ...Array.from(new Set(projects.map(p => p.microMarket)))], [projects]);
  const developers = useMemo(() => ['All', ...Array.from(new Set(projects.map(p => p.developer)))], [projects]);
  const configs = useMemo(() => ['All', ...Array.from(new Set(projects.map(p => p.configuration)))], [projects]);

  const handleSort = (field: keyof RealEstateProject) => {
    if (sortBy === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const filteredAndSortedProjects = useMemo(() => {
    return projects
      .filter(project => {
        const matchesSearch = project.name.toLowerCase().includes(search.toLowerCase()) ||
          project.developer.toLowerCase().includes(search.toLowerCase());
        const matchesMarket = selectedMarket === 'All' || project.microMarket === selectedMarket;
        const matchesDeveloper = selectedDeveloper === 'All' || project.developer === selectedDeveloper;
        const matchesConfig = selectedConfig === 'All' || project.configuration === selectedConfig;
        return matchesSearch && matchesMarket && matchesDeveloper && matchesConfig;
      })
      .sort((a, b) => {
        const aVal = a[sortBy];
        const bVal = b[sortBy];

        if (typeof aVal === 'string' && typeof bVal === 'string') {
          return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
        }
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
        }
        return 0;
      });
  }, [projects, search, selectedMarket, selectedDeveloper, selectedConfig, sortBy, sortOrder]);

  return (
    <div className="bg-white border border-[#e6e5e0] rounded-2xl p-8 shadow-sm space-y-6">
      {/* Header and Counters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-4">
        <div>
          <h2 className="text-xl font-serif font-bold text-stone-850 tracking-tight">Competitor Audit Directory</h2>
          <p className="text-xs text-stone-500 mt-0.5 font-sans">Real-time space efficiency audit of Lucknow market rivals</p>
        </div>
        <div className="bg-stone-50 text-stone-700 border border-stone-200 px-3.5 py-1.5 rounded-lg text-xs font-bold shadow-sm">
          Active: <span className="font-mono text-stone-850">{filteredAndSortedProjects.length}</span> / {projects.length}
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-stone-50 p-4 rounded-xl border border-stone-200">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
          <input
            type="text"
            placeholder="Search project or developer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-stone-200 rounded-lg text-xs text-stone-700 placeholder-stone-400 focus:outline-none focus:border-stone-450 focus:ring-1 focus:ring-stone-300 shadow-sm"
          />
        </div>

        <div>
          <select
            value={selectedMarket}
            onChange={(e) => setSelectedMarket(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-stone-200 rounded-lg text-xs text-stone-700 focus:outline-none focus:border-stone-400 shadow-sm font-medium"
          >
            <option value="All">All Micro-Markets</option>
            {markets.filter(m => m !== 'All').map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={selectedDeveloper}
            onChange={(e) => setSelectedDeveloper(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-stone-200 rounded-lg text-xs text-stone-700 focus:outline-none focus:border-stone-400 shadow-sm font-medium"
          >
            <option value="All">All Developers</option>
            {developers.filter(d => d !== 'All').map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={selectedConfig}
            onChange={(e) => setSelectedConfig(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-stone-200 rounded-lg text-xs text-stone-700 focus:outline-none focus:border-stone-400 shadow-sm font-medium"
          >
            <option value="All">All Configurations</option>
            {configs.filter(c => c !== 'All').map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Relational Table Grid - ValueMap Layout style */}
      <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white shadow-sm">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-stone-50 border-b border-stone-200 text-stone-550 font-bold font-sans tracking-wider">
              <th className="p-4 select-none cursor-pointer hover:text-stone-850" onClick={() => handleSort('name')}>
                <div className="flex items-center space-x-1.5">
                  <span>Project & Developer</span>
                  <ArrowUpDown className="h-3.5 w-3.5 text-stone-400" />
                </div>
              </th>
              <th className="p-4 font-sans">Type</th>
              <th className="p-4 select-none cursor-pointer hover:text-slate-800 text-right" onClick={() => handleSort('carpetAreaSqFt')}>
                <div className="flex items-center justify-end space-x-1.5">
                  <span>Carpet vs SBU (sq.ft)</span>
                  <ArrowUpDown className="h-3.5 w-3.5 text-stone-400" />
                </div>
              </th>
              <th className="p-4 select-none cursor-pointer hover:text-slate-800 text-right" onClick={() => handleSort('loadingFactor')}>
                <div className="flex items-center justify-end space-x-1.5">
                  <span>Loading</span>
                  <ArrowUpDown className="h-3.5 w-3.5 text-stone-400" />
                </div>
              </th>
              <th className="p-4 select-none cursor-pointer hover:text-slate-800 text-right" onClick={() => handleSort('bsp')}>
                <div className="flex items-center justify-end space-x-1.5">
                  <span>Quoted BSP</span>
                  <ArrowUpDown className="h-3.5 w-3.5 text-stone-400" />
                </div>
              </th>
              <th className="p-4 text-right">True Rate (Net Carpet)</th>
              <th className="p-4">Stage Status</th>
              <th className="p-4 text-right">Total Cost</th>
              <th className="p-4 text-center font-sans">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-stone-650 font-medium">
            {filteredAndSortedProjects.length === 0 ? (
              <tr>
                <td colSpan={9} className="p-10 text-center text-stone-400 bg-stone-50/10">
                  No property matches found. Reset your search options.
                </td>
              </tr>
            ) : (
              filteredAndSortedProjects.map(project => {
                const loadingFactorVal = (project.superBuiltupAreaSqFt - project.carpetAreaSqFt) / project.carpetAreaSqFt;
                const derivedSbu = Math.round(project.carpetAreaSqFt * (1 + loadingFactorVal));
                const totalCostVal = derivedSbu * project.bsp;
                const trueRateVal = Math.round(totalCostVal / project.carpetAreaSqFt);
                
                let stageText = "Bare Shell";
                let stageBadgeStyle = "bg-amber-50 text-amber-800 border-amber-200";
                if (project.css >= 8) {
                  stageText = "Fully Finished";
                  stageBadgeStyle = "bg-stone-50 text-stone-800 border-stone-200";
                } else if (project.css >= 5) {
                  stageText = "Semi-Furnished";
                  stageBadgeStyle = "bg-indigo-50/50 text-indigo-800 border-indigo-200";
                }

                const loadingPercent = loadingFactorVal * 100;
                const isEfficient = loadingPercent <= 35;

                return (
                  <tr key={project.id} className="hover:bg-stone-50/30 transition-colors">
                    <td className="p-4">
                      <div className="font-serif font-bold text-stone-850 text-sm">{project.name}</div>
                      <div className="text-[10px] text-stone-450 font-sans mt-0.5">{project.developer}</div>
                    </td>
                    <td className="p-4 font-sans text-stone-550">
                      <div>Multi-family</div>
                      <div className="text-[10px] text-stone-400">{project.configuration}</div>
                    </td>
                    <td className="p-4 text-right font-mono">
                      <div className="font-bold text-stone-800">
                        {project.carpetAreaSqFt} <span className="text-[9px] text-stone-400 font-normal font-sans">vs</span> {project.superBuiltupAreaSqFt}
                      </div>
                      <div className="text-[9px] text-stone-450 font-mono">Sq.Ft</div>
                    </td>
                    <td className="p-4 text-right">
                      <span className={`inline-block font-mono font-bold px-2.5 py-0.5 rounded text-[10px] ${
                        isEfficient 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}>
                        {loadingPercent.toFixed(0)}%
                      </span>
                    </td>
                    <td className="p-4 text-right font-bold text-stone-800 font-mono">
                      ₹{project.bsp.toLocaleString()}
                    </td>
                    <td className="p-4 text-right font-black text-rose-600 font-mono">
                      ₹{trueRateVal.toLocaleString()}
                    </td>
                    <td className="p-4">
                      <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded border font-sans ${stageBadgeStyle}`}>
                        {stageText}
                      </span>
                    </td>
                    <td className="p-4 text-right font-black text-stone-900 font-mono">
                      ₹{totalCostVal.toLocaleString()}
                    </td>
                    <td className="p-4 text-center">
                      <button className="text-stone-400 hover:text-rose-650 transition-colors p-1 cursor-pointer">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
