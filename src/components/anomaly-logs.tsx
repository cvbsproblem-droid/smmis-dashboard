'use client';

import React from 'react';
import { AnomalyLog } from '@/lib/db';
import { AlertOctagon, Terminal, Trash2 } from 'lucide-react';

interface AnomalyLogsProps {
  anomalies: AnomalyLog[];
  onClear: () => void;
}

export function AnomalyLogs({ anomalies, onClear }: AnomalyLogsProps) {
  return (
    <div className="bg-white border border-[#e6e5e0] rounded-2xl p-8 shadow-sm">
      <div className="flex items-center justify-between mb-4 border-b border-stone-100 pb-3">
        <div className="flex items-center space-x-3">
          <div className="bg-rose-50 p-2 rounded border border-rose-200 shadow-sm">
            <Terminal className="h-5 w-5 text-rose-600" />
          </div>
          <div>
            <h2 className="text-sm font-serif font-bold text-stone-850 tracking-tight">Scraping Firewalls</h2>
            <p className="text-[10px] text-stone-450 font-sans">Quarantined entries exceeding ±8% WoW thresholds</p>
          </div>
        </div>
        {anomalies.length > 0 && (
          <button
            onClick={onClear}
            className="flex items-center space-x-1 text-xs bg-rose-50 text-rose-700 hover:bg-rose-100 px-3 py-1.5 rounded-lg border border-rose-200 transition-all cursor-pointer shadow-sm font-semibold"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Flush</span>
          </button>
        )}
      </div>

      {anomalies.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="bg-stone-50 p-3 rounded-full border border-stone-200 mb-3 text-stone-400">
            <AlertOctagon className="h-6 w-6" />
          </div>
          <p className="text-stone-750 text-xs font-bold font-serif">No anomalies quarantined.</p>
          <p className="text-stone-450 text-[10px] mt-1 font-sans">Active scrapes match baseline registry.</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1 custom-scrollbar">
          {anomalies.map((log) => {
            const dateStr = new Date(log.timestamp).toLocaleTimeString();
            return (
              <div 
                key={log.id} 
                className="bg-rose-50/20 border border-rose-150 rounded-lg p-3.5 flex items-start space-x-3.5 text-xs font-mono transition-all hover:bg-rose-50/50"
              >
                <div className="text-rose-650 font-bold">[REJECT]</div>
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-center text-stone-850 font-sans">
                    <span className="font-serif font-bold">{log.projectName}</span>
                    <span className="text-[9px] text-stone-450 font-mono">{dateStr}</span>
                  </div>
                  <div className="text-stone-500 font-sans">
                    Developer: <span className="text-stone-705 font-semibold">{log.developer}</span>
                  </div>
                  <div className="text-rose-750 leading-relaxed font-sans mt-1">
                    {log.reason}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
