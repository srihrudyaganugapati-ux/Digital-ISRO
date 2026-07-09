import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Newspaper, Calendar, ArrowUpRight, Sparkles, RefreshCw } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  date: string;
  snippet: string;
  url: string;
}

export default function NewsSection() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  async function fetchNews() {
    setIsLoading(true);
    try {
      const res = await fetch('/api/news');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setNews(data);
        }
      }
    } catch (e) {
      console.error('Error fetching live ISRO news:', e);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <section id="news" className="py-24 px-6 max-w-7xl mx-auto space-y-16">
      {/* Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-4 border-b border-slate-800">
        <div className="space-y-1 text-left">
          <span className="text-[10px] uppercase font-bold tracking-widest text-blue-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 animate-pulse text-blue-400" />
            <span>AI Search-Grounded News Bulletin</span>
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-tight text-white font-display">
            Live ISRO News & Releases
          </h2>
        </div>

        <button
          onClick={fetchNews}
          className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:text-white flex items-center gap-2 cursor-pointer transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Sync Live News</span>
        </button>
      </div>

      {/* Grid of News Cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((s) => (
            <div key={s} className="p-6 rounded-2xl bg-slate-900/20 border border-slate-900/60 animate-pulse space-y-4">
              <div className="w-24 h-4 bg-slate-800 rounded" />
              <div className="w-full h-8 bg-slate-800 rounded" />
              <div className="w-full h-16 bg-slate-800 rounded" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/40 transition-all flex flex-col justify-between space-y-6 text-left relative group"
            >
              <div className="space-y-4">
                {/* Meta details */}
                <div className="flex justify-between items-center text-xs">
                  <span className="flex items-center gap-1 text-slate-500 font-semibold font-mono">
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    {item.date}
                  </span>
                  <span className="p-1 rounded bg-slate-950 text-slate-600">
                    <Newspaper className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-bold text-slate-100 group-hover:text-blue-400 transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans font-light line-clamp-4">
                    {item.snippet}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-slate-800/60 flex justify-between items-center">
                <span className="text-[10px] text-slate-500 font-mono">NEWS FEED GROUNDING</span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-blue-400 hover:text-blue-300 font-bold flex items-center gap-1 group/link cursor-pointer"
                >
                  <span>Read full press release</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}

          {news.length === 0 && (
            <p className="col-span-full py-12 text-center text-slate-500 text-sm">
              No astronomical bulletin posts retrieved at this coordinates.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
