import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { centres } from '../data/isroHistoryData';
import { Centre } from '../types';
import { MapPin, Trophy, Landmark, Info, Sparkles, Building, ChevronRight } from 'lucide-react';

export default function CentresSection() {
  const [selectedCentre, setSelectedCentre] = useState<Centre>(centres[0]); // ISRO HQ default

  return (
    <section id="centres" className="py-24 px-6 max-w-7xl mx-auto space-y-16">
      {/* Title */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-tight text-white font-display">
          ISRO Centres & Branches
        </h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
        <p className="max-w-2xl mx-auto text-slate-400 text-sm md:text-base font-sans">
          India's space network is spread across various specialized research and operational hubs. Select a centre on the list or locator map to view its details.
        </p>
      </div>

      {/* Main Grid: Info + Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left column: List of Centres */}
        <div className="lg:col-span-4 flex flex-col gap-2.5 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block mb-1 pl-2">Establishment Directory</span>
          {centres.map((centre) => (
            <button
              key={centre.id}
              onClick={() => setSelectedCentre(centre)}
              className={`p-4 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                selectedCentre.id === centre.id
                  ? 'bg-gradient-to-r from-blue-950/40 to-slate-900 border-blue-500/50'
                  : 'bg-slate-900/10 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div className="space-y-1">
                <h4 className="font-bold text-white text-sm flex items-center gap-1.5 font-display">
                  <Building className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{centre.abbreviation}</span>
                </h4>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-red-400 shrink-0" />
                  <span>{centre.location}</span>
                </p>
              </div>
              <ChevronRight className={`w-4 h-4 text-slate-500 transition-transform ${selectedCentre.id === centre.id ? 'translate-x-1 text-blue-400' : ''}`} />
            </button>
          ))}
        </div>

        {/* Center column: Detail Card */}
        <div className="lg:col-span-5 p-8 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur flex flex-col justify-between space-y-6 text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCentre.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6 flex-1 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-white leading-tight font-display">
                    {selectedCentre.name}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-bold uppercase tracking-wider">
                    {selectedCentre.abbreviation} Operations
                  </span>
                </div>

                {/* Photo */}
                <div className="h-44 rounded-xl overflow-hidden relative border border-slate-800/80">
                  <img
                    src={selectedCentre.image}
                    alt={selectedCentre.name}
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
                  <p className="absolute bottom-3 left-3 text-xs text-slate-300 font-sans flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    <span>{selectedCentre.location}</span>
                  </p>
                </div>

                {/* Responsibilities */}
                <div className="space-y-2">
                  <h4 className="text-[10px] uppercase font-bold tracking-widest text-slate-500 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-sky-400" />
                    <span>Primary Operational Focus</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedCentre.responsibilities.map((resp, idx) => (
                      <li key={idx} className="text-xs text-slate-300 leading-relaxed pl-3 border-l-2 border-blue-500/40">
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Achievements */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-[10px] uppercase font-bold tracking-widest text-slate-500 flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    <span>Key Technological Milestones</span>
                  </h4>
                  <ul className="space-y-1">
                    {selectedCentre.achievements.map((ach, idx) => (
                      <li key={idx} className="text-xs text-slate-400 flex items-start gap-1.5 leading-relaxed font-sans">
                        <span className="text-amber-400">•</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right column: Interactive Locator Grid / Indian Outline Map */}
        <div className="lg:col-span-3 p-6 rounded-2xl bg-slate-900/20 border border-slate-800 backdrop-blur flex flex-col justify-between items-center relative overflow-hidden min-h-[400px]">
          {/* Decorative Map Grid */}
          <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:20px_20px] opacity-40" />

          <div className="relative z-10 w-full text-center space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Visual Locator Node</span>
            <p className="text-xs text-slate-400">Plotting ISRO Centres across India</p>
          </div>

          {/* Interactive Geographic Representation Area */}
          <div className="relative z-10 w-full h-80 flex items-center justify-center">
            {/* Visual stylised India shape using CSS & SVG dots */}
            <svg viewBox="0 0 100 100" className="w-full h-full max-w-[240px] opacity-60">
              {/* Stylised boundary map path of India */}
              <path
                d="M 38 12 Q 45 10 46 15 Q 48 20 44 25 Q 40 30 35 32 Q 30 35 25 38 Q 23 45 28 48 Q 32 50 35 47 Q 40 45 44 48 Q 48 50 49 55 Q 50 62 48 68 Q 45 74 43 82 Q 41 85 41 88 Q 42 90 41 93 Q 45 88 47 80 Q 49 72 52 65 Q 56 61 60 56 Q 64 54 68 52 Q 74 48 78 44 Q 85 40 82 35 Q 78 35 74 32 Q 70 30 68 25 Q 65 20 62 18 Q 58 18 55 21 Q 50 22 45 18 Z"
                fill="none"
                stroke="rgba(56, 189, 248, 0.15)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="3 3"
              />
            </svg>

            {/* Glowing Coordinate Pins */}
            {centres.map((centre) => {
              const isSelected = selectedCentre.id === centre.id;
              return (
                <button
                  key={centre.id}
                  onClick={() => setSelectedCentre(centre)}
                  style={{
                    top: `${centre.latitude}%`,
                    left: `${centre.longitude}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group z-20 cursor-pointer focus:outline-none"
                  title={centre.name}
                >
                  <span className="relative flex h-5 w-5 items-center justify-center">
                    {/* Ring animation */}
                    {isSelected && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                    )}
                    {/* Glowing outer center */}
                    <span className={`relative inline-flex rounded-full h-3 w-3 ${isSelected ? 'bg-blue-500 scale-125' : 'bg-slate-700 hover:bg-blue-400'}`} />
                  </span>

                  {/* Tooltip on hover */}
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-6 scale-0 group-hover:scale-100 transition-all bg-slate-950 border border-slate-800 text-[10px] font-bold text-white px-2 py-1 rounded shadow-xl whitespace-nowrap z-30 pointer-events-none">
                    {centre.abbreviation}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="relative z-10 w-full p-4 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] text-slate-500 leading-normal flex gap-2">
            <Sparkles className="w-4 h-4 text-blue-400 shrink-0" />
            <span>Select a node above to update the operational satellite integration status.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
