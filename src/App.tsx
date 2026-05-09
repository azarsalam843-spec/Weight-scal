/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  Scale, 
  ChevronRight, 
  RotateCcw, 
  ArrowRight,
  Beef,
  Cloud,
  Mountain,
  HelpCircle,
  TrendingDown,
  Ruler
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { 
  LivestockType, 
  estimateWeight, 
  MEASUREMENT_DESCRIPTIONS 
} from './lib/calculator';

export default function App() {
  const [selectedType, setSelectedType] = useState<LivestockType>(LivestockType.CATTLE);
  const [girth, setGirth] = useState<string>('');
  const [length, setLength] = useState<string>('');
  const [unit, setUnit] = useState<'in' | 'cm'>('in');

  const result = useMemo(() => {
    const g = parseFloat(girth);
    const l = parseFloat(length);
    if (!isNaN(g) && !isNaN(l) && g > 0 && l > 0) {
      const gIn = unit === 'cm' ? g / 2.54 : g;
      const lIn = unit === 'cm' ? l / 2.54 : l;
      return estimateWeight({ girth: gIn, length: lIn, type: selectedType });
    }
    return null;
  }, [girth, length, selectedType, unit]);

  const reset = () => {
    setGirth('');
    setLength('');
  };

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-[#141414] selection:text-[#E4E3E0]">
      {/* Header */}
      <header className="border-b border-black p-6 md:p-8 flex justify-between items-end">
        <div>
          <h1 className="text-xs font-mono uppercase tracking-[0.2em] opacity-60 mb-1">Livestock Division</h1>
          <h2 className="text-4xl md:text-5xl font-serif italic tracking-tighter overflow-hidden">
            Wanher Farms
          </h2>
        </div>
        <div className="text-right hidden sm:block">
          <p className="text-[10px] font-mono uppercase tracking-widest leading-none">Weight Estimator</p>
          <p className="text-[10px] font-mono uppercase tracking-widest leading-none mt-1">Ver. 2026.05</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Input Selection */}
        <div className="lg:col-span-5 space-y-8">
          <section>
            <h3 className="text-[11px] font-mono uppercase tracking-widest opacity-50 mb-4 flex items-center gap-2">
              <ChevronRight size={14} /> 01 Select Animal Type
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                { type: LivestockType.CATTLE, icon: Beef, label: 'Cattle' },
                { type: LivestockType.SHEEP, icon: Cloud, label: 'Sheep' },
                { type: LivestockType.GOAT, icon: Mountain, label: 'Goat' },
              ].map((item) => (
                <button
                  key={item.type}
                  onClick={() => {
                    setSelectedType(item.type);
                    reset();
                  }}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 border border-black/10 transition-all duration-300",
                    selectedType === item.type 
                      ? "bg-[#141414] text-[#E4E3E0] shadow-xl" 
                      : "hover:border-black/30 bg-white/50"
                  )}
                >
                  <item.icon size={24} className="mb-2" />
                  <span className="text-[10px] font-mono uppercase tracking-wider">{item.label}</span>
                </button>
              ))}
            </div>
          </section>

          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[11px] font-mono uppercase tracking-widest opacity-50 flex items-center gap-2">
                <ChevronRight size={14} /> 02 Enter Measurements
              </h3>
              <div className="flex bg-black/5 p-1 rounded">
                <button 
                  onClick={() => setUnit('in')}
                  className={cn("px-2 py-0.5 text-[10px] font-mono uppercase transition-colors", unit === 'in' ? "bg-white shadow-sm" : "opacity-40")}
                >in</button>
                <button 
                  onClick={() => setUnit('cm')}
                  className={cn("px-2 py-0.5 text-[10px] font-mono uppercase transition-colors", unit === 'cm' ? "bg-white shadow-sm" : "opacity-40")}
                >cm</button>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest flex justify-between">
                  <span>Heart Girth</span>
                  <span className="opacity-40 italic">Around the chest</span>
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    value={girth}
                    onChange={(e) => setGirth(e.target.value)}
                    placeholder="0.0"
                    className="w-full bg-white border border-black/10 p-4 font-mono text-2xl focus:outline-none focus:border-black transition-colors"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-sm opacity-30 select-none">
                    {unit}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest flex justify-between">
                  <span>Body Length</span>
                  <span className="opacity-40 italic">Shoulder to Rump</span>
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    placeholder="0.0"
                    className="w-full bg-white border border-black/10 p-4 font-mono text-2xl focus:outline-none focus:border-black transition-colors"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-sm opacity-30 select-none">
                    {unit}
                  </div>
                </div>
              </div>

              <button 
                onClick={reset}
                className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity"
              >
                <RotateCcw size={12} /> Clear Fields
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: Result & Guide */}
        <div className="lg:col-span-7 space-y-8">
          {/* Result Card */}
          <div className="relative border border-black min-h-[300px] flex flex-col justify-center items-center p-8 bg-white overflow-hidden group">
            <div className="absolute inset-0 bg-[#141414] translate-y-full group-hover:translate-y-[98%] transition-transform duration-500 opacity-5" />
            
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="w-full text-center space-y-6"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 border border-black/10 rounded-full mb-4">
                    <Scale size={14} className="text-[#141414]" />
                    <span className="text-[10px] font-mono uppercase tracking-widest">Estimated Weight</span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-7xl md:text-8xl font-serif tracking-tighter flex items-center justify-center gap-2">
                      {unit === 'cm' ? result.kg : result.lbs}
                      <span className="text-2xl font-mono uppercase tracking-widest opacity-30">
                        {unit === 'cm' ? 'kg' : 'lbs'}
                      </span>
                    </div>
                    <div className="text-xl font-mono opacity-40">
                      ≈ {unit === 'cm' ? result.lbs : result.kg} {unit === 'cm' ? 'lbs' : 'kg'}
                    </div>
                  </div>

                  <div className="pt-8 border-t border-black/5 grid grid-cols-2 gap-4 max-w-sm mx-auto">
                    <div className="bg-black/5 p-3 text-left">
                      <p className="text-[10px] font-mono uppercase opacity-40">Metric</p>
                      <p className="text-lg font-mono">{result.kg} kg</p>
                    </div>
                    <div className="bg-black/5 p-3 text-left">
                      <p className="text-[10px] font-mono uppercase opacity-40">Imperial</p>
                      <p className="text-lg font-mono">{result.lbs} lbs</p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full border border-black/10 flex items-center justify-center mx-auto mb-4 border-dashed animate-pulse">
                    <TrendingDown size={24} className="opacity-20" />
                  </div>
                  <p className="font-serif italic text-lg opacity-40">Awaiting measurements...</p>
                  <p className="text-[10px] font-mono uppercase tracking-widest opacity-30">Data required for estimation</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Corner Markers */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-black/20" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-black/20" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-black/20" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-black/20" />
          </div>

          {/* Guide Section */}
          <section className="bg-black/5 p-6 border border-black/5">
            <h3 className="text-[11px] font-mono uppercase tracking-widest mb-6 flex items-center gap-2">
              <HelpCircle size={14} /> Measurement Guide
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 shrink-0 bg-white border border-black/10 flex items-center justify-center font-mono text-sm">
                    A
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[10px] font-mono uppercase tracking-widest font-bold">Heart Girth</h4>
                    <p className="text-xs leading-relaxed opacity-70">
                      {MEASUREMENT_DESCRIPTIONS[selectedType].girth}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 shrink-0 bg-white border border-black/10 flex items-center justify-center font-mono text-sm">
                    B
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[10px] font-mono uppercase tracking-widest font-bold">Body Length</h4>
                    <p className="text-xs leading-relaxed opacity-70">
                      {MEASUREMENT_DESCRIPTIONS[selectedType].length}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="relative aspect-video bg-white/50 border border-black/5 flex items-center justify-center overflow-hidden">
                <Ruler className="absolute inset-0 m-auto text-black/5 w-24 h-24 rotate-12" />
                <div className="text-center p-4">
                  <p className="text-[10px] font-mono uppercase tracking-widest opacity-40 mb-2">Technical Note</p>
                  <p className="text-xs italic serif opacity-60">
                    Use a soft tailor's tape for accuracy. Ensure the animal is standing square on level ground.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="mt-12 border-t border-black p-8 md:p-12 opacity-60">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest mb-4">Disclaimer</h4>
            <p className="text-[10px] leading-relaxed uppercase tracking-wider">
              This estimator uses standard mathematical models (Shaeffer Formula) and provides professional approximations. Actual weight may vary by 5-10% based on breed and body condition. Always verify with calibrated scales for commercial transactions.
            </p>
          </div>
          <div>
             <h4 className="text-xs font-mono uppercase tracking-widest mb-4">Wanher Support</h4>
             <ul className="text-[10px] space-y-2 uppercase tracking-widest font-bold">
               <li className="flex items-center gap-2 underline cursor-pointer hover:text-black transition-colors"><ArrowRight size={10} /> Contact Livestock Specialist</li>
               <li className="flex items-center gap-2 underline cursor-pointer hover:text-black transition-colors"><ArrowRight size={10} /> Regional Head Office</li>
               <li className="flex items-center gap-2 underline cursor-pointer hover:text-black transition-colors"><ArrowRight size={10} /> Privacy Policy</li>
             </ul>
          </div>
          <div className="flex flex-col justify-between items-start md:items-end">
            <div className="flex items-center gap-2">
              <Scale size={20} />
              <span className="font-serif italic text-xl">Wanher Farms</span>
            </div>
            <p className="text-[9px] font-mono mt-4">© 2026 WANHER FARMS AGRICULTURAL DIVISION. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

