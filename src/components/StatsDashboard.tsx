import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Globe, Target, Compass, Award, ShieldAlert, Rocket } from 'lucide-react';

interface Stats {
  totalSatellites: number;
  successfulMissions: number;
  activeSatellites: number;
  launchVehiclesCount: number;
  internationalCustomers: number;
  totalLaunches: number;
}

const defaultStats: Stats = {
  totalSatellites: 502,
  successfulMissions: 124,
  activeSatellites: 54,
  launchVehiclesCount: 6,
  internationalCustomers: 432,
  totalLaunches: 96
};

// Animated counter hook / helper component
function AnimatedNumber({ value }: { value: number }) {
  const [current, setCurrent] = useState<number>(Math.floor(value * 0.7));

  useEffect(() => {
    let start = current;
    const end = value;
    if (start === end) return;

    const totalDuration = 1500; // ms
    const increment = (end - start) / (totalDuration / 30);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCurrent(end);
        clearInterval(timer);
      } else {
        setCurrent(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [value]);

  return <>{current.toLocaleString()}</>;
}

export default function StatsDashboard() {
  const [stats, setStats] = useState<Stats>(defaultStats);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/stats');
        if (res.ok) {
          const data = await res.json();
          // Verify fields exist
          if (data && data.totalSatellites) {
            setStats(data);
          }
        }
      } catch (e) {
        console.error('Error fetching live stats:', e);
      } finally {
        setIsLoading(false);
      }
    }
    fetchStats();
  }, []);

  const cards = [
    { label: 'Cumulative Launches', value: stats.totalLaunches, icon: Rocket, color: 'text-sky-400 border-sky-500/10' },
    { label: 'Domestic & Foreign Satellites', value: stats.totalSatellites, icon: Globe, color: 'text-blue-400 border-blue-500/10' },
    { label: 'Successful Spacecraft', value: stats.successfulMissions, icon: Target, color: 'text-emerald-400 border-emerald-500/10' },
    { label: 'Active Orbits Today', value: stats.activeSatellites, icon: Compass, color: 'text-purple-400 border-purple-500/10' },
    { label: 'Foreign Customers', value: stats.internationalCustomers, icon: Award, color: 'text-orange-400 border-orange-500/10' },
    { label: 'Launch Vehicle Series', value: stats.launchVehiclesCount, icon: ShieldAlert, color: 'text-red-400 border-red-500/10' },
  ];

  return (
    <section className="py-16 px-6 bg-slate-900/30 border-t border-slate-900">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Title */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-4 border-b border-slate-800">
          <div className="space-y-1 text-left">
            <span className="text-[10px] uppercase font-bold tracking-widest text-blue-400 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>ISRO Telemetry Node</span>
            </span>
            <h3 className="text-2xl font-bold text-white">Agency Core Statistics Dashboard</h3>
          </div>
          <div className="text-xs text-slate-500 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{isLoading ? 'Retrieving live telemetry...' : 'Live Synced'}</span>
          </div>
        </div>

        {/* Counters Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -4, backgroundColor: 'rgba(15, 23, 42, 0.6)' }}
                className={`p-6 rounded-2xl border bg-slate-900/40 backdrop-blur text-center flex flex-col justify-between items-center relative overflow-hidden ${card.color}`}
              >
                <div className="p-3 rounded-full bg-slate-950 border border-slate-800/80 mb-4 text-slate-400">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-widest text-slate-500 font-semibold font-sans">
                    {card.label}
                  </span>
                  <span className="block text-3xl font-extrabold text-white font-mono leading-none tracking-tight">
                    <AnimatedNumber value={card.value} />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
