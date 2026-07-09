import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Search, Sparkles, Milestone, ArrowRight, BookOpen } from 'lucide-react';

interface TimelineEvent {
  year: string;
  decade: string;
  title: string;
  category: 'Launcher' | 'Satellite' | 'Spacecraft' | 'Foundation' | 'Interplanetary';
  desc: string;
  details: string;
  highlight?: boolean;
}

const timelineEvents: TimelineEvent[] = [
  {
    year: '1962',
    decade: '1960s',
    title: 'INCOSPAR Formed',
    category: 'Foundation',
    desc: 'Indian National Committee for Space Research set up.',
    details: 'Spearheaded by Dr. Vikram Sarabhai, India took its very first step into space sciences, establishing the Thumba Equatorial Rocket Launching Station (TERLS) in Thiruvananthapuram, Kerala, near the magnetic equator.',
    highlight: true,
  },
  {
    year: '1963',
    decade: '1960s',
    title: 'First Sounding Rocket',
    category: 'Launcher',
    desc: 'Nike-Apache rocket launched from Thumba.',
    details: 'The rocket parts were famously transported on a bicycle and a bullock cart to the launchpad. This humble beginning set the core foundations of Indian aerospace engineering.',
  },
  {
    year: '1969',
    decade: '1960s',
    title: 'ISRO Born',
    category: 'Foundation',
    desc: 'Indian Space Research Organisation formed.',
    details: 'Formed on August 15, 1969 under the Department of Atomic Energy, replacing INCOSPAR to formalize and centralize India\'s expanding space visions.',
    highlight: true,
  },
  {
    year: '1975',
    decade: '1970s',
    title: 'Aryabhata Enters Orbit',
    category: 'Satellite',
    desc: 'India\'s historic first-ever satellite launched.',
    details: 'Built entirely indigenously in India, Aryabhata studied astronomy and solar physics. It was launched via a Soviet rocket, cementing a key international partnership.',
    highlight: true,
  },
  {
    year: '1979',
    decade: '1970s',
    title: 'SLV-3 First Launch',
    category: 'Launcher',
    desc: 'India\'s first experimental satellite launch vehicle flight.',
    details: 'Although the maiden flight had a valve malfunction, it tested critical solid booster structures, giving Dr. Abdul Kalam\'s team invaluable operational telemetry data.',
  },
  {
    year: '1980',
    decade: '1980s',
    title: 'Rohini Deployment',
    category: 'Satellite',
    desc: 'First successful indigenous orbital launch.',
    details: 'The SLV-3 launcher placed Rohini RS-1 into Low Earth Orbit, making India the 8th country to possess independent satellite-launch capability.',
    highlight: true,
  },
  {
    year: '1984',
    decade: '1980s',
    title: 'First Indian in Space',
    category: 'Foundation',
    desc: 'Squadron Leader Rakesh Sharma orbits Earth.',
    details: 'Sharma spent 8 days aboard Soviet space station Salyut 7. When asked by PM Indira Gandhi how India looked from space, he famously replied, "Saare Jahan Se Achcha" (Better than the entire world).',
    highlight: true,
  },
  {
    year: '1992',
    decade: '1990s',
    title: 'ASLV Operationalized',
    category: 'Launcher',
    desc: 'Augmented Satellite Launch Vehicle successfully deployed.',
    details: 'ASLV tested strap-on solid booster technology, crucial closed-loop guidance software, and expanded payloads to 150kg.',
  },
  {
    year: '1994',
    decade: '1990s',
    title: 'PSLV First Success',
    category: 'Launcher',
    desc: 'The Polar Satellite Launch Vehicle goes operational.',
    details: 'Successfully launched IRS-P2 satellite, opening the golden era of the PSLV, which would eventually become the legendary "Workhorse of ISRO".',
  },
  {
    year: '2001',
    decade: '2000s',
    title: 'GSLV Maiden Launch',
    category: 'Launcher',
    desc: 'Geosynchronous Satellite Launch Vehicle takes flight.',
    details: 'Designed to place heavy telecommunication payloads into high GTO orbits, breaking free from dependence on heavy foreign commercial launchers.',
  },
  {
    year: '2008',
    decade: '2000s',
    title: 'Chandrayaan-1 Moon Mission',
    category: 'Spacecraft',
    desc: 'Maiden lunar probe discovers water molecules.',
    details: 'The spacecraft orbited the Moon and confirmed the existence of water molecules (hydroxyl groups) on the lunar surface, rewriting textbooks globally.',
    highlight: true,
  },
  {
    year: '2014',
    decade: '2010s',
    title: 'Mangalyaan Reaches Mars',
    category: 'Spacecraft',
    desc: 'First Asian nation to enter Martian orbit on first try.',
    details: 'The Mars Orbiter Mission (MOM) entered orbit on an extremely slim $74M budget. Paved the way for supreme global respect for ISRO\'s efficiency.',
    highlight: true,
  },
  {
    year: '2017',
    decade: '2010s',
    title: 'World Record 104 Satellites',
    category: 'Satellite',
    desc: 'Single PSLV-C37 launches 104 satellites.',
    details: 'Demolished the previous world records by launching 104 spacecraft simultaneously into precise sun-synchronous orbits.',
  },
  {
    year: '2019',
    decade: '2010s',
    title: 'Chandrayaan-2 Launch',
    category: 'Spacecraft',
    desc: 'Orbiter successfully captures high-res lunar scans.',
    details: 'Although the Vikram Lander crash-landed, the Orbiter successfully entered and operated in lunar orbit, providing vital 3D terrain mapping.',
  },
  {
    year: '2023',
    decade: '2020s',
    title: 'Chandrayaan-3 Landing',
    category: 'Spacecraft',
    desc: 'First nation to land at the Lunar South Pole.',
    details: 'Soft-landed the Vikram lander and Pragyan rover near the uncharted South Pole, confirming sulphur elements and soil parameters.',
    highlight: true,
  },
  {
    year: '2024',
    decade: '2020s',
    title: 'Aditya-L1 Halo Orbit',
    category: 'Spacecraft',
    desc: 'Indian Solar Observatory reaches L1 Point.',
    details: 'Placed a scientific solar telescope 1.5 million km from Earth to continuously study solar coronal physics and extreme space weather.',
  }
];

export default function TimelineSection() {
  const [selectedDecade, setSelectedDecade] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const decades = ['All', '1960s', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s'];

  const filteredEvents = timelineEvents.filter((evt) => {
    const matchesDecade = selectedDecade === 'All' || evt.decade === selectedDecade;
    const matchesSearch =
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.year.includes(searchQuery);
    return matchesDecade && matchesSearch;
  });

  return (
    <section id="timeline" className="py-24 px-6 bg-slate-950 border-t border-slate-900 relative">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Title Block */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white font-display">
            Interactive Historical Timeline
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
          <p className="max-w-2xl mx-auto text-slate-400 text-sm md:text-base font-sans">
            Browse through the iconic steps, milestones, and breakthroughs that defined India's voyage into the cosmos.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between p-4 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur">
          {/* Decade tabs */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {decades.map((dec) => (
              <button
                key={dec}
                onClick={() => setSelectedDecade(dec)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedDecade === dec
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 font-bold'
                    : 'bg-slate-950/80 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {dec}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search historical events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950/80 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Timeline Line & Events */}
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-32 pl-8 md:pl-12 space-y-12">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((evt, idx) => {
              const isHighlight = evt.highlight;
              return (
                <motion.div
                  key={evt.year + evt.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="relative group"
                >
                  {/* Timeline bullet */}
                  <div
                    className={`absolute -left-[41px] md:-left-[57px] top-1.5 w-6 h-6 rounded-full border-4 flex items-center justify-center transition-all ${
                      isHighlight
                        ? 'bg-blue-600 border-slate-950 shadow-md shadow-blue-500/50 scale-110'
                        : 'bg-slate-950 border-slate-800 group-hover:border-blue-500'
                    }`}
                  >
                    {isHighlight && <Sparkles className="w-2.5 h-2.5 text-white" />}
                  </div>

                  {/* Desktop Year block on left margin */}
                  <div className="hidden md:block absolute -left-44 top-1 text-right w-24">
                    <span className="text-xl font-bold font-mono text-slate-500 group-hover:text-blue-400 transition-colors">
                      {evt.year}
                    </span>
                    <span className="block text-[10px] uppercase tracking-widest text-slate-600">
                      {evt.category}
                    </span>
                  </div>

                  {/* Event Card */}
                  <div
                    onClick={() => setActiveCard(activeCard === evt.title ? null : evt.title)}
                    className={`p-6 rounded-2xl border transition-all cursor-pointer text-left backdrop-blur-md relative overflow-hidden ${
                      isHighlight
                        ? 'bg-gradient-to-r from-blue-950/40 via-slate-900/50 to-slate-900/40 border-blue-500/20 shadow-md shadow-blue-500/5'
                        : 'bg-slate-900/20 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {/* Mobile year tag */}
                    <div className="md:hidden flex items-center justify-between mb-2">
                      <span className="text-lg font-bold font-mono text-blue-400">
                        {evt.year}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400 uppercase tracking-wider">
                        {evt.category}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-start justify-between">
                        <h4 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors flex items-center gap-2 font-display">
                          <span>{evt.title}</span>
                          {isHighlight && (
                            <span className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-md text-[9px] font-bold uppercase tracking-wider">
                              Major Landmark
                            </span>
                          )}
                        </h4>
                        <div className="p-1 rounded-full bg-slate-800/80 text-slate-400 group-hover:text-white transition-all">
                          <BookOpen className="w-4 h-4" />
                        </div>
                      </div>

                      <p className="text-sm text-slate-300 leading-relaxed font-sans font-light">
                        {evt.desc}
                      </p>

                      {/* Expanded description on tap */}
                      {activeCard === evt.title && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="pt-4 border-t border-slate-800/80 mt-4 text-xs text-slate-400 leading-relaxed space-y-2"
                        >
                          <p className="font-sans font-normal">{evt.details}</p>
                          <div className="flex items-center gap-1.5 text-blue-400 font-semibold mt-2">
                            <Milestone className="w-3.5 h-3.5" />
                            <span>Exploration Sector: {evt.category}</span>
                          </div>
                        </motion.div>
                      )}

                      {activeCard !== evt.title && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-400 group-hover:text-blue-300 transition-colors mt-2">
                          <span>Read full historical context</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredEvents.length === 0 && (
            <div className="py-12 text-center text-slate-500 text-sm">
              No space exploration milestones found matching the filters.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
