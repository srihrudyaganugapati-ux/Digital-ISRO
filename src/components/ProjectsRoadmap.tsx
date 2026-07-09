import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { currentProjects, roadmap } from '../data/isroHistoryData';
import { Project, RoadmapItem } from '../types';
import { Calendar, Compass, ShieldCheck, Milestone, Star, Target, ArrowUpRight, Flame, ChevronRight, LayoutGrid } from 'lucide-react';

export default function ProjectsRoadmap() {
  const [selectedProject, setSelectedProject] = useState<Project>(currentProjects[0]); // Gaganyaan default

  return (
    <section id="roadmap" className="py-24 px-6 bg-slate-950 border-t border-slate-900 relative">
      {/* Space Background */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Title */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-tight text-white font-display">
            Current Projects & Future Roadmap
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
          <p className="max-w-2xl mx-auto text-slate-400 text-sm md:text-base font-sans">
            Peer into the future of India’s space exploration, showcasing human spaceflight systems, deep interplanetary orbiters, and sovereign space stations.
          </p>
        </div>

        {/* Section 1: Active Space Programs */}
        <div className="space-y-8 text-left">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-900">
            <LayoutGrid className="w-5 h-5 text-blue-400" />
            <h3 className="text-xl font-bold text-white font-display">Active Operational Space Programs</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Project Navigator Cards */}
            <div className="lg:col-span-5 space-y-3">
              {currentProjects.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => setSelectedProject(proj)}
                  className={`p-5 rounded-2xl border w-full text-left flex flex-col justify-between transition-all cursor-pointer relative overflow-hidden ${
                    selectedProject.id === proj.id
                      ? 'bg-gradient-to-br from-blue-950/40 to-slate-900 border-blue-500/50'
                      : 'bg-slate-900/10 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-1.5 w-full">
                    <div className="flex justify-between items-center w-full">
                      <h4 className="font-bold text-white text-base font-display">
                        {proj.name}
                      </h4>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-950 text-sky-400 border border-slate-800">
                        {proj.status}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  {/* Progress Indicator */}
                  <div className="mt-4 space-y-1 w-full">
                    <div className="flex justify-between text-[10px] font-mono text-slate-500">
                      <span>PROJECT INTEGRATION STATUS</span>
                      <span>{proj.progress}% COMPLETE</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-950 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${proj.progress}%` }}
                        transition={{ duration: 0.6 }}
                        className="h-full rounded-full bg-blue-500"
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Selected Project Full dossier */}
            <div className="lg:col-span-7 p-8 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedProject.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {/* Photo & timeline */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="h-44 rounded-xl overflow-hidden border border-slate-800 relative">
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-1">
                        <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500">Project timeline</span>
                        <p className="text-sm font-bold text-white flex items-center gap-2 font-mono">
                          <Calendar className="w-4 h-4 text-blue-400" />
                          <span>Target Launch: {selectedProject.timeline}</span>
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500">Program Classification</span>
                        <span className="px-2.5 py-0.5 inline-block text-[10px] font-bold text-sky-400 bg-sky-500/10 border border-sky-500/20 rounded uppercase">
                          {selectedProject.status} Phase
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Objectives */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 flex items-center gap-1.5 font-display">
                      <Target className="w-4 h-4 text-blue-400" />
                      <span>Primary Program Objectives</span>
                    </h4>
                    <ul className="space-y-1.5">
                      {selectedProject.objectives.map((obj, i) => (
                        <li key={i} className="text-xs text-slate-300 leading-normal flex gap-2.5">
                          <span className="text-blue-400 font-bold">•</span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Latest bulletins */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-800">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 flex items-center gap-1.5 font-display">
                      <Star className="w-4 h-4 text-orange-400 animate-pulse" />
                      <span>Program Bulletins & Progress updates</span>
                    </h4>
                    <div className="space-y-2">
                      {selectedProject.updates.map((update, i) => (
                        <p key={i} className="text-xs text-slate-400 leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                          📢 {update}
                        </p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Section 2: Future Roadmap Timeline */}
        <div className="space-y-8 pt-12 border-t border-slate-900 text-left">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-900">
            <Milestone className="w-5 h-5 text-blue-400" />
            <h3 className="text-xl font-bold text-white font-display">ISRO’s Planetary Horizon & Long-Term Roadmap</h3>
          </div>

          <div className="relative border-l border-blue-500/30 ml-4 md:ml-32 pl-8 md:pl-12 space-y-10">
            {roadmap.map((item, idx) => (
              <div key={item.id} className="relative group">
                {/* Node pin */}
                <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-5 h-5 rounded-full bg-slate-950 border-2 border-blue-500 flex items-center justify-center text-[10px] font-bold text-blue-400 font-mono shadow-md shadow-blue-500/20 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {idx + 1}
                </div>

                {/* Left side year indicator */}
                <div className="hidden md:block absolute -left-44 top-0.5 text-right w-24">
                  <span className="text-lg font-bold font-mono text-blue-400">{item.year}</span>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-600">{item.type}</span>
                </div>

                {/* Content card */}
                <div className="p-5 rounded-xl bg-slate-900/20 border border-slate-800/80 hover:border-slate-700/80 transition-all text-left flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    {/* Mobile year info */}
                    <div className="md:hidden flex items-center gap-2 mb-1.5">
                      <span className="text-sm font-bold text-blue-400">{item.year}</span>
                      <span className="text-[9px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                        {item.type}
                      </span>
                    </div>

                    <h4 className="font-bold text-white text-base flex items-center gap-2 group-hover:text-blue-400 transition-colors font-display">
                      {item.missionName}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed mt-1 font-sans font-light">
                      {item.description}
                    </p>
                  </div>

                  <span className="hidden md:inline-block shrink-0 px-2.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] uppercase font-bold tracking-widest font-mono">
                    {item.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
