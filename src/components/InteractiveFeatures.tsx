import { useEffect, useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { defaultQuizzes } from '../data/isroHistoryData';
import { Sparkles, Trophy, HelpCircle, CheckCircle, XCircle, Send, Star, Radio, History, Heart, UserCheck, Flame } from 'lucide-react';

interface Tribute {
  id: string;
  name: string;
  message: string;
  category: string;
  rating: number;
  date: string;
}

interface LeaderboardEntry {
  name: string;
  score: number;
  total: number;
  date: string;
}

export default function InteractiveFeatures() {
  const [activeSubTab, setActiveSubTab] = useState<'quiz' | 'tributes'>('quiz');

  // --- Quiz States ---
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [hasSubmittedAnswer, setHasSubmittedAnswer] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [isQuizFinished, setIsQuizFinished] = useState<boolean>(false);
  const [userName, setUserName] = useState<string>('');
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isSavingScore, setIsSavingScore] = useState<boolean>(false);

  // --- Tribute States ---
  const [tributes, setTributes] = useState<Tribute[]>([]);
  const [tributeName, setTributeName] = useState<string>('');
  const [tributeMessage, setTributeMessage] = useState<string>('');
  const [tributeCategory, setTributeCategory] = useState<string>('General Tribute');
  const [tributeRating, setTributeRating] = useState<number>(5);
  const [isSubmittingTribute, setIsSubmittingTribute] = useState<boolean>(false);

  useEffect(() => {
    fetchLeaderboard();
    fetchTributes();
  }, []);

  // --- API Calls ---
  async function fetchLeaderboard() {
    try {
      const res = await fetch('/api/quiz-leaderboard');
      if (res.ok) {
        const data = await res.json();
        setLeaderboard(data);
      }
    } catch (e) {
      console.error(e);
    }
  }

  async function fetchTributes() {
    try {
      const res = await fetch('/api/tributes');
      if (res.ok) {
        const data = await res.json();
        setTributes(data);
      }
    } catch (e) {
      console.error(e);
    }
  }

  const handleAnswerSubmit = () => {
    if (selectedOptionIndex === null) return;
    setHasSubmittedAnswer(true);

    const isCorrect = selectedOptionIndex === defaultQuizzes[currentQuestionIndex].correctAnswer;
    if (isCorrect) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOptionIndex(null);
    setHasSubmittedAnswer(false);

    if (currentQuestionIndex + 1 < defaultQuizzes.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setIsQuizFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setHasSubmittedAnswer(false);
    setQuizScore(0);
    setIsQuizFinished(false);
    setUserName('');
  };

  const saveScoreToLeaderboard = async (e: FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) return;

    setIsSavingScore(true);
    try {
      const res = await fetch('/api/quiz-leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: userName,
          score: quizScore,
          total: defaultQuizzes.length,
        }),
      });

      if (res.ok) {
        await fetchLeaderboard();
        setUserName('');
        // Alert completion state
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSavingScore(false);
    }
  };

  const submitTribute = async (e: FormEvent) => {
    e.preventDefault();
    if (!tributeName.trim() || !tributeMessage.trim()) return;

    setIsSubmittingTribute(true);
    try {
      const res = await fetch('/api/tributes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: tributeName,
          message: tributeMessage,
          category: tributeCategory,
          rating: tributeRating,
        }),
      });

      if (res.ok) {
        await fetchTributes();
        setTributeName('');
        setTributeMessage('');
        setTributeRating(5);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmittingTribute(false);
    }
  };

  return (
    <section id="interactive" className="py-24 px-6 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-1/4 left-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Title */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white font-display">
            Interactive Space Hub
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
          <p className="max-w-2xl mx-auto text-slate-400 text-sm md:text-base font-sans">
            Test your knowledge about ISRO milestones in our space quiz, or pen a proud tribute to the brilliant scientists of our nation.
          </p>
        </div>

        {/* Central Switch Buttons */}
        <div className="flex gap-2 justify-center p-2 rounded-xl bg-slate-900/50 border border-slate-800/80 w-fit mx-auto backdrop-blur">
          <button
            onClick={() => setActiveSubTab('quiz')}
            className={`px-6 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeSubTab === 'quiz'
                ? 'bg-blue-600 text-white shadow shadow-blue-600/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Interactive Space Quiz</span>
          </button>
          <button
            onClick={() => setActiveSubTab('tributes')}
            className={`px-6 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeSubTab === 'tributes'
                ? 'bg-blue-600 text-white shadow shadow-blue-600/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Scientist Tribute Wall</span>
          </button>
        </div>

        {/* Dynamic Activity Render */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {activeSubTab === 'quiz' ? (
            <>
              {/* QUIZ COLUMN */}
              <div className="lg:col-span-7 p-8 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur flex flex-col justify-between text-left">
                {!isQuizFinished ? (
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex justify-between items-center pb-4 border-b border-slate-800/80">
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-blue-400 font-mono">
                          Question {currentQuestionIndex + 1} of {defaultQuizzes.length}
                        </span>
                        <h4 className="text-xl font-bold text-white font-display">
                          {defaultQuizzes[currentQuestionIndex].question}
                        </h4>
                      </div>
                      <HelpCircle className="w-8 h-8 text-blue-500/20 shrink-0" />
                    </div>

                    {/* Options list */}
                    <div className="space-y-3">
                      {defaultQuizzes[currentQuestionIndex].options.map((opt, idx) => {
                        const isSelected = selectedOptionIndex === idx;
                        const isCorrectOption = idx === defaultQuizzes[currentQuestionIndex].correctAnswer;

                        let style = 'bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-300';
                        if (isSelected) {
                          style = 'bg-blue-950/30 border-blue-500 text-blue-300';
                        }
                        if (hasSubmittedAnswer) {
                          if (isCorrectOption) {
                            style = 'bg-emerald-950/30 border-emerald-500 text-emerald-400';
                          } else if (isSelected) {
                            style = 'bg-red-950/30 border-red-500 text-red-400';
                          } else {
                            style = 'bg-slate-950/40 border-slate-900 text-slate-600 cursor-not-allowed';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            disabled={hasSubmittedAnswer}
                            onClick={() => setSelectedOptionIndex(idx)}
                            className={`w-full p-4 rounded-xl border text-left text-sm font-medium transition-all flex items-center justify-between cursor-pointer ${style}`}
                          >
                            <span>{opt}</span>
                            {hasSubmittedAnswer && isCorrectOption && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                            {hasSubmittedAnswer && isSelected && !isCorrectOption && <XCircle className="w-4 h-4 text-red-400" />}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation */}
                    <AnimatePresence>
                      {hasSubmittedAnswer && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 text-xs text-slate-400 leading-relaxed font-sans"
                        >
                          <strong className="text-blue-400 font-semibold block mb-1">Scientific Insights:</strong>
                          {defaultQuizzes[currentQuestionIndex].explanation}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Footer buttons */}
                    <div className="pt-4 border-t border-slate-800/80 flex justify-end">
                      {!hasSubmittedAnswer ? (
                        <button
                          disabled={selectedOptionIndex === null}
                          onClick={handleAnswerSubmit}
                          className={`px-6 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            selectedOptionIndex !== null
                              ? 'bg-blue-600 hover:bg-blue-500 text-white shadow shadow-blue-600/25'
                              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          Verify Space Coordinate
                        </button>
                      ) : (
                        <button
                          onClick={handleNextQuestion}
                          className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all cursor-pointer"
                        >
                          {currentQuestionIndex + 1 < defaultQuizzes.length ? 'Next Question' : 'View Mission Summary'}
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  // Quiz Finish Panel
                  <div className="space-y-6 text-center py-8">
                    <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
                    <div className="space-y-2">
                      <h4 className="text-2xl font-bold text-white">Quiz Completed!</h4>
                      <p className="text-sm text-slate-400 max-w-sm mx-auto font-sans">
                        You successfully answered <strong className="text-white text-base">{quizScore}</strong> out of <strong className="text-white text-base">{defaultQuizzes.length}</strong> questions correctly.
                      </p>
                    </div>

                    {/* Register Leaderboard */}
                    <form onSubmit={saveScoreToLeaderboard} className="p-6 rounded-xl bg-slate-950 border border-slate-800 space-y-4 max-w-sm mx-auto text-left">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Sign Pilot Register</label>
                        <input
                          type="text"
                          required
                          placeholder="Your callsign (e.g. Apollo99)"
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSavingScore || !userName.trim()}
                        className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-indigo-50 text-white hover:text-slate-950 font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isSavingScore ? 'Transmitting score...' : 'Log Score to Leaderboard'}</span>
                      </button>
                    </form>

                    <button
                      onClick={handleRestartQuiz}
                      className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                    >
                      Restart Space Mission Quiz
                    </button>
                  </div>
                )}
              </div>

              {/* LEADERBOARD COLUMN */}
              <div className="lg:col-span-5 p-8 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur flex flex-col justify-between text-left">
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 pb-4 border-b border-slate-800/80 font-display">
                    <Trophy className="w-5 h-5 text-yellow-400" />
                    <span>Leaderboard Rankings</span>
                  </h3>

                  <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                    {leaderboard.map((entry, index) => {
                      const medalColors = ['text-yellow-400', 'text-slate-300', 'text-amber-600'];
                      return (
                        <div key={index} className="flex justify-between items-center p-3 rounded-xl bg-slate-950 border border-slate-800/60 hover:border-slate-800 transition-all text-xs">
                          <div className="flex items-center gap-3">
                            <span className={`font-mono font-bold w-5 text-center ${index < 3 ? medalColors[index] + ' text-base' : 'text-slate-600'}`}>
                              #{index + 1}
                            </span>
                            <span className="font-semibold text-slate-300 font-mono">{entry.name}</span>
                          </div>

                          <div className="flex items-center gap-4">
                            <span className="font-bold text-blue-400 font-mono">
                              {entry.score} / {entry.total}
                            </span>
                            <span className="text-[10px] text-slate-600 font-mono hidden sm:inline">{entry.date}</span>
                          </div>
                        </div>
                      );
                    })}

                    {leaderboard.length === 0 && (
                      <p className="text-xs text-slate-600 text-center py-6 font-mono">No pilot rankings logged yet.</p>
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* TRIBUTES WRITE COLUMN */}
              <div className="lg:col-span-5 p-8 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur flex flex-col justify-between text-left">
                <form onSubmit={submitTribute} className="space-y-5">
                  <h3 className="text-lg font-bold text-white pb-3 border-b border-slate-800/80 font-display">
                    Pen a Scientist Tribute
                  </h3>

                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram Swamy"
                      value={tributeName}
                      onChange={(e) => setTributeName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Category select */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Tribute Topic</label>
                    <select
                      value={tributeCategory}
                      onChange={(e) => setTributeCategory(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-slate-400 focus:outline-none focus:border-blue-500"
                    >
                      <option value="General Tribute">General ISRO Appreciation</option>
                      <option value="Chandrayaan-3">Chandrayaan Lunar Missions</option>
                      <option value="Mangalyaan">Mangalyaan Mars Missions</option>
                      <option value="Dr. APJ Abdul Kalam">Dr. APJ Abdul Kalam Tribute</option>
                      <option value="Gaganyaan">Gaganyaan Astronaut Project</option>
                    </select>
                  </div>

                  {/* Rating star system */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Pride Level (Stars)</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setTributeRating(star)}
                          className="cursor-pointer focus:outline-none"
                        >
                          <Star className={`w-5 h-5 ${star <= tributeRating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-700'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Tribute Message</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Write your words of pride or gratitude here..."
                      value={tributeMessage}
                      onChange={(e) => setTributeMessage(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500 font-sans"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingTribute}
                    className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow shadow-blue-600/35"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmittingTribute ? 'Transmitting tribute...' : 'Submit Proud Tribute'}</span>
                  </button>
                </form>
              </div>

              {/* TRIBUTES VIEW BOARD COLUMN */}
              <div className="lg:col-span-7 p-8 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur flex flex-col justify-between text-left">
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 pb-4 border-b border-slate-800/80 font-display">
                    <Radio className="w-5 h-5 text-sky-400 animate-pulse" />
                    <span>Visitor Tribute Board</span>
                  </h3>

                  <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2 custom-scrollbar">
                    {tributes.map((t) => (
                      <div key={t.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 hover:border-slate-800 transition-all text-xs space-y-2.5">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-bold text-white block">{t.name}</span>
                            <span className="text-[9px] uppercase tracking-wider text-blue-400 font-semibold">{t.category}</span>
                          </div>
                          <div className="flex gap-0.5">
                            {Array.from({ length: t.rating }).map((_, idx) => (
                              <Star key={idx} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                            ))}
                          </div>
                        </div>

                        <p className="text-slate-400 leading-normal font-sans italic">
                          "{t.message}"
                        </p>

                        <div className="flex justify-end text-[9px] text-slate-600 font-mono">
                          <span>{t.date}</span>
                        </div>
                      </div>
                    ))}

                    {tributes.length === 0 && (
                      <p className="text-xs text-slate-600 text-center py-8 font-mono">No tributes logged yet. Be the first!</p>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
