import { motion } from 'motion/react';
import { Compass, Globe, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick: () => void;
  lastUpdated: string;
}

export default function HeroSection({ onExploreClick, lastUpdated }: HeroSectionProps) {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-slate-950 text-white">
      {/* Background Image with Layered Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop"
          alt="Earth and outer space"
          className="w-full h-full object-cover opacity-60 scale-105 filter brightness-75 select-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/80 to-slate-950 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-slate-950 z-10 opacity-70" />
      </div>

      {/* Floating Star Particles Effect (CSS only) */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-ping" />
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse duration-1000" />
        <div className="absolute bottom-1/4 left-1/2 w-1 h-1 bg-blue-200 rounded-full animate-pulse duration-700" />
        <div className="absolute top-1/2 right-1/3 w-0.5 h-0.5 bg-white rounded-full animate-ping duration-1500" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="space-y-6"
        >
          {/* Logo Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-blue-500/30 text-blue-400 text-xs font-semibold backdrop-blur-md uppercase tracking-widest shadow-lg shadow-blue-500/10">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Digital Museum & Archive</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight font-sans">
            Indian Space Research
            <span className="block mt-2 bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent font-display font-extrabold">
              Organisation (ISRO)
            </span>
          </h1>

          {/* Subtitle / Vision */}
          <p className="max-w-3xl mx-auto text-base sm:text-xl text-slate-300 leading-relaxed font-sans font-light">
            "Harness space technology for national development, while pursuing space science research and planetary exploration."
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-6">
            <motion.button
              onClick={onExploreClick}
              whileHover={{ scale: 1.05, shadow: '0 0 20px rgba(59, 130, 246, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-br from-blue-600 to-indigo-800 hover:from-blue-500 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center gap-2 text-base cursor-pointer border border-white/15"
            >
              <Compass className="w-5 h-5 animate-spin-slow" />
              <span>Explore History</span>
            </motion.button>

            <div className="text-xs text-slate-400 flex items-center gap-2 px-4 py-2 rounded-md bg-slate-900/50 backdrop-blur border border-slate-800">
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span>Last Synchronized: <strong>{lastUpdated}</strong></span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 animate-bounce opacity-70">
        <span className="text-[10px] text-slate-400 tracking-widest uppercase font-mono">Scroll to Orbit</span>
        <div className="w-5 h-9 rounded-full border-2 border-slate-500 flex justify-center p-1">
          <div className="w-1 h-2 bg-blue-400 rounded-full animate-scroll" />
        </div>
      </div>
    </section>
  );
}
