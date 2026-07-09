import { useState } from 'react';
import { motion } from 'motion/react';
import { launchVehicles } from '../data/isroHistoryData';
import { LaunchVehicle } from '../types';
import { Sparkles, Activity, ShieldCheck, Milestone, BarChart2, Info, ArrowUpRight } from 'lucide-react';

export default function LaunchVehiclesSection() {
  const [selectedVehicle, setSelectedVehicle] = useState<LaunchVehicle>(launchVehicles[2]); // PSLV default

  return (
    <section id="launch-vehicles" className="py-24 px-6 max-w-7xl mx-auto space-y-16">
      {/* Title */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-tight text-white font-display">
          Launch Vehicles & Rockets
        </h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
        <p className="max-w-2xl mx-auto text-slate-400 text-sm md:text-base font-sans">
          From the basic SLV-3 experimental rocket to the heavy, human-rated LVM3 orbital system, explore the rockets powering India's access to space.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Navigation Vertical Tabs */}
        <div className="lg:col-span-4 space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block mb-2 pl-2">Select Propulsion System</span>
          <div className="flex flex-col gap-2">
            {launchVehicles.map((lv) => (
              <button
                key={lv.id}
                onClick={() => setSelectedVehicle(lv)}
                className={`p-4 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                  selectedVehicle.id === lv.id
                    ? 'bg-gradient-to-r from-blue-950/40 to-slate-900 border-blue-500/50 shadow'
                    : 'bg-slate-900/10 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <h4 className="font-bold text-white text-sm flex items-center gap-2 font-display">
                    <span>{lv.name}</span>
                    {lv.status === 'Active' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    )}
                  </h4>
                  <span className="text-xs text-slate-500">{lv.status} Assembly</span>
                </div>

                <div className="text-right">
                  <span className="block text-xs font-mono text-slate-400 font-bold">{lv.launchesCount}</span>
                  <span className="text-[9px] uppercase tracking-wider text-slate-600">Launches</span>
                </div>
              </button>
            ))}
          </div>

          {/* Sounding rockets note card */}
          <div className="p-5 rounded-xl bg-slate-900/30 border border-slate-800/80 mt-6 text-xs text-slate-400 space-y-2">
            <h5 className="font-bold text-white uppercase tracking-wider flex items-center gap-1 font-display">
              <Activity className="w-4 h-4 text-orange-400" />
              <span>Sounding Rockets (Rohini Series)</span>
            </h5>
            <p className="leading-relaxed font-sans">
              ISRO operates RH-200, RH-300 MK-II, and RH-560 MK-III sounding rockets to probe the upper atmospheric levels and conduct meteorological tests. These simple systems launched TERLS into prominence in 1963.
            </p>
          </div>
        </div>

        {/* Right Side: Rocket Details & Specs */}
        <div className="lg:col-span-8 p-8 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur space-y-8">
          {/* Main Info */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-800/80">
            <div className="space-y-1">
              <h3 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
                <span>{selectedVehicle.name}</span>
                <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded ${
                  selectedVehicle.status === 'Retired'
                    ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                    : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                }`}>
                  {selectedVehicle.status}
                </span>
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-sans font-light">
                {selectedVehicle.description}
              </p>
            </div>
          </div>

          {/* Grid Layout: Photo & Technical Specifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Spec Table */}
            <div className="space-y-4 flex flex-col justify-between">
              <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 flex items-center gap-1 font-display">
                <Milestone className="w-4 h-4" />
                <span>Technical Specifications</span>
              </h4>

              <div className="space-y-2.5">
                {[
                  { label: 'Payload to LEO', val: selectedVehicle.payloadLEO },
                  { label: 'Payload to GTO', val: selectedVehicle.payloadGTO },
                  { label: 'Vehicle Height', val: selectedVehicle.height },
                  { label: 'Lift-off Weight', val: selectedVehicle.liftOffMass },
                  { label: 'Total Propulsion Stages', val: selectedVehicle.stages },
                  { label: 'Successful Flights', val: selectedVehicle.launchesCount },
                  { label: 'Reliability Quotient', val: selectedVehicle.successRate },
                ].map((spec, index) => (
                  <div key={index} className="flex justify-between items-center text-xs py-1.5 border-b border-slate-800/50">
                    <span className="text-slate-500 font-sans">{spec.label}</span>
                    <span className="font-bold text-slate-200 font-mono">{spec.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo / Render */}
            <div className="h-64 rounded-xl overflow-hidden relative border border-slate-800">
              <img
                src={selectedVehicle.image}
                alt={selectedVehicle.name}
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded bg-slate-900/90 backdrop-blur-md border border-slate-800 flex justify-between text-left">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-slate-500">Core Engine</span>
                  <span className="block text-xs font-bold text-white font-mono">{selectedVehicle.specs['Propulsion'] || 'Solid/Liquid Mix'}</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-slate-500">Key Flight</span>
                  <span className="block text-xs font-bold text-blue-400 font-mono">{selectedVehicle.specs['Famous Flight'] || 'GSLV Cryo Test'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Payload Capacity Comparison Chart */}
          <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 flex items-center gap-1.5 font-display">
              <BarChart2 className="w-4 h-4" />
              <span>Comparative Cargo Mass to Orbit (LEO)</span>
            </h4>

            <div className="space-y-4">
              {launchVehicles.map((lv) => {
                const leoNum = parseInt(lv.payloadLEO.replace(/,/g, '')) || 0;
                // Normalize bar widths (max is 10000 kg LEO)
                const pct = Math.min((leoNum / 10000) * 100, 100);

                return (
                  <div key={lv.id} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-300">{lv.name}</span>
                      <span className="font-bold text-slate-400 font-mono">{lv.payloadLEO}</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-900 overflow-hidden flex">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8 }}
                        className={`h-full rounded-full bg-gradient-to-r ${
                          selectedVehicle.id === lv.id
                            ? 'from-blue-500 to-sky-400'
                            : 'from-slate-700 to-slate-500'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
