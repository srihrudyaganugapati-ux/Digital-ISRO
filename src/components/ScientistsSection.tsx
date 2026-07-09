import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { scientists } from '../data/isroHistoryData';
import { Scientist } from '../types';
import { Search, Sparkles, Award, Quote, X, Calendar, UserCheck } from 'lucide-react';

export default function ScientistsSection() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedScientist, setSelectedScientist] = useState<Scientist | null>(null);

  const filteredScientists = scientists.filter((sci) => {
    return (
      sci.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sci.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sci.bio.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <section id="scientists" className="py-24 px-6 max-w-7xl mx-auto space-y-16">
      {/* Header Block */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white font-display">
          Founders & Great Scientists
        </h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
        <p className="max-w-2xl mx-auto text-slate-400 text-sm md:text-base font-sans">
          The visionaries, directors, and researchers who guided India’s space program with unmatched selflessness and scientific excellence.
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 backdrop-blur">
        <span className="text-xs text-slate-400 uppercase tracking-widest font-bold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
          <span>Active Personnel Roster</span>
        </span>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search visionaries & chairmen..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredScientists.map((sci) => (
          <motion.div
            layoutId={`sci-card-${sci.id}`}
            key={sci.id}
            onClick={() => setSelectedScientist(sci)}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="flex flex-col h-full rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-blue-500/40 transition-all cursor-pointer overflow-hidden backdrop-blur group"
          >
            {/* Scientist Image */}
            <div className="h-52 overflow-hidden relative">
              <img
                src={sci.image}
                alt={sci.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <span className="absolute bottom-4 left-4 px-2.5 py-1 rounded bg-blue-600/90 backdrop-blur-md text-[10px] font-bold text-white tracking-widest uppercase shadow">
                {sci.period}
              </span>
            </div>

            {/* Scientist Info */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                  {sci.name}
                </h3>
                <p className="text-xs text-blue-400 font-medium font-sans uppercase tracking-wider">
                  {sci.title}
                </p>
              </div>

              <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed font-sans">
                {sci.bio}
              </p>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500 font-bold group-hover:text-white transition-colors">
                <span>View Key Contributions</span>
                <Award className="w-4 h-4 text-blue-500" />
              </div>
            </div>
          </motion.div>
        ))}

        {filteredScientists.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500 text-sm">
            No scientists match your search query.
          </div>
        )}
      </div>

      {/* Expanded Modal */}
      <AnimatePresence>
        {selectedScientist && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              layoutId={`sci-card-${selectedScientist.id}`}
              className="w-full max-w-3xl rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden relative shadow-2xl flex flex-col md:flex-row max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedScientist(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Side: Photo */}
              <div className="w-full md:w-2/5 h-64 md:h-auto relative">
                <img
                  src={selectedScientist.image}
                  alt={selectedScientist.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-900 via-slate-900/30 to-transparent" />
                <div className="absolute bottom-6 left-6 space-y-1">
                  <span className="px-3 py-1 rounded bg-blue-600 font-mono text-xs font-bold text-white shadow">
                    {selectedScientist.period}
                  </span>
                </div>
              </div>

              {/* Right Side: Rich Bio */}
              <div className="w-full md:w-3/5 p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-bold text-white leading-none font-display">
                      {selectedScientist.name}
                    </h3>
                    <p className="text-sm text-blue-400 font-semibold font-sans tracking-wide">
                      {selectedScientist.title}
                    </p>
                  </div>

                  {/* Bio quote style */}
                  <div className="relative p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs text-slate-300 leading-relaxed font-sans font-light italic">
                    <Quote className="w-6 h-6 text-blue-500/20 absolute -top-3 -left-1" />
                    <span>{selectedScientist.bio}</span>
                  </div>

                  {/* Contributions block */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest flex items-center gap-1.5 font-display">
                      <UserCheck className="w-4 h-4" />
                      <span>Key Contributions & Landmarks</span>
                    </h4>
                    <ul className="space-y-2">
                      {selectedScientist.keyAchievements.map((ach, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start text-xs text-slate-300 leading-normal font-sans">
                          <div className="w-4 h-4 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-mono flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5">
                            {idx + 1}
                          </div>
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Historical Archive Node</span>
                  </span>
                  <button
                    onClick={() => setSelectedScientist(null)}
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors cursor-pointer"
                  >
                    Close Profile
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
