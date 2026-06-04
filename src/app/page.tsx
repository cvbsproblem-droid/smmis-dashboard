'use client';

import React, { useState, useEffect } from 'react';
import { RealEstateProject, AnomalyLog } from '@/lib/db';
import { CompetitorTable } from '@/components/competitor-table';
import { CvpaChart } from '@/components/cvpa-chart';
import { IntelligenceDelta } from '@/components/intelligence-delta';
import { AnomalyLogs } from '@/components/anomaly-logs';
import { Glossary } from '@/components/glossary';
import { HistoricalComparison } from '@/components/historical-comparison';
import { SpaceEfficiencyLab } from '@/components/space-efficiency-lab';
import { AIObjectionHandler } from '@/components/ai-objection-handler';
import { 
  Building2, 
  TrendingUp, 
  Terminal as TerminalIcon, 
  RefreshCw, 
  AlertTriangle,
  MapPin,
  Cpu,
  LayoutGrid,
  Search,
  BookOpen,
  Sparkles
} from 'lucide-react';

export default function Home() {
  const [projects, setProjects] = useState<RealEstateProject[]>([]);
  const [anomalies, setAnomalies] = useState<AnomalyLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [scraping, setScraping] = useState(false);
  const [systemLogs, setSystemLogs] = useState<string[]>([]);
  
  // Left Sidebar Tabs
  const [activeTab, setActiveTab] = useState<'overview' | 'competitors' | 'spacelab' | 'objection' | 'glossary'>('overview');

  // Dashboard Metrics
  const [stats, setStats] = useState({
    totalProjects: 47,
    averageBsp: 7650,
    scraperAccuracy: 98.2,
    activeAnomaliesCount: 0
  });

  const fetchMetrics = async () => {
    try {
      const res = await fetch('/api/market-data');
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects);
        setAnomalies(data.anomalies);
        
        const avg = data.summary?.averageBsp || 7650;
        setStats({
          totalProjects: data.projects.length,
          averageBsp: avg,
          scraperAccuracy: parseFloat((100 - (data.anomalies.length / (data.projects.length || 1)) * 100).toFixed(1)),
          activeAnomaliesCount: data.anomalies.length
        });
      }
    } catch (err) {
      console.error("Failed fetching live market metric datasets", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
    setSystemLogs([`[SYSTEM INITIATED] Connecting to Anti-Gravity Scraping engine...`, `[SYSTEM RUNNING] Standing by for manual scrapes.`]);
  }, []);

  const handleRunScrape = async () => {
    setScraping(true);
    setSystemLogs(prev => [`[SCRAPE TRIGGERED] Fetching portals (99acres, MagicBricks)...`, ...prev]);
    try {
      const res = await fetch('/api/scrape', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setSystemLogs(prev => [
          `[SCRAPE COMPLETE] Parsed ${data.scrapedCount} records. Applied ${data.updatesApplied} updates, quarantined ${data.anomaliesDetected} anomalies.`,
          ...prev
        ]);
        await fetchMetrics();
      }
    } catch (err) {
      setSystemLogs(prev => [`[SCRAPE ERROR] Connection timeout during Edge socket parse`, ...prev]);
    } finally {
      setScraping(false);
    }
  };

  const handleClearAnomalies = async () => {
    try {
      await fetch('/api/market-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'clear-anomalies' })
      });
      setSystemLogs(prev => [`[ANOMALY CLEAR] Flushed logs and isolation buffers`, ...prev]);
      await fetchMetrics();
    } catch (err) {
      console.error("Failed clearing anomaly buffers", err);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <RefreshCw className="h-8 w-8 text-stone-400 animate-spin" />
        <p className="text-xs text-stone-505 font-mono">Connecting SMMIS Relational Engine...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-10">
      
      {/* 1. ValueMap Workspace Sidebar (Left column) - Humanized Style */}
      <aside className="w-full lg:w-64 shrink-0 flex flex-col space-y-5">
        <div className="bg-white border border-[#e6e5e0] rounded-2xl p-5 shadow-sm space-y-4">
          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest block font-sans">WORKSPACE</span>
          
          <nav className="flex flex-col space-y-1.5 text-xs font-semibold text-stone-600 font-sans">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full text-left px-3.5 py-3 rounded-lg flex items-center space-x-3 transition-all cursor-pointer ${
                activeTab === 'overview' 
                  ? 'bg-[#1c1e22] text-white shadow-sm' 
                  : 'hover:bg-stone-55 hover:text-stone-900 border border-transparent'
              }`}
            >
              <Cpu className="h-4 w-4" />
              <span className="font-serif">Market Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('competitors')}
              className={`w-full text-left px-3.5 py-3 rounded-lg flex items-center space-x-3 transition-all cursor-pointer ${
                activeTab === 'competitors' 
                  ? 'bg-[#1c1e22] text-white shadow-sm' 
                  : 'hover:bg-stone-55 hover:text-stone-900 border border-transparent'
              }`}
            >
              <Search className="h-4 w-4" />
              <span className="font-serif">Competitor Audit</span>
            </button>

            <button
              onClick={() => setActiveTab('spacelab')}
              className={`w-full text-left px-3.5 py-3 rounded-lg flex items-center space-x-3 transition-all cursor-pointer ${
                activeTab === 'spacelab' 
                  ? 'bg-[#1c1e22] text-white shadow-sm' 
                  : 'hover:bg-stone-55 hover:text-stone-900 border border-transparent'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
              <span className="font-serif">Space Efficiency Lab</span>
            </button>

            <button
              onClick={() => setActiveTab('objection')}
              className={`w-full text-left px-3.5 py-3 rounded-lg flex items-center space-x-3 transition-all cursor-pointer ${
                activeTab === 'objection' 
                  ? 'bg-[#1c1e22] text-white shadow-sm' 
                  : 'hover:bg-stone-55 hover:text-stone-900 border border-transparent'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              <span className="font-serif">AI Objection Handler</span>
            </button>
          </nav>
        </div>

        <div className="bg-white border border-[#e6e5e0] rounded-2xl p-5 shadow-sm space-y-4">
          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest block font-sans">RESOURCES</span>
          
          <nav className="flex flex-col space-y-1.5 text-xs font-semibold text-stone-600 font-sans">
            <button
              onClick={() => setActiveTab('glossary')}
              className={`w-full text-left px-3.5 py-3 rounded-lg flex items-center space-x-3 transition-all cursor-pointer ${
                activeTab === 'glossary' 
                  ? 'bg-[#1c1e22] text-white shadow-sm' 
                  : 'hover:bg-stone-55 hover:text-stone-900 border border-transparent'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span className="font-serif">Glossary & Formulae</span>
            </button>
          </nav>
        </div>

        {/* Humanized Professional Info Card */}
        <div className="bg-[#fcfcfa] border border-[#e6e5e0] rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-3">
            <div className="bg-[#1c1e22] text-white px-2 py-1 rounded text-[10px] font-bold font-serif italic">SM</div>
            <div>
              <div className="text-xs font-bold font-serif text-stone-850">Sales Enablement</div>
              <div className="text-[9px] text-stone-400 uppercase tracking-widest font-mono">Lucknow Registry</div>
            </div>
          </div>
          <p className="text-[11px] text-stone-550 leading-relaxed font-sans font-medium">
            Analyzing Lucknow real estate corridors under the physical/digital alignment metrics. Formulated by Suyash Mishra (MBAHC25087), IIM Jammu.
          </p>
        </div>
      </aside>

      {/* 2. Target Workspace Subpages Container (Right column) */}
      <section className="flex-1 space-y-8 min-w-0">
        
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fade-in">
            {/* Landing Hero Header */}
            <div className="relative rounded-2xl overflow-hidden border border-[#e6e5e0] bg-white p-8 sm:p-10 shadow-sm">
              <div className="absolute right-0 top-0 w-[40%] h-[100%] bg-gradient-to-l from-stone-50 to-transparent pointer-events-none" />
              <div className="relative z-10 space-y-4 max-w-3xl">
                <div className="inline-flex items-center space-x-2 bg-stone-55/60 text-stone-800 border border-stone-200 px-3 py-1 rounded-sm text-xs font-bold font-mono uppercase tracking-wider">
                  <Cpu className="h-3.5 w-3.5 mr-1 text-stone-700" />
                  Executive Dashboard Hub
                </div>
                <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-850 tracking-tight leading-tight">
                  Real Estate Market Intelligence System <span className="font-serif italic font-normal text-stone-500">(SMMIS)</span>
                </h1>
                <p className="text-sm text-stone-500 leading-relaxed font-sans font-medium">
                  Unifying fragmented Lucknow property registers. Tracking <span className="text-stone-800 font-semibold font-serif italic">47 competitive developments</span> across 5 corridors for underwriting and acquisition analysis.
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-mono text-stone-400">
                  <div className="flex items-center space-x-1.5 font-sans font-medium text-stone-500">
                    <MapPin className="h-4 w-4 text-stone-400" />
                    <span>Lucknow, Uttar Pradesh</span>
                  </div>
                  <span>•</span>
                  <div className="font-sans font-medium text-stone-500">
                    Architect: <span className="text-stone-800 font-serif italic font-bold">Suyash Mishra</span>
                  </div>
                  <span>•</span>
                  <div className="font-sans font-medium text-stone-500">
                    Affiliation: <span className="text-stone-800">IIM Jammu (Batch 2025-27)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white border border-[#e6e5e0] rounded-2xl p-5 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
                <div className="space-y-1">
                  <span className="text-[10px] text-stone-400 uppercase font-bold tracking-widest block font-sans">Tracked Projects</span>
                  <span className="text-2xl font-bold text-stone-850 block font-mono">{stats.totalProjects}</span>
                </div>
                <div className="bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                  <Building2 className="h-5 w-5 text-stone-600" />
                </div>
              </div>

              <div className="bg-white border border-[#e6e5e0] rounded-2xl p-5 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
                <div className="space-y-1">
                  <span className="text-[10px] text-stone-400 uppercase font-bold tracking-widest block font-sans">Average Market BSP</span>
                  <span className="text-2xl font-bold text-stone-850 block font-mono">₹{stats.averageBsp.toLocaleString()}</span>
                </div>
                <div className="bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                  <TrendingUp className="h-5 w-5 text-stone-655" />
                </div>
              </div>

              <div className="bg-white border border-[#e6e5e0] rounded-2xl p-5 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
                <div className="space-y-1">
                  <span className="text-[10px] text-stone-400 uppercase font-bold tracking-widest block font-sans">Scraper Integrity</span>
                  <span className="text-2xl font-bold text-stone-855 block font-mono">{stats.scraperAccuracy}%</span>
                </div>
                <div className="bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                  <Cpu className="h-5 w-5 text-stone-655" />
                </div>
              </div>

              <div className="bg-white border border-[#e6e5e0] rounded-2xl p-5 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
                <div className="space-y-1">
                  <span className="text-[10px] text-stone-400 uppercase font-bold tracking-widest block font-sans">Quarantined Anomalies</span>
                  <span className="text-2xl font-bold text-stone-850 block font-mono">{stats.activeAnomaliesCount}</span>
                </div>
                <div className="bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                  <AlertTriangle className={`h-5 w-5 ${stats.activeAnomaliesCount > 0 ? 'text-rose-600 animate-pulse' : 'text-slate-400'}`} />
                </div>
              </div>
            </div>

            {/* Control Console / Scraper Panel */}
            <div className="bg-white border border-[#e6e5e0] rounded-2xl p-6 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1 space-y-4">
                <h3 className="text-sm font-serif font-bold text-stone-800 uppercase tracking-wider">Scraper Controller Panel</h3>
                <p className="text-xs text-stone-550 leading-relaxed font-sans font-medium">
                  Run the automated Anti-Gravity agent scraper mock routine. It scans portal directories (99acres / MagicBricks) and runs our mathematical variance check against baseline pricing indexes.
                </p>
                <button
                  onClick={handleRunScrape}
                  disabled={scraping}
                  className="w-full flex items-center justify-center space-x-2 bg-[#1c1e22] hover:bg-stone-800 disabled:bg-stone-200 text-white font-bold py-2.5 px-4 rounded-lg shadow-sm cursor-pointer disabled:cursor-not-allowed transition-all text-xs uppercase"
                >
                  <RefreshCw className={`h-4 w-4 ${scraping ? 'animate-spin' : ''}`} />
                  <span>{scraping ? 'Scraping...' : 'Start Scraper'}</span>
                </button>
              </div>

              <div className="lg:col-span-2 bg-[#fcfcfa] border border-[#e6e5e0] rounded-xl p-4 flex flex-col h-[150px]">
                <div className="flex items-center space-x-2 text-stone-500 text-xs font-semibold mb-2 border-b border-stone-150 pb-1">
                  <TerminalIcon className="h-4 w-4 text-stone-600" />
                  <span>System Console Monitor</span>
                </div>
                <div className="flex-1 overflow-y-auto font-mono text-[10px] space-y-1 text-stone-600 custom-scrollbar pr-2">
                  {systemLogs.map((log, idx) => (
                    <div key={idx} className="hover:text-stone-900">
                      <span className="text-slate-400 font-mono">[{new Date().toLocaleTimeString()}]</span> {log}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Overview Visual Charts */}
            <CvpaChart projects={projects} />
            <IntelligenceDelta projects={projects} />
            <div className="w-full lg:w-1/3">
              <AnomalyLogs anomalies={anomalies} onClear={handleClearAnomalies} />
            </div>
          </div>
        )}

        {activeTab === 'competitors' && (
          <div className="space-y-8 animate-fade-in">
            {projects.length > 0 && <HistoricalComparison projects={projects} />}
            <CompetitorTable projects={projects} />
          </div>
        )}

        {activeTab === 'spacelab' && (
          <div className="animate-fade-in">
            {projects.length > 0 && <SpaceEfficiencyLab projects={projects} />}
          </div>
        )}

        {activeTab === 'objection' && (
          <div className="animate-fade-in">
            {projects.length > 0 && <AIObjectionHandler projects={projects} />}
          </div>
        )}

        {activeTab === 'glossary' && (
          <div className="animate-fade-in">
            <Glossary />
          </div>
        )}

      </section>

    </div>
  );
}
