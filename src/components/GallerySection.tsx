import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { launchVehicles, satellites, scientists, centres, missions } from '../data/isroHistoryData';
import { Maximize2, X, Compass, Image as ImageIcon } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: 'Rockets' | 'Satellites' | 'Launches' | 'Scientists' | 'Spacecraft' | 'Launch Centres';
  image: string;
  desc: string;
}

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  // Compile items from different databases to feed our rich digital museum gallery
  const items: GalleryItem[] = [
    // Rockets
    ...launchVehicles.map((lv) => ({
      id: `r_${lv.id}`,
      title: lv.name,
      category: 'Rockets' as const,
      image: lv.image,
      desc: lv.description,
    })),
    // Satellites
    ...satellites.map((sat) => ({
      id: `s_${sat.id}`,
      title: sat.name,
      category: 'Satellites' as const,
      image: sat.image,
      desc: sat.description,
    })),
    // Scientists
    ...scientists.slice(0, 4).map((sci) => ({
      id: `sci_${sci.id}`,
      title: sci.name,
      category: 'Scientists' as const,
      image: sci.image,
      desc: sci.bio,
    })),
    // Spacecraft
    ...missions.filter((m) => m.category === 'moon' || m.category === 'mars').map((m) => ({
      id: `sp_${m.id}`,
      title: m.name,
      category: 'Spacecraft' as const,
      image: m.image,
      desc: m.results,
    })),
    // Launch Centres
    ...centres.map((c) => ({
      id: `c_${c.id}`,
      title: c.name,
      category: 'Launch Centres' as const,
      image: c.image,
      desc: c.responsibilities.join(' '),
    })),
  ];

  const categories = ['All', 'Rockets', 'Satellites', 'Scientists', 'Spacecraft', 'Launch Centres'];

  const filteredItems = items.filter((item) => activeTab === 'All' || item.category === activeTab);

  return (
    <section id="gallery" className="py-24 px-6 max-w-7xl mx-auto space-y-16">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-tight text-white font-display">
          Media Museum Galleries
        </h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
        <p className="max-w-2xl mx-auto text-slate-400 text-sm md:text-base font-sans">
          Browse our compiled visual archives containing photos of historical scientists, rockets, satellite arrays, and facilities.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 justify-center p-3 rounded-2xl bg-slate-900/40 border border-slate-800 w-fit mx-auto backdrop-blur">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === cat
                ? 'bg-blue-600 text-white font-bold shadow shadow-blue-600/30'
                : 'bg-slate-950 text-slate-400 hover:text-white'
            }`}
          >
            <ImageIcon className="w-4 h-4 shrink-0" />
            <span>{cat}</span>
          </button>
        ))}
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={item.id}
              onClick={() => setLightbox(item)}
              className="group h-72 rounded-2xl overflow-hidden relative border border-slate-800 cursor-pointer shadow-lg"
            >
              {/* Media Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Cover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

              {/* Maximize icon */}
              <div className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 border border-slate-800 text-slate-400 opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>

              {/* Title & category */}
              <div className="absolute bottom-6 left-6 right-6 text-left space-y-1.5">
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-blue-400">
                  {item.category}
                </span>
                <h4 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors leading-tight font-display">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative flex flex-col"
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Huge Image */}
              <div className="h-96 md:h-[480px] w-full relative">
                <img
                  src={lightbox.image}
                  alt={lightbox.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/10 to-transparent" />

                <div className="absolute bottom-6 left-6 text-left space-y-2">
                  <span className="px-2.5 py-1 rounded bg-blue-600 font-mono text-[10px] font-bold tracking-widest text-white uppercase shadow">
                    {lightbox.category} Directory
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-none font-display">
                    {lightbox.title}
                  </h3>
                </div>
              </div>

              {/* Detail Info */}
              <div className="p-8 space-y-4 text-left">
                <p className="text-xs text-slate-300 leading-relaxed font-sans font-light">
                  {lightbox.desc}
                </p>
                <div className="pt-4 border-t border-slate-800/80 flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                  <Compass className="w-4 h-4 text-blue-400 animate-spin-slow" />
                  <span>METADATA DUMP INDEX: {lightbox.id.toUpperCase()}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
