import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { satellites } from '../data/isroHistoryData';
import { Satellite } from '../types';
import { Radio, MapPin, CloudSun, Compass, Eye, ShieldAlert, Sparkles, Calendar, Info } from 'lucide-react';

const categoryIcons: { [key: string]: any } = {
  'Communication': Radio,
  'Navigation': MapPin,
  'Weather': CloudSun,
  'Earth Observation': Eye,
  'Scientific': Compass,
  'Military': ShieldAlert,
};

export default function SatellitesSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredSatellites = satellites.filter((sat) => {
    return selectedCategory === 'All' || sat.category === selectedCategory;
  });

  const categories = ['All', 'Communication', 'Navigation', 'Earth Observation', 'Weather', 'Scientific'];

  return (
    <section id="satellites" className="py-24 px-6 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-tight text-white font-display">
            Satellite Fleets & Constellations
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
          <p className="max-w-2xl mx-auto text-slate-400 text-sm md:text-base font-sans">
            Explore India’s high-capacity communications, autonomous navigation (NavIC), weather monitoring, and high-resolution Earth surveillance platforms.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 justify-center p-3 rounded-2xl bg-slate-900/40 border border-slate-800 w-fit mx-auto backdrop-blur">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat] || Sparkles;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white font-bold shadow shadow-blue-600/30'
                    : 'bg-slate-950 text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Satellites Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSatellites.map((sat) => {
              const Icon = categoryIcons[sat.category] || Compass;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={sat.id}
                  className="flex flex-col bg-slate-900/30 border border-slate-800 hover:border-slate-700/80 rounded-2xl overflow-hidden backdrop-blur"
                >
                  {/* Photo with category indicator */}
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={sat.image}
                      alt={sat.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                    <div className="absolute top-4 left-4 px-2.5 py-1 rounded bg-slate-950/80 border border-slate-800/80 text-[10px] font-bold text-sky-400 flex items-center gap-1.5 uppercase tracking-widest backdrop-blur-md">
                      <Icon className="w-3.5 h-3.5 text-sky-400" />
                      <span>{sat.category}</span>
                    </div>

                    <span className={`absolute bottom-4 right-4 px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                      sat.status === 'Active'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {sat.status}
                    </span>
                  </div>

                  {/* Satellite Information */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4 text-left">
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-white leading-tight font-display">
                        {sat.name}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold font-mono">
                        <Calendar className="w-3.5 h-3.5 text-blue-400" />
                        <span>Deployed: {sat.launchDate}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans font-light">
                        {sat.description}
                      </p>
                    </div>

                    {/* Footer Purpose */}
                    <div className="pt-3 border-t border-slate-800/60 flex gap-2 items-start text-xs text-slate-400 font-sans">
                      <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span><strong>Primary Duty:</strong> {sat.purpose}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
