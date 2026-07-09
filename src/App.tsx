import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TimelineSection from './components/TimelineSection';
import ScientistsSection from './components/ScientistsSection';
import MissionsSection from './components/MissionsSection';
import LaunchVehiclesSection from './components/LaunchVehiclesSection';
import SatellitesSection from './components/SatellitesSection';
import CentresSection from './components/CentresSection';
import ProjectsRoadmap from './components/ProjectsRoadmap';
import StatsDashboard from './components/StatsDashboard';
import GallerySection from './components/GallerySection';
import InteractiveFeatures from './components/InteractiveFeatures';
import NewsSection from './components/NewsSection';
import { Compass, Globe, Info, ArrowUp, Link as LinkIcon, Sparkles } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'timeline', label: 'History' },
    { id: 'scientists', label: 'Scientists' },
    { id: 'missions', label: 'Missions' },
    { id: 'launch-vehicles', label: 'Rockets' },
    { id: 'satellites', label: 'Satellites' },
    { id: 'centres', label: 'Hubs' },
    { id: 'roadmap', label: 'Roadmap' },
    { id: 'gallery', label: 'Museum' },
    { id: 'interactive', label: 'Interactive' },
  ];

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('home');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white font-sans antialiased relative">
      {/* Header / Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-900/60 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo Brand */}
          <div
            onClick={scrollToTop}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="p-1.5 rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <h1 className="text-sm font-black tracking-wider text-white font-display uppercase leading-none">
                ISRO
              </h1>
              <span className="text-[9px] text-slate-500 tracking-widest font-bold uppercase block mt-0.5">
                Digital Museum
              </span>
            </div>
          </div>

          {/* Desktop Navigation Link Tabs */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                  activeSection === item.id
                    ? 'bg-blue-600/10 text-blue-400 border border-blue-500/25 font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Dynamic Sync badge on right side */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="hidden sm:inline">Telemetry Grid Online</span>
            <span className="sm:hidden">Online</span>
          </div>
        </div>
      </header>

      {/* Hero Landing */}
      <HeroSection onExploreClick={() => handleScrollTo('about')} lastUpdated="July 2026" />

      {/* Main Museum Body Sections */}
      <main className="space-y-4">
        {/* About ISRO */}
        <AboutSection onTimelineClick={() => handleScrollTo('timeline')} />

        {/* Live dynamic telemetry dashboard stats */}
        <StatsDashboard />

        {/* Dynamic AI-grounded news updates */}
        <NewsSection />

        {/* Historical Timeline */}
        <TimelineSection />

        {/* Scientist directory */}
        <ScientistsSection />

        {/* Space missions archive */}
        <MissionsSection />

        {/* Launch vehicle rockets section */}
        <LaunchVehiclesSection />

        {/* Satellite constellation rosters */}
        <SatellitesSection />

        {/* Space Hub facilities map locator */}
        <CentresSection />

        {/* Future roadmap & bas projects */}
        <ProjectsRoadmap />

        {/* Interactive Galleries */}
        <GallerySection />

        {/* Active quizzes and tribute wall */}
        <InteractiveFeatures />
      </main>

      {/* Footer / Educational references */}
      <footer className="bg-slate-950 border-t border-slate-900/60 py-16 px-6 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-left">
          {/* Brand */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400">
                <Compass className="w-5 h-5" />
              </div>
              <h2 className="text-base font-black tracking-wider text-white font-display uppercase leading-none">
                ISRO Space Digital Museum
              </h2>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-sans font-light">
              This interactive archive compiles official materials, parameters, timelines, and personnel bios of the Indian Space Research Organisation. Synchronized via real-time telemetry pipelines.
            </p>
          </div>

          {/* Quick links map */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Quick Navigation</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleScrollTo(item.id)}
                  className="hover:text-white transition-colors cursor-pointer text-left block py-0.5"
                >
                  • {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Official educational references */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Official Educational References</h4>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'ISRO Official Website', url: 'https://www.isro.gov.in/' },
                { label: 'Department of Space, India', url: 'https://www.dos.gov.in/' },
                { label: 'ISRO Wikipedia Article', url: 'https://en.wikipedia.org/wiki/Indian_Space_Research_Organisation' },
                { label: 'Chandrayaan-3 Mission Profile', url: 'https://www.isro.gov.in/Chandrayaan3.html' },
              ].map((ref, idx) => (
                <li key={idx}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-semibold transition-colors"
                  >
                    <LinkIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>{ref.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar & scroll up button */}
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-900/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-slate-600 font-mono">
            © 2026 DIGITAL MUSEUM & ARCHIVE PROJECT. HARNESSING SPACE SECURELY.
          </p>

          <button
            onClick={scrollToTop}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:text-blue-400 hover:border-blue-500/40 flex items-center gap-2 cursor-pointer transition-all shadow-md"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Return to Orbit</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
