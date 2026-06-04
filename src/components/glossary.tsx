'use client';

import React from 'react';
import { HelpCircle, BookOpen, Calculator, Landmark, ShieldCheck } from 'lucide-react';

export function Glossary() {
  const terms = [
    {
      name: "BSP",
      fullName: "Base Selling Price",
      icon: <Landmark className="h-4 w-4 text-stone-700" />,
      definition: "The core rate per square foot charged by developers for the property structure. This excludes preferential location factors, parking slots, registration fees, maintenance deposits, and club memberships.",
      useCase: "Serves as the baseline valuation index for our comparative models."
    },
    {
      name: "PLC",
      fullName: "Preferential Location Charges",
      icon: <Calculator className="h-4 w-4 text-stone-700" />,
      definition: "An additional charge per square foot added to units that possess favorable attributes, such as being corner-facing, golf-course facing, park-facing, or situated on specific premium floors.",
      useCase: "Triangulates true premium metrics when added to the Base Selling Price."
    },
    {
      name: "CSS",
      fullName: "Construction Stage Score",
      icon: <BookOpen className="h-4 w-4 text-stone-700" />,
      definition: "A normalized progression score scaled strictly from 0 to 10. A score of 0 denotes pre-excavation/raw land. A score of 5 signals mid-structure slab casting. 10 indicates the final physical possession or registered Sale Deed.",
      useCase: "Plotted as the horizontal vector in the CVPA model to analyze milestone velocities."
    },
    {
      name: "Loading Factor",
      fullName: "Carpet Area Efficiency Index",
      icon: <HelpCircle className="h-4 w-4 text-stone-700" />,
      definition: "The percentage difference between the Super Built-up Area and the actual usable Carpet Area. It represents common area additions (corridors, lifts, lobbies). Formula: ((Super Built-up - Carpet) / Carpet) * 100.",
      useCase: "Highlighting layout space optimization. Lower loading translates to higher customer space efficiency."
    },
    {
      name: "Δ Intel",
      fullName: "Intelligence Delta Indicator",
      icon: <ShieldCheck className="h-4 w-4 text-stone-700" />,
      definition: "Calculated as: Physical CSS Progress - Digital Listing Price Momentum. It highlights pricing disparities between physical site work and virtual portal prices.",
      useCase: "A Positive Delta represents undervalued projects (buy signals), while a Negative Delta represents risk tags."
    }
  ];

  return (
    <div className="bg-white border border-[#e6e5e0] rounded-2xl p-8 shadow-sm space-y-6">
      <div className="border-b border-stone-100 pb-4 flex items-center space-x-3">
        <div className="bg-stone-50 p-2 rounded border border-stone-200 shadow-sm">
          <BookOpen className="h-5 w-5 text-stone-700" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-bold text-stone-850 tracking-tight">Real Estate Terminology Glossary</h2>
          <p className="text-xs text-stone-500 font-sans">Core architectural indices explained by industry standard equations</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {terms.map((term, index) => (
          <div key={index} className="bg-[#fcfcfa] border border-[#e6e5e0] p-5 rounded-xl space-y-4 flex flex-col justify-between hover:shadow-md transition-all">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="bg-white p-2 rounded border border-stone-200 shadow-sm">
                  {term.icon}
                </div>
                <div>
                  <h3 className="text-sm font-serif font-extrabold text-stone-850 tracking-tight">{term.name}</h3>
                  <p className="text-[9px] text-stone-400 font-mono uppercase tracking-wider">{term.fullName}</p>
                </div>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed font-sans font-medium">
                {term.definition}
              </p>
            </div>
            <div className="text-[10px] text-stone-550 bg-white p-3 rounded border border-[#e6e5e0] shadow-sm">
              <span className="font-semibold text-stone-750 font-serif italic">Application:</span> {term.useCase}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
