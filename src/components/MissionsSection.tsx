import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { missions } from '../data/isroHistoryData';
import { Mission } from '../types';
import { Search, Info, HelpCircle, CheckCircle, Flame, Calendar, Link as LinkIcon, Compass, Sparkles, Scale, RefreshCw, X } from 'lucide-react';

export default function MissionsSection() {
  const [selectedDecade, setSelectedDecade] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeMission, setActiveMission] = useState<Mission | null>(null);

  // For Mission Comparison Tool
  const [compareList, setCompareList] = useState<Mission[]>([]);
  const [showComparison, setShowComparison] = useState<boolean>(false);

  const decades = ['All', '1970-1980', '1990-2000', '2000-2010', '2010-2020', '2020-2030'];
  const categories = ['All', 'moon', 'mars', 'sun', 'satellite', 'scientific'];

  const filteredMissions = missions.filter((m) => {
    const matchesDecade = selectedDecade === 'All' || m.decade === selectedDecade;
    const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.rocket.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.results.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDecade && matchesCategory && matchesSearch;
  });

  const toggleCompare = (mission: Mission) => {
    if (compareList.find((item) => item.id === mission.id)) {
      setCompareList(compareList.filter((item) => item.id !== mission.id));
    } else {
      if (compareList.length >= 2) {
        // Replace second
        setCompareList([compareList[0], mission]);
      } else {
        setCompareList([...compareList, mission]);
      }
    }
  };

  const clearComparison = () => {
    setCompareList([]);
    setShowComparison(false);
  };

  return (
    <section id="missions" className="py-24 px-6 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-tight text-white font-display">
            Complete Mission Archive
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
          <p className="max-w-2xl mx-auto text-slate-400 text-sm md:text-base font-sans">
            Explore the landmark space, lunar, solar, and interplanetary expeditions of the Indian space program.
          </p>
        </div>

        {/* Toolbar & Filters */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search missions, rockets, results..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            {/* Quick stats / compare launcher */}
            {compareList.length > 0 && (
              <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                <span className="text-xs text-blue-400 font-semibold animate-pulse font-mono">
                  {compareList.length} of 2 Selected for Comparison
                </span>
                <button
                  onClick={() => setShowComparison(true)}
                  disabled={compareList.length < 2}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    compareList.length === 2
                      ? 'bg-blue-600 text-white shadow shadow-blue-500/20'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Compare Missions</span>
                </button>
                <button onClick={clearComparison} className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-800/80">
            {/* Decade filters */}
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Launch Epoch</span>
              <div className="flex flex-wrap gap-1.5">
                {decades.map((dec) => (
                  <button
                    key={dec}
                    onClick={() => setSelectedDecade(dec)}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all cursor-pointer ${
                      selectedDecade === dec
                        ? 'bg-blue-600 text-white font-bold'
                        : 'bg-slate-950 text-slate-400 hover:text-white'
                    }`}
                  >
                    {dec === 'All' ? 'All Decades' : dec}
                  </button>
                ))}
              </div>
            </div>

            {/* Category filters */}
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Mission Class</span>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-blue-600 text-white font-bold'
                        : 'bg-slate-950 text-slate-400 hover:text-white'
                    }`}
                  >
                    {cat === 'All' ? 'All Classes' : cat.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mission Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMissions.map((mission) => {
            const isCompared = compareList.some((item) => item.id === mission.id);
            return (
              <motion.div
                key={mission.id}
                whileHover={{ y: -4 }}
                className="flex flex-col bg-slate-900/40 border border-slate-800 hover:border-slate-700/80 rounded-2xl overflow-hidden backdrop-blur relative group"
              >
                {/* Floating Category tag */}
                <span className="absolute top-4 left-4 z-10 px-2.5 py-0.5 rounded-full bg-slate-950/80 border border-slate-800 text-[10px] font-bold text-sky-400 uppercase tracking-widest backdrop-blur shadow">
                  {mission.category}
                </span>

                {/* Top image */}
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={mission.image}
                    alt={mission.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
                </div>

                {/* Main details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold text-white leading-tight group-hover:text-blue-400 transition-colors font-display">
                        {mission.name}
                      </h3>
                      <button
                        onClick={() => toggleCompare(mission)}
                        className={`p-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer transition-all ${
                          isCompared
                            ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                        title="Add to Comparison"
                      >
                        <Scale className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex gap-4 text-xs text-slate-500 font-semibold font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-blue-400" />
                        {mission.launchDate}
                      </span>
                      <span>🚀 {mission.rocket}</span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-sans line-clamp-3">
                      {mission.results}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <button
                      onClick={() => setActiveMission(mission)}
                      className="text-xs text-blue-400 font-bold hover:text-blue-300 flex items-center gap-1 cursor-pointer"
                    >
                      <Info className="w-4 h-4" />
                      <span>Detailed Dossier</span>
                    </button>

                    {mission.link && (
                      <a
                        href={mission.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-500 hover:text-white transition-colors"
                        title="Official Reference"
                      >
                        <LinkIcon className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {filteredMissions.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500 text-sm">
              No space missions found matching the search criteria.
            </div>
          )}
        </div>
      </div>

      {/* Dossier Detail Modal */}
      <AnimatePresence>
        {activeMission && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden relative shadow-2xl"
            >
              <button
                onClick={() => setActiveMission(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="h-56 relative">
                <img
                  src={activeMission.image}
                  alt={activeMission.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                <div className="absolute bottom-6 left-6 space-y-1">
                  <span className="px-2.5 py-1 rounded bg-blue-600 font-mono text-[10px] font-bold tracking-widest text-white uppercase">
                    {activeMission.category} Class
                  </span>
                  <h3 className="text-2xl font-bold text-white font-display">{activeMission.name}</h3>
                </div>
              </div>

              <div className="p-8 space-y-6 max-h-[50vh] overflow-y-auto">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-400">
                  <div>
                    <span className="text-slate-600">Launch Date:</span> {activeMission.launchDate}
                  </div>
                  <div>
                    <span className="text-slate-600">Rocket Used:</span> {activeMission.rocket}
                  </div>
                </div>

                {/* Objectives */}
                <div className="space-y-2 text-left">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 font-display">Core Objectives</h4>
                  <ul className="space-y-1.5">
                    {activeMission.objectives.map((obj, i) => (
                      <li key={i} className="text-xs text-slate-300 leading-normal flex gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Results */}
                <div className="space-y-2 text-left">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 font-display">Mission Results</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{activeMission.results}</p>
                </div>

                {/* Facts */}
                <div className="space-y-2 text-left">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 font-display">Interesting Facts</h4>
                  <ul className="space-y-1.5">
                    {activeMission.facts.map((fact, i) => (
                      <li key={i} className="text-xs text-slate-400 leading-normal flex gap-2">
                        <Flame className="w-4 h-4 text-orange-400 shrink-0 mt-0.5 animate-pulse" />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 border-t border-slate-800/80 bg-slate-950 flex justify-end gap-3 rounded-b-3xl">
                {activeMission.link && (
                  <a
                    href={activeMission.link}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-lg border border-slate-800 text-slate-300 hover:text-white transition-colors text-xs flex items-center gap-1.5"
                  >
                    <LinkIcon className="w-3.5 h-3.5" />
                    <span>Official Web Dossier</span>
                  </a>
                )}
                <button
                  onClick={() => setActiveMission(null)}
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  Close Dossier
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Comparison Drawer / Modal Overlay */}
      <AnimatePresence>
        {showComparison && compareList.length === 2 && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="p-6 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Scale className="w-5 h-5 text-blue-400 animate-pulse" />
                  <h3 className="text-lg font-bold text-white font-display">Mission Comparison Panel</h3>
                </div>
                <button
                  onClick={() => setShowComparison(false)}
                  className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Side-by-Side Grid */}
              <div className="p-8 grid grid-cols-2 gap-8 overflow-y-auto divide-x divide-slate-800/80">
                {compareList.map((m, idx) => (
                  <div key={m.id} className={`space-y-6 text-left ${idx === 1 ? 'pl-8' : ''}`}>
                    <div className="h-32 rounded-xl overflow-hidden relative">
                      <img src={m.image} alt={m.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                      <span className="absolute bottom-3 left-3 text-lg font-bold text-white leading-tight font-display">{m.name}</span>
                    </div>

                    {/* Launch Date */}
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block mb-1">Launch Date</span>
                      <p className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-blue-400" />
                        {m.launchDate}
                      </p>
                    </div>

                    {/* Launcher */}
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block mb-1">Rocket Assembly</span>
                      <p className="text-xs font-semibold text-slate-300">🚀 {m.rocket}</p>
                    </div>

                    {/* Objectives */}
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block mb-2">Objectives</span>
                      <ul className="space-y-1.5">
                        {m.objectives.map((obj, i) => (
                          <li key={i} className="text-xs text-slate-400 leading-normal flex gap-1.5">
                            <span className="text-blue-400 font-bold shrink-0">•</span>
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Results */}
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block mb-1">Results & Discoveries</span>
                      <p className="text-xs text-slate-300 leading-relaxed">{m.results}</p>
                    </div>

                    {/* Facts */}
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block mb-2">Key Fact</span>
                      <p className="text-xs text-amber-400 bg-amber-400/5 border border-amber-400/10 p-3 rounded-lg leading-relaxed">
                        ✨ {m.facts[0]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions Footer */}
              <div className="p-6 border-t border-slate-800 bg-slate-950 flex justify-between items-center rounded-b-3xl">
                <button
                  onClick={clearComparison}
                  className="text-xs text-slate-500 hover:text-white font-bold transition-all flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Clear Comparison Selection</span>
                </button>
                <button
                  onClick={() => setShowComparison(false)}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs transition-all cursor-pointer"
                >
                  Close Comparison
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
