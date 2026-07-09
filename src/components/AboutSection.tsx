import { motion } from 'motion/react';
import { MapPin, User, Users, Coins, Award, Target, Eye, Calendar, ArrowUpRight } from 'lucide-react';

interface AboutSectionProps {
  onTimelineClick: () => void;
}

export default function AboutSection({ onTimelineClick }: AboutSectionProps) {
  const stats = [
    { icon: MapPin, label: 'Headquarters', value: 'Bengaluru, India', color: 'text-sky-400 border-sky-400/20 bg-sky-950/20' },
    { icon: User, label: 'Current Chairman', value: 'Shri S. Somanath', color: 'text-blue-400 border-blue-400/20 bg-blue-950/20' },
    { icon: Users, label: 'Workforce', value: '17,000+ Personnel', color: 'text-purple-400 border-purple-400/20 bg-purple-950/20' },
    { icon: Coins, label: 'Approx Annual Budget', value: '₹13,000 Crore (~$1.6B)', color: 'text-emerald-400 border-emerald-400/20 bg-emerald-950/20' },
  ];

  const milestones = [
    { year: '1962', title: 'INCOSPAR Formed', desc: 'Dr. Vikram Sarabhai initiates India\'s space research under DAE.' },
    { year: '1969', title: 'ISRO Established', desc: 'Born on Independence Day (August 15) to centralize space projects.' },
    { year: '1975', title: 'First Satellite', desc: 'Aryabhata successfully fabricated and launched into space.' },
    { year: '1980', title: 'First Local Launch', desc: 'SLV-3 deploys Rohini RS-1 satellite into Low Earth Orbit.' },
    { year: '1993', title: 'Vikas Engine (PSLV)', desc: 'First flight of Polar Satellite Launch Vehicle, the future Workhorse.' },
    { year: '2008', title: 'Lunar Breakthrough', desc: 'Chandrayaan-1 discovers water molecules on the Moon.' },
    { year: '2014', title: 'Mars Orbit (MOM)', desc: 'First nation to enter Mars orbit on the maiden attempt.' },
    { year: '2023', title: 'Lunar South Pole', desc: 'Chandrayaan-3 successfully lands, marking a global first.' },
  ];

  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto space-y-16">
      {/* Heading Block */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-tight">
          About ISRO
        </h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
        <p className="max-w-2xl mx-auto text-slate-400 font-sans text-sm md:text-base">
          Tracing the journey of a humble sounding rocket launched from a fishing village to becoming one of the world's premier elite space agencies.
        </p>
      </div>

      {/* Grid: Description & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Side: General Info */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-8 p-8 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <Award className="w-6 h-6 text-blue-400" />
              <span>The Spirit of Indian Space Exploration</span>
            </h3>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base">
              The Indian Space Research Organisation is the national space agency of India. Operating under the Department of Space (DoS), ISRO stands as a global leader in highly cost-efficient, high-impact space missions.
            </p>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base">
              By designing its own launch systems, cryogenic engines, and satellites indigenously, ISRO has bypassed international embargos to achieve self-reliance and complete technological independence.
            </p>
          </div>

          {/* Vision & Mission Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-slate-950 border border-slate-800/80 hover:border-blue-500/30 transition-all space-y-2">
              <div className="flex items-center gap-2 text-blue-400 font-semibold text-sm">
                <Eye className="w-4 h-4" />
                <span>Our Vision</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Harness space technology for national development, while pursuing space science research and planetary exploration.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-950 border border-slate-800/80 hover:border-sky-500/30 transition-all space-y-2">
              <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm">
                <Target className="w-4 h-4" />
                <span>Our Mission</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Design and develop launch vehicles and satellites for earth observation, communication, navigation, and deep space exploration.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Bento Box Stats */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4, border: '1px solid rgba(59, 130, 246, 0.4)' }}
                className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur flex flex-col justify-between"
              >
                <div className={`p-3 rounded-xl border w-fit ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="mt-8 space-y-1">
                  <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">{stat.label}</span>
                  <p className="text-lg font-bold text-white leading-tight">{stat.value}</p>
                </div>
              </motion.div>
            );
          })}

          {/* Mini-Achievement Highlight Card */}
          <div className="col-span-1 sm:col-span-2 p-6 rounded-2xl bg-gradient-to-br from-blue-900/20 to-slate-900/10 border border-blue-500/20 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl" />
            <div className="space-y-2">
              <span className="text-[10px] text-blue-400 uppercase tracking-widest font-semibold">Global Landmark</span>
              <p className="text-xl font-bold text-white">First to Lunar South Pole</p>
              <p className="text-xs text-slate-400">
                In 2023, Chandrayaan-3 soft-landed successfully where no space agency had gone before, confirming crucial water ice traces.
              </p>
            </div>
            <button
              onClick={onTimelineClick}
              className="mt-4 flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 font-semibold transition-colors text-left cursor-pointer group animate-pulse"
            >
              <span>View complete timeline history</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal mini timeline tracker */}
      <div className="p-8 rounded-2xl bg-slate-900/30 border border-slate-800 backdrop-blur overflow-x-auto">
        <h4 className="text-sm font-semibold uppercase tracking-widest text-slate-500 mb-8 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-sky-400" />
          <span>Quick Epoch Timeline</span>
        </h4>
        <div className="flex gap-8 min-w-[800px] relative pb-4">
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-slate-800 z-0" />
          {milestones.map((milestone, idx) => (
            <div key={idx} className="flex-1 space-y-3 relative z-10">
              <div className="w-8 h-8 rounded-full bg-slate-950 border-2 border-blue-500 flex items-center justify-center text-[10px] font-bold text-blue-400 font-mono shadow-md shadow-blue-500/20">
                {idx + 1}
              </div>
              <div>
                <span className="text-xs font-bold text-slate-500 font-mono">{milestone.year}</span>
                <h5 className="text-sm font-bold text-white">{milestone.title}</h5>
                <p className="text-xs text-slate-400 leading-normal mt-1">{milestone.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
