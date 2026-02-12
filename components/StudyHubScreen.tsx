
import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  Search, 
  PlayCircle, 
  FileText, 
  Trophy, 
  BookOpen, 
  FlaskConical, 
  Calculator, 
  Globe, 
  Languages,
  Clock,
  ArrowRight,
  Bookmark,
  Share2,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw
} from 'lucide-react';
import { StudyTab, StudySubject } from '../types';

interface Props {
  school: string;
  onBack: () => void;
}

const SUBJECT_CONTENT: Record<string, any> = {
  math: {
    videos: [
      { title: 'Algebra Foundations', duration: '15:20', thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&q=80' },
      { title: 'Trigonometry Ratios', duration: '22:10', thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd48a579a?w=400&q=80' },
      { title: 'Calculus Intro', duration: '18:45', thumbnail: 'https://images.unsplash.com/photo-1632571401005-458e9d244591?w=400&q=80' }
    ],
    notes: [
      { title: 'Quadratic Equations Summary', date: 'Oct 12', content: 'Quadratic equations are of the form ax² + bx + c = 0. The solutions are found using the quadratic formula...' },
      { title: 'Geometric Theorems', date: 'Oct 15', content: 'Pythagoras theorem states that in a right-angled triangle, the square of the hypotenuse is equal to...' }
    ],
    quiz: [
      { q: "What is the square root of 144?", a: ["10", "12", "14", "16"], correct: 1 },
      { q: "Value of Pi (approx)?", a: ["3.14", "2.14", "4.14", "1.14"], correct: 0 },
      { q: "Area of a circle formula?", a: ["2πr", "πr²", "bh/2", "l*w"], correct: 1 }
    ]
  },
  sci: {
    videos: [
      { title: 'Chemical Bonding', duration: '12:30', thumbnail: 'https://images.unsplash.com/photo-1532187875605-2fe35952016a?w=400&q=80' },
      { title: 'Newton\'s Laws', duration: '14:20', thumbnail: 'https://images.unsplash.com/photo-1516339901600-2e1a62986307?w=400&q=80' }
    ],
    notes: [
      { title: 'Periodic Table Basics', date: 'Oct 20', content: 'The periodic table organizes all known chemical elements in an informative array...' }
    ],
    quiz: [
      { q: "H2O is the chemical formula for?", a: ["Air", "Water", "Oxygen", "Salt"], correct: 1 },
      { q: "Which planet is known as Red Planet?", a: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 }
    ]
  }
};

const STUDY_SUBJECTS: StudySubject[] = [
  { id: 'math', name: 'Mathematics', icon: 'calculator', color: 'from-[#8B5CF6] to-[#4C1D95]' },
  { id: 'sci', name: 'Science', icon: 'flask', color: 'from-[#10B981] to-[#065F46]' },
  { id: 'soc', name: 'Social Studies', icon: 'globe', color: 'from-[#F59E0B] to-[#92400E]' },
  { id: 'eng', name: 'English', icon: 'abc', color: 'from-[#EC4899] to-[#9D174D]' },
  { id: 'nep', name: 'Nepali', icon: 'book', color: 'from-[#3B82F6] to-[#1E3A8A]' },
];

const StudyHubScreen: React.FC<Props> = ({ school, onBack }) => {
  const [selectedSubject, setSelectedSubject] = useState<StudySubject | null>(null);
  const [activeTab, setActiveTab] = useState<StudyTab>('Videos');
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [timer, setTimer] = useState(300); // 5 minutes
  const [viewingNote, setViewingNote] = useState<any>(null);
  const [playingVideo, setPlayingVideo] = useState<any>(null);

  useEffect(() => {
    let interval: any;
    if (quizStarted && timer > 0 && !quizFinished) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    } else if (timer === 0) {
      setQuizFinished(true);
    }
    return () => clearInterval(interval);
  }, [quizStarted, timer, quizFinished]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getSubjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'calculator': return <Calculator size={22} />;
      case 'flask': return <FlaskConical size={22} />;
      case 'globe': return <Globe size={22} />;
      case 'abc': return <Languages size={22} />;
      case 'book': return <BookOpen size={22} />;
      default: return <BookOpen size={22} />;
    }
  };

  const handleBack = () => {
    if (playingVideo) {
      setPlayingVideo(null);
    } else if (viewingNote) {
      setViewingNote(null);
    } else if (quizFinished) {
      setQuizFinished(false);
      setQuizStarted(false);
    } else if (quizStarted) {
      if (confirm("Quit Quiz? Progress will be lost.")) {
        setQuizStarted(false);
      }
    } else if (selectedSubject) {
      setSelectedSubject(null);
    } else {
      onBack();
    }
  };

  const currentSubjectContent = selectedSubject ? (SUBJECT_CONTENT[selectedSubject.id] || SUBJECT_CONTENT.math) : null;

  const startQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestion(0);
    setScore(0);
    setQuizFinished(false);
    setTimer(300);
  };

  const handleAnswer = (index: number) => {
    if (index === currentSubjectContent.quiz[currentQuestion].correct) {
      setScore(score + 1);
    }
    if (currentQuestion < currentSubjectContent.quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizFinished(true);
    }
  };

  // 1. SUBJECT SELECTION VIEW
  if (!selectedSubject) {
    return (
      <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-10 duration-500">
        <button onClick={onBack} className="flex items-center text-white/70 hover:text-white mb-6 group w-fit">
          <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to Results</span>
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-1">Study Hub</h1>
          <p className="text-indigo-100/60 text-sm font-medium">Class: 10 • {school}</p>
        </div>

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-[32px] shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white font-bold text-xl">All Subjects</h2>
            <div className="bg-white/10 p-2 rounded-xl border border-white/10">
                <Search size={18} className="text-white/40" />
            </div>
          </div>
          
          <div className="space-y-4">
            {STUDY_SUBJECTS.map((subject) => (
              <button
                key={subject.id}
                onClick={() => setSelectedSubject(subject)}
                className="w-full bg-white/5 border border-white/10 rounded-3xl p-4 flex items-center justify-between group hover:bg-white/15 transition-all active:scale-[0.98] shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center shadow-xl ring-2 ring-white/10`}>
                    <span className="text-white">{getSubjectIcon(subject.icon)}</span>
                  </div>
                  <div className="text-left">
                    <span className="text-white font-bold text-lg block">{subject.name}</span>
                    <span className="text-[10px] text-white/40 font-black uppercase tracking-widest">3 Topics • 10 Videos</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/20 transition-all">
                  <ArrowRight size={18} className="text-white/30 group-hover:text-white/80" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 2. VIDEO PLAYER VIEW
  if (playingVideo) {
    return (
      <div className="flex flex-col h-full animate-in zoom-in-95 duration-500 bg-black">
        <div className="aspect-video bg-gray-900 w-full relative group">
          <img src={playingVideo.thumbnail} className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30">
              <Play className="text-white fill-current" size={32} />
            </div>
          </div>
        </div>
        <div className="p-6">
          <h2 className="text-white font-bold text-xl mb-2">{playingVideo.title}</h2>
          <p className="text-white/40 text-sm mb-6">{selectedSubject.name} • Chapter 1 • {playingVideo.duration}</p>
          
          <div className="bg-white/10 rounded-full h-1 w-full mb-8 relative">
            <div className="absolute left-0 top-0 h-full w-1/3 bg-[#10B981] rounded-full" />
          </div>

          <button onClick={() => setPlayingVideo(null)} className="w-full bg-white/10 py-4 rounded-2xl text-white font-bold flex items-center justify-center gap-2">
            <ChevronLeft size={18} /> Exit Player
          </button>
        </div>
      </div>
    );
  }

  // 3. NOTE READER VIEW
  if (viewingNote) {
    return (
      <div className="flex flex-col h-full animate-in slide-in-from-bottom-10 duration-500">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[32px] shadow-2xl h-full flex flex-col">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-white font-bold text-2xl mb-1">{viewingNote.title}</h2>
              <p className="text-white/30 text-xs font-bold uppercase tracking-widest">{selectedSubject.name} • {viewingNote.date}</p>
            </div>
            <button onClick={() => setViewingNote(null)} className="p-2 bg-white/5 rounded-full text-white/40"><ChevronLeft size={20} /></button>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <p className="text-white/80 leading-relaxed text-lg italic mb-6">"Academic excellence requires consistency and clear concepts."</p>
            <p className="text-white/70 leading-relaxed text-base">{viewingNote.content}</p>
            <div className="mt-12 p-6 bg-indigo-900/40 rounded-3xl border border-white/10">
                <h4 className="text-white font-bold mb-2 flex items-center gap-2"><Bookmark size={16} className="text-[#10B981]" /> Key Summary</h4>
                <p className="text-white/60 text-sm leading-relaxed">Ensure you solve at least 5 practice problems from the textbook after reading these notes.</p>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <button className="bg-[#10B981] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg"><FileText size={18} /> Save PDF</button>
            <button className="bg-white/10 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2"><Share2 size={18} /> Share</button>
          </div>
        </div>
      </div>
    );
  }

  // 4. QUIZ VIEW (QUESTIONS + SUMMARY)
  if (quizStarted) {
    if (quizFinished) {
      const percentage = (score / currentSubjectContent.quiz.length) * 100;
      return (
        <div className="flex flex-col h-full animate-in zoom-in-95 duration-500 items-center justify-center text-center p-6">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 ring-4 ring-offset-4 ring-offset-[#1e1b4b] ${percentage >= 60 ? 'bg-[#10B981] ring-[#10B981]/50' : 'bg-rose-500 ring-rose-500/50'} shadow-2xl`}>
            <Trophy size={48} className="text-white" />
          </div>
          <h2 className="text-3xl font-black text-white mb-2">Quiz Completed!</h2>
          <p className="text-white/60 mb-8">You scored {score} out of {currentSubjectContent.quiz.length}</p>
          
          <div className="w-full bg-white/10 border border-white/15 rounded-[32px] p-8 mb-8">
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/20 p-4 rounded-2xl">
                    <span className="text-[10px] text-white/30 uppercase font-black block mb-1">Accuracy</span>
                    <span className="text-2xl font-black text-white">{Math.round(percentage)}%</span>
                </div>
                <div className="bg-black/20 p-4 rounded-2xl">
                    <span className="text-[10px] text-white/30 uppercase font-black block mb-1">Time Left</span>
                    <span className="text-2xl font-black text-white">{formatTime(timer)}</span>
                </div>
            </div>
          </div>

          <div className="w-full flex flex-col gap-4">
            <button onClick={startQuiz} className="w-full bg-[#10B981] text-white font-bold py-5 rounded-2xl shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-all">
                <RotateCcw size={20} /> Retake Quiz
            </button>
            <button onClick={() => { setQuizStarted(false); setQuizFinished(false); }} className="w-full bg-white/10 text-white font-bold py-5 rounded-2xl active:scale-95 transition-all">
                Back to Hub
            </button>
          </div>
        </div>
      );
    }

    const q = currentSubjectContent.quiz[currentQuestion];
    return (
      <div className="flex flex-col h-full animate-in slide-in-from-right-10 duration-500">
        <div className="flex justify-between items-center mb-8">
          <div className="bg-white/10 px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
            <Clock size={16} className="text-[#10B981]" />
            <span className="text-white font-mono font-bold">{formatTime(timer)}</span>
          </div>
          <div className="text-right">
            <span className="text-white font-bold text-lg">{currentQuestion + 1}</span>
            <span className="text-white/40 font-bold text-sm"> / {currentSubjectContent.quiz.length}</span>
          </div>
        </div>

        <div className="w-full bg-white/10 h-1.5 rounded-full mb-10 overflow-hidden border border-white/5">
            <div className="bg-[#10B981] h-full transition-all duration-500" style={{ width: `${((currentQuestion) / currentSubjectContent.quiz.length) * 100}%` }} />
        </div>

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[32px] shadow-2xl mb-8">
          <h3 className="text-white font-bold text-xl mb-10 leading-relaxed">{q.q}</h3>
          <div className="space-y-4">
            {q.a.map((option: string, i: number) => (
              <button 
                key={i}
                onClick={() => handleAnswer(i)}
                className="w-full bg-white/5 border border-white/10 hover:border-[#10B981] hover:bg-white/10 rounded-3xl p-5 text-left text-white font-medium flex items-center gap-4 group transition-all active:scale-[0.98]"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold group-hover:bg-[#10B981] transition-colors">
                  {String.fromCharCode(65 + i)}
                </div>
                <span className="text-lg">{option}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 5. SUBJECT DASHBOARD TABS
  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={handleBack} className="w-12 h-12 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all shadow-lg active:scale-90">
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-2xl font-black text-white leading-tight tracking-tight">{selectedSubject.name}</h1>
          <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.2em]">Learning Hub • {school}</p>
        </div>
      </div>

      {/* Modern Segmented Control / Tabs */}
      <div className="flex bg-white/5 border border-white/10 p-1.5 rounded-[22px] mb-8 shadow-inner">
        {(['Videos', 'Notes', 'Quizzes'] as StudyTab[]).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 rounded-[18px] text-xs font-black uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${
                activeTab === tab ? 'bg-white/10 text-[#10B981] shadow-lg ring-1 ring-white/10' : 'text-white/40'
            }`}
          >
            {tab === 'Videos' && <PlayCircle size={14} />}
            {tab === 'Notes' && <FileText size={14} />}
            {tab === 'Quizzes' && <Trophy size={14} />}
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto pb-24 px-1 custom-scrollbar">
        {activeTab === 'Videos' && (
          <div className="space-y-5 animate-in slide-in-from-bottom-5 duration-500">
            <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Available Lessons</span>
                <span className="text-[10px] font-black text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded uppercase">New</span>
            </div>
            {currentSubjectContent.videos.map((v: any, idx: number) => (
              <div 
                key={idx} 
                onClick={() => setPlayingVideo(v)}
                className="bg-white/10 border border-white/15 rounded-[28px] overflow-hidden flex items-center p-4 gap-4 group cursor-pointer hover:bg-white/15 transition-all shadow-xl active:scale-[0.98]"
              >
                <div className="w-28 h-20 rounded-2xl overflow-hidden relative shadow-lg">
                  <img src={v.thumbnail} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                    <PlayCircle className="text-white/80" size={32} />
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-bold text-base leading-tight mb-1">{v.title}</h4>
                  <div className="flex items-center gap-2">
                    <Clock size={12} className="text-white/30" />
                    <span className="text-[11px] text-white/40 font-bold">{v.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Notes' && (
          <div className="space-y-5 animate-in slide-in-from-bottom-5 duration-500">
            {currentSubjectContent.notes.map((n: any, idx: number) => (
              <div 
                key={idx} 
                onClick={() => setViewingNote(n)}
                className="bg-white/10 border border-white/15 rounded-[32px] p-6 hover:bg-white/15 transition-all cursor-pointer shadow-xl relative overflow-hidden group active:scale-[0.98]"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl -mr-10 -mt-10" />
                <div className="flex items-start justify-between mb-4 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-[#10B981]/10 flex items-center justify-center shadow-inner">
                    <FileText className="text-[#10B981]" size={22} />
                  </div>
                  <span className="text-[10px] text-white/30 font-black uppercase tracking-widest">{n.date}</span>
                </div>
                <h4 className="text-white font-bold text-lg mb-2 relative z-10">{n.title}</h4>
                <p className="text-white/40 text-sm leading-relaxed line-clamp-2 relative z-10">
                  {n.content}
                </p>
                <div className="mt-6 flex items-center text-[#10B981] font-black text-[10px] uppercase tracking-[0.2em] gap-2 group-hover:translate-x-1 transition-transform">
                  Read Full Notes <ArrowRight size={14} />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Quizzes' && (
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[40px] p-10 text-center shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-500">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#10B981]/5 rounded-full blur-3xl" />
            <div className="w-24 h-24 bg-[#10B981]/15 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl border border-white/5 rotate-3 hover:rotate-0 transition-transform">
              <Trophy className="text-[#10B981]" size={48} />
            </div>
            <h3 className="text-2xl font-black text-white mb-4 tracking-tight">Challenge Yourself</h3>
            <p className="text-indigo-100/60 text-sm mb-10 px-4 leading-relaxed font-medium">Test your knowledge on <b>{selectedSubject.name}</b> topics with our timed assessment.</p>
            
            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="bg-black/20 p-5 rounded-3xl border border-white/5">
                <span className="text-[10px] text-white/30 font-black uppercase block mb-1">Items</span>
                <span className="text-white font-bold text-xl">{currentSubjectContent.quiz.length} Q's</span>
              </div>
              <div className="bg-black/20 p-5 rounded-3xl border border-white/5">
                <span className="text-[10px] text-white/30 font-black uppercase block mb-1">Time</span>
                <span className="text-white font-bold text-xl">5:00</span>
              </div>
            </div>

            <button 
              onClick={startQuiz}
              className="w-full bg-[#10B981] hover:bg-[#0da673] text-white font-black py-5 rounded-3xl shadow-2xl shadow-[#10B981]/20 active:scale-95 transition-all text-lg uppercase tracking-widest"
            >
              Start Quiz
            </button>
          </div>
        )}
      </div>

      {/* Dynamic Floating Tab Bar */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-indigo-900/40 backdrop-blur-3xl border border-white/15 px-8 py-4 flex gap-10 rounded-full shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] z-40 animate-in slide-in-from-bottom-10">
        {(['Videos', 'Notes', 'Quizzes'] as StudyTab[]).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === tab ? 'text-[#10B981] scale-110' : 'text-white/30'}`}
          >
            {tab === 'Videos' && <PlayCircle size={22} className={activeTab === tab ? 'fill-[#10B981]/20' : ''} />}
            {tab === 'Notes' && <FileText size={22} className={activeTab === tab ? 'fill-[#10B981]/20' : ''} />}
            {tab === 'Quizzes' && <Trophy size={22} className={activeTab === tab ? 'fill-[#10B981]/20' : ''} />}
            <span className={`text-[8px] font-black uppercase tracking-[0.2em] ${activeTab === tab ? 'opacity-100' : 'opacity-0'}`}>{tab}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StudyHubScreen;