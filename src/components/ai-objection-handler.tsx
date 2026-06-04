'use client';

import React, { useState, useEffect } from 'react';
import { RealEstateProject } from '@/lib/db';
import { 
  Sparkles, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Key, 
  RefreshCw, 
  AlertCircle, 
  UserCheck 
} from 'lucide-react';

interface AIObjectionHandlerProps {
  projects: RealEstateProject[];
}

export function AIObjectionHandler({ projects }: AIObjectionHandlerProps) {
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id || '');
  const [apiKey, setApiKey] = useState<string>('');
  const [showKeyModal, setShowKeyModal] = useState<boolean>(false);
  const [inputKey, setInputKey] = useState<string>('');
  
  // Objection variables
  const [objectionType, setObjectionType] = useState<string>('price');
  const [customObjection, setCustomObjection] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [responseScript, setResponseScript] = useState<string>('');
  
  // Voice controls
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [speechError, setSpeechError] = useState<string>('');

  const selectedProject = projects.find(p => p.id === selectedId);

  // Sync API Key from local storage
  useEffect(() => {
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) {
      setApiKey(savedKey);
      setInputKey(savedKey);
    }
  }, []);

  const handleSaveKey = () => {
    localStorage.setItem('gemini_api_key', inputKey);
    setApiKey(inputKey);
    setShowKeyModal(false);
  };

  const handleClearKey = () => {
    localStorage.removeItem('gemini_api_key');
    setApiKey('');
    setInputKey('');
    setShowKeyModal(false);
  };

  // Local rule-based script fallback generators
  const generateLocalPitch = (project: RealEstateProject, type: string, customText: string) => {
    const loadingPercent = ((project.superBuiltupAreaSqFt - project.carpetAreaSqFt) / project.carpetAreaSqFt * 100).toFixed(0);
    const totalCost = project.superBuiltupAreaSqFt * project.bsp;
    const truePrice = Math.round(totalCost / project.carpetAreaSqFt);
    const premium = truePrice - project.bsp;

    if (customText) {
      return `[LOCAL MODEL FALLBACK] Regarding your concern: "${customText}". At ${project.name}, the development represents premium engineering. Let's look at the numbers. The property is designed at ${loadingPercent}% loading, which translates to a highly optimized space profile compared to typical regional builds. For a total contract value of ₹${totalCost.toLocaleString()}, you secure ${project.carpetAreaSqFt} sq.ft of actual inner carpet space. While the premium of ₹${premium.toLocaleString()}/sq.ft supports premium common clubs, the vertical milestone CSS score of ${project.css}/10 guarantees delivery timelines.`;
    }

    switch (type) {
      case 'price':
        return `[LOCAL MODEL FALLBACK] "I completely understand that a quoted price of ₹${project.bsp.toLocaleString()}/sq.ft caught your attention. However, my job as an advisor is to help you calculate the True Cost of Space, not just the advertised booking rate. At ${project.name}, your usable Carpet Area is ${project.carpetAreaSqFt} sq.ft. When you calculate the true price on net carpet space (₹${truePrice.toLocaleString()}/sq.ft), you are paying a controlled premium of ₹${premium.toLocaleString()}/sq.ft to secure premium construction milestones. With a construction velocity score of ${project.css}/10, your asset capital gains are secured."`;
      case 'loading':
        return `[LOCAL MODEL FALLBACK] "It is valid to examine the loading factor. At ${project.name}, by keeping the layout loading at ${loadingPercent}%, the developers have optimized usable carpet area. Instead of paying for empty corridors and oversized lift shafts, the layout maximizes the interior usable space of your configurations. A lower loading factor means your capital goes directly into your carpet area rather than shared common markups. May I guide you through the floor plan to show you how this spacing benefit runs?"`;
      case 'construction':
        return `[LOCAL MODEL FALLBACK] "Regarding construction timelines: ${project.name} currently holds a Construction Stage Score of ${project.css}/10. This indicates physical slab progression is moving rapidly. We track this velocity directly against pricing data. Projects in this vertical progression window historically appreciate by 4-6% in the subsequent weeks. Locking in your rates at ₹${project.bsp.toLocaleString()}/sq.ft before the final finishing phase yields the highest return on investment."`;
      default:
        return `[LOCAL MODEL FALLBACK] Welcome to the registry advisory panel. Please select a specific objection option or input custom queries to generate scripts.`;
    }
  };

  // Generate Script via client-side Gemini API or local rules
  const handleGenerateScript = async () => {
    if (!selectedProject) return;
    setLoading(true);
    setSpeechError('');
    
    // Stop speaking if active
    if (isSpeaking) {
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
    }

    const activeObjectionText = customObjection || 
      (objectionType === 'price' ? "The price seems too high compared to rivals." :
       objectionType === 'loading' ? "The loading factor is inefficient." : 
       "Construction milestones seem slow.");

    if (!apiKey) {
      const pitch = generateLocalPitch(selectedProject, objectionType, customObjection);
      setResponseScript(pitch);
      setLoading(false);
      return;
    }

    // Gemini API Direct Fetch
    const loadingPercent = ((selectedProject.superBuiltupAreaSqFt - selectedProject.carpetAreaSqFt) / selectedProject.carpetAreaSqFt * 100).toFixed(0);
    const totalCost = selectedProject.superBuiltupAreaSqFt * selectedProject.bsp;
    const truePrice = Math.round(totalCost / selectedProject.carpetAreaSqFt);
    const premium = truePrice - selectedProject.bsp;

    const systemPrompt = `You are an elite real estate sales advisor representing '${selectedProject.name}' developed by '${selectedProject.developer}' in the ${selectedProject.microMarket} micro-market of Lucknow.
The buyer has raised this objection: "${activeObjectionText}".

Project data coordinates:
- Configuration: ${selectedProject.configuration}
- Base Selling Price (BSP): ₹${selectedProject.bsp.toLocaleString()}/sq.ft
- Loading Factor: ${loadingPercent}%
- True Price on Net Carpet: ₹${truePrice.toLocaleString()}/sq.ft
- Premium markup per carpet sq.ft: ₹${premium.toLocaleString()}
- Construction Stage Score (CSS): ${selectedProject.css}/10

Formulate a highly professional, human-like sales script to address and overcome this objection. Be consultative, highlight the layout spacing efficiency, and avoid AI jargon (do not say 'sure, here is a pitch' or 'overall'). Direct, polite, and persuasive. Max 130 words.`;

    try {
      // Try v1beta endpoint first
      let res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemPrompt }] }]
        })
      });

      // Fallback to v1 endpoint in case of 404 or other errors
      if (!res.ok) {
        console.warn("v1beta endpoint failed or model not found. Attempting fallback to v1 API endpoint...");
        res = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: systemPrompt }] }]
          })
        });
      }

      if (!res.ok) {
        throw new Error(`Gemini API Error: Status ${res.status}`);
      }

      const data = await res.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        setResponseScript(text);
      } else {
        throw new Error("Could not parse response structure from Gemini API");
      }
    } catch (err: any) {
      console.warn(err);
      setSpeechError(`AI fetch failed: ${err.message}. Loaded local rules fallback.`);
      const pitch = generateLocalPitch(selectedProject, objectionType, customObjection);
      setResponseScript(pitch);
    } finally {
      setLoading(false);
    }
  };

  // Text to Speech (TTS) Controls
  const handleSpeak = () => {
    if (!responseScript) return;
    
    const synth = window.speechSynthesis;
    if (!synth) {
      setSpeechError("Speech synthesis is not supported on this browser.");
      return;
    }

    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }

    // Clean up Chrome TTS queue issues
    synth.cancel();

    // Clean text from fallback tags
    const cleanText = responseScript.replace(/\[LOCAL MODEL FALLBACK\]/g, "").trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    setIsSpeaking(true);
    synth.speak(utterance);
  };

  // Speech to Text (Speech Recognition) Controls
  const handleListen = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechError("Speech recognition is not supported on this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-IN';
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setSpeechError('');
    };

    recognition.onerror = (event: any) => {
      console.warn("Speech recognition error:", event.error);
      setSpeechError(`Speech error detected: ${event.error}`);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setCustomObjection(transcript);
    };

    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div className="bg-white border border-[#e6e5e0] rounded-2xl p-8 shadow-sm space-y-6">
      
      {/* Title with Connection Indicators */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-stone-100 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-serif font-bold text-stone-850 tracking-tight flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-indigo-600" />
            <span>AI Objection Handler</span>
          </h2>
          <p className="text-xs text-stone-500 font-sans">Overcome client objections using native real-time Gemini AI modules</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {apiKey ? (
            <span className="flex items-center space-x-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wider font-mono">
              <UserCheck className="h-3.5 w-3.5" />
              <span>AI CONNECTED</span>
            </span>
          ) : (
            <span className="flex items-center space-x-1.5 bg-amber-50 border border-amber-200 text-amber-700 px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wider font-mono">
              <AlertCircle className="h-3.5 w-3.5 animate-pulse" />
              <span>LOCAL FALLBACK</span>
            </span>
          )}

          <button
            onClick={() => setShowKeyModal(true)}
            className="flex items-center space-x-1.5 bg-white border border-stone-200 hover:bg-stone-50 text-stone-750 font-bold px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer shadow-sm"
          >
            <Key className="h-3.5 w-3.5" />
            <span>Setup AI Assistant</span>
          </button>
        </div>
      </div>

      {speechError && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-xl text-xs flex items-center space-x-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{speechError}</span>
        </div>
      )}

      {/* Main Objection Form */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Objection Selection Panel */}
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] text-stone-400 block uppercase font-bold tracking-wider">Select Project</label>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-stone-200 rounded-lg text-xs text-stone-750 font-medium focus:outline-none focus:border-stone-450 cursor-pointer shadow-sm"
            >
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.developer})</option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <span className="text-[10px] text-stone-400 block uppercase font-bold tracking-wider">Objection Target</span>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-sans text-xs">
              <button
                type="button"
                onClick={() => { setObjectionType('price'); setCustomObjection(''); }}
                className={`p-3 rounded-lg border text-left font-medium transition-all ${
                  objectionType === 'price' && !customObjection
                    ? 'border-stone-700 bg-stone-50 text-stone-850'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50/50'
                }`}
              >
                Pricing Discrepancy
              </button>
              
              <button
                type="button"
                onClick={() => { setObjectionType('loading'); setCustomObjection(''); }}
                className={`p-3 rounded-lg border text-left font-medium transition-all ${
                  objectionType === 'loading' && !customObjection
                    ? 'border-stone-700 bg-stone-50 text-stone-850'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50/50'
                }`}
              >
                High Space Loading
              </button>

              <button
                type="button"
                onClick={() => { setObjectionType('construction'); setCustomObjection(''); }}
                className={`p-3 rounded-lg border text-left font-medium transition-all ${
                  objectionType === 'construction' && !customObjection
                    ? 'border-stone-700 bg-stone-50 text-stone-850'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50/50'
                }`}
              >
                Construction Timelines
              </button>
            </div>
          </div>

          {/* Voice Input and Custom Objection Text Area */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-[10px] text-stone-400 block uppercase font-bold tracking-wider">Custom Buyer Objection (Mic Enabled)</label>
              <button
                onClick={handleListen}
                className={`p-1.5 rounded-full border transition-all cursor-pointer shadow-sm ${
                  isListening 
                    ? 'bg-rose-50 text-rose-600 border-rose-300 animate-pulse' 
                    : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                }`}
                title={isListening ? "Stop listening" : "Dictate objection"}
              >
                {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </button>
            </div>

            <textarea
              placeholder="Or type custom customer statement here... (e.g. 'Rival project has golf view and is ₹500 cheaper')"
              value={customObjection}
              onChange={(e) => {
                setCustomObjection(e.target.value);
                setObjectionType('custom');
              }}
              rows={3}
              className="w-full p-3 bg-white border border-stone-200 rounded-lg text-xs text-stone-750 placeholder-stone-400 focus:outline-none focus:border-stone-450 shadow-sm"
            />
          </div>

          <button
            onClick={handleGenerateScript}
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 bg-[#1c1e22] hover:bg-stone-800 disabled:bg-stone-200 text-white font-bold py-3 px-4 rounded-lg shadow-sm cursor-pointer disabled:cursor-not-allowed transition-all text-xs uppercase"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Synthesizing Response...' : 'Generate AI Script Response'}</span>
          </button>
        </div>

        {/* Sales Response Preview Panel */}
        <div className="flex flex-col justify-between bg-stone-50 border border-[#e6e5e0] rounded-xl p-6 relative">
          
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-stone-200 pb-2">
              <span className="text-[10px] text-stone-400 font-mono uppercase font-bold">Live Rep Dialogue Script</span>
              
              {responseScript && (
                <button
                  onClick={handleSpeak}
                  className={`p-1.5 rounded-full border transition-all cursor-pointer shadow-sm ${
                    isSpeaking 
                      ? 'bg-indigo-50 text-indigo-650 border-indigo-200 animate-pulse' 
                      : 'bg-white text-stone-650 border-stone-200 hover:bg-stone-50'
                  }`}
                  title={isSpeaking ? "Stop speaking" : "Speak script"}
                >
                  {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              )}
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-3">
                <RefreshCw className="h-6 w-6 text-stone-400 animate-spin" />
                <span className="text-xs text-stone-500 font-mono">Running model parameters...</span>
              </div>
            ) : responseScript ? (
              <p className="text-xs text-stone-700 leading-relaxed font-sans font-semibold whitespace-pre-line bg-white p-4 rounded-lg border border-stone-200 shadow-sm max-h-[220px] overflow-y-auto custom-scrollbar">
                {responseScript}
              </p>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center text-stone-400">
                <Sparkles className="h-8 w-8 text-stone-300 mb-2" />
                <p className="text-xs font-serif font-bold text-stone-700">Advisory Pipeline Standby</p>
                <p className="text-[10px] text-stone-450 mt-1 max-w-xs">Select or dictate a customer query and trigger the generator button to view script actions.</p>
              </div>
            )}
          </div>

          <div className="bg-white p-3 rounded-lg border border-stone-200 shadow-sm text-[10px] leading-relaxed text-stone-500 mt-4">
            <span className="font-bold text-stone-700">Usage Note:</span> The generated response incorporates direct calculations from the layout registry (loading offsets, vertical progress timelines) to build credibility.
          </div>

        </div>

      </div>

      {/* Gemini API Key Modal Dialog */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white border border-[#e6e5e0] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 m-4">
            <div className="flex justify-between items-center border-b border-stone-100 pb-2">
              <h3 className="text-sm font-serif font-bold text-stone-850 flex items-center space-x-2">
                <Key className="h-4 w-4 text-indigo-650" />
                <span>SET GEMINI API KEY</span>
              </h3>
            </div>
            
            <p className="text-xs text-stone-500 leading-relaxed">
              Unlock automated objection responses using native real-time Gemini AI modules. If left empty, a robust local calculation ruleset fallback is loaded automatically.
            </p>

            <div className="space-y-2">
              <label className="text-[10px] text-stone-400 block uppercase font-bold tracking-wider">Gemini API Key</label>
              <input
                type="password"
                placeholder="AIzaSy..."
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-stone-250 rounded-lg text-xs text-stone-750 focus:outline-none focus:border-stone-400 shadow-sm"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-2 text-xs">
              {apiKey && (
                <button
                  onClick={handleClearKey}
                  className="px-3 py-2 bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 rounded-lg transition-colors cursor-pointer"
                >
                  Clear Key
                </button>
              )}
              <button
                onClick={() => setShowKeyModal(false)}
                className="px-3 py-2 bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 rounded-lg transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveKey}
                className="px-3 py-2 bg-[#1c1e22] text-white hover:bg-stone-800 rounded-lg transition-colors cursor-pointer font-bold shadow-sm"
              >
                Save Credentials
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
