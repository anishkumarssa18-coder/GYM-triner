
import React, { useState, useEffect, useMemo } from 'react';
import { WORKOUT_PLAN } from './constants';
import { WorkoutDay } from './types';
import SectionHeader from './components/SectionHeader';
import ExerciseCard from './components/ExerciseCard';
import NutritionSection from './components/NutritionSection';
import CalorieTracker from './components/CalorieTracker';

type View = 'workout' | 'nutrition';

interface Theme {
  name: string;
  primary: string;
  glow: string;
  bgMain: string;
  bgCard: string;
  accent: string;
  textMain: string;
}

const THEMES: Record<string, Theme> = {
  titan: { name: 'Titan', primary: '#ea580c', glow: 'rgba(234, 88, 12, 0.4)', bgMain: '#020617', bgCard: '#0f172a', accent: '#3b82f6', textMain: '#f8fafc' },
  blood: { name: 'Blood & Steel', primary: '#dc2626', glow: 'rgba(220, 38, 38, 0.4)', bgMain: '#0a0a0a', bgCard: '#171717', accent: '#a3a3a3', textMain: '#f8fafc' },
  cyber: { name: 'Cyber Pulse', primary: '#f472b6', glow: 'rgba(244, 114, 182, 0.4)', bgMain: '#0f172a', bgCard: '#1e1b4b', accent: '#22d3ee', textMain: '#f8fafc' },
  tundra: { name: 'Tundra', primary: '#38bdf8', glow: 'rgba(56, 189, 248, 0.4)', bgMain: '#0f172a', bgCard: '#1e293b', accent: '#94a3b8', textMain: '#f8fafc' },
  venom: { name: 'Venom', primary: '#84cc16', glow: 'rgba(132, 204, 22, 0.4)', bgMain: '#0c0a09', bgCard: '#1c1917', accent: '#f59e0b', textMain: '#f8fafc' },
  solaris: { name: 'Solaris', primary: '#fbbf24', glow: 'rgba(251, 191, 36, 0.4)', bgMain: '#18181b', bgCard: '#27272a', accent: '#f97316', textMain: '#f8fafc' },
  deepsea: { name: 'Deep Sea', primary: '#06b6d4', glow: 'rgba(6, 182, 212, 0.4)', bgMain: '#020617', bgCard: '#083344', accent: '#2dd4bf', textMain: '#f8fafc' },
  nebula: { name: 'Nebula', primary: '#d946ef', glow: 'rgba(217, 70, 239, 0.4)', bgMain: '#0f172a', bgCard: '#2e1065', accent: '#818cf8', textMain: '#f8fafc' },
  carbon: { name: 'Carbon', primary: '#94a3b8', glow: 'rgba(148, 163, 184, 0.4)', bgMain: '#09090b', bgCard: '#18181b', accent: '#525252', textMain: '#f8fafc' },
  ghost: { name: 'Ghost', primary: '#2563eb', glow: 'rgba(37, 99, 235, 0.2)', bgMain: '#f8fafc', bgCard: '#ffffff', accent: '#64748b', textMain: '#0f172a' }
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('workout');
  const [currentDayIndex, setCurrentDayIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const [activeTheme, setActiveTheme] = useState(() => {
    const saved = localStorage.getItem('titan_active_theme');
    return saved && THEMES[saved] ? saved : 'titan';
  });

  // Persistent Timer State
  const [sessionTime, setSessionTime] = useState(() => {
    const saved = localStorage.getItem('titan_session_time');
    return saved ? parseInt(saved, 10) : 0;
  });
  
  const [isSessionActive, setIsSessionActive] = useState(() => {
    const saved = localStorage.getItem('titan_session_active');
    return saved === 'true';
  });
  
  // Advanced Checklist State
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);
  const [waterCount, setWaterCount] = useState(0);
  const [manualChecklist, setManualChecklist] = useState({
    warmUp: false,
    form: false,
    coolDown: false
  });

  const currentWorkout: WorkoutDay = useMemo(() => WORKOUT_PLAN[currentDayIndex], [currentDayIndex]);

  // Inject CSS variables for the theme
  useEffect(() => {
    const theme = THEMES[activeTheme];
    const styleEl = document.getElementById('theme-variables');
    if (styleEl) {
      styleEl.innerHTML = `
        :root {
          --primary: ${theme.primary};
          --primary-glow: ${theme.glow};
          --bg-main: ${theme.bgMain};
          --bg-card: ${theme.bgCard};
          --accent: ${theme.accent};
          --text-main: ${theme.textMain};
        }
      `;
    }
    localStorage.setItem('titan_active_theme', activeTheme);
    document.body.style.color = theme.textMain;
  }, [activeTheme]);

  // Timer Lifecycle
  useEffect(() => {
    let interval: number | undefined;
    if (isSessionActive) {
      interval = window.setInterval(() => {
        setSessionTime((t) => {
          const next = t + 1;
          localStorage.setItem('titan_session_time', next.toString());
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isSessionActive]);

  useEffect(() => {
    localStorage.setItem('titan_session_active', isSessionActive.toString());
  }, [isSessionActive]);

  const exercisesDone = completedExercises.length === currentWorkout.mainWorkout.length && currentWorkout.mainWorkout.length > 0;
  const hydrationDone = waterCount >= 4;
  
  const checklist = {
    ...manualChecklist,
    exercises: exercisesDone,
    water: hydrationDone
  };

  const isChecklistComplete = Object.values(checklist).every(v => v === true);

  const formatSessionTime = (s: number) => {
    const hours = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    return `${hours > 0 ? hours + ':' : ''}${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetSessionClock = () => {
    if (window.confirm("Zero out the current session clock?")) {
      setIsSessionActive(false);
      setSessionTime(0);
      localStorage.setItem('titan_session_time', '0');
      localStorage.setItem('titan_session_active', 'false');
      setIsMenuOpen(false);
    }
  };

  const resetAllProgress = () => {
    if (window.confirm("This will WIPE all daily logs, hydration, and exercise completions. Proceed?")) {
      setManualChecklist({ warmUp: false, form: false, coolDown: false });
      setCompletedExercises([]);
      setWaterCount(0);
      setIsSessionActive(false);
      setSessionTime(0);
      localStorage.setItem('titan_session_time', '0');
      localStorage.setItem('titan_session_active', 'false');
      setIsMenuOpen(false);
    }
  };

  const toggleExercise = (name: string, isDone: boolean) => {
    setCompletedExercises(prev => 
      isDone ? [...prev, name] : prev.filter(n => n !== name)
    );
  };

  const toggleManual = (key: keyof typeof manualChecklist) => {
    setManualChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleNextDay = () => {
    if (currentDayIndex < WORKOUT_PLAN.length - 1) {
      setCurrentDayIndex(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      alert("8-Phase Elite Split Cycle Complete. Resetting to Phase 1.");
      setCurrentDayIndex(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen pb-40 bg-theme-main transition-all duration-500 selection:bg-theme-primary/30">
      {/* Sidebar Navigation */}
      <div className={`fixed inset-0 z-[60] bg-theme-main/80 backdrop-blur-md transition-opacity duration-500 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMenuOpen(false)}>
        <aside 
          className={`absolute left-0 top-0 h-full w-80 bg-theme-card shadow-2xl transition-transform duration-500 ease-out flex flex-col border-r border-slate-800/50 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 border-b border-slate-800/50 flex justify-between items-center bg-theme-main/30">
            <div>
               <h2 className="text-xl font-black uppercase tracking-tighter italic leading-none" style={{ color: 'var(--text-main)' }}>Titan<span className="text-theme-primary">Command</span></h2>
               <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">System Version 3.2</p>
            </div>
            <button onClick={() => setIsMenuOpen(false)} className="w-10 h-10 rounded-xl bg-slate-800/30 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {/* View Selectors */}
            <div className="p-6">
               <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Command Modes</h3>
               <div className="space-y-2">
                 <button 
                   onClick={() => { setCurrentView('workout'); setIsMenuOpen(false); }}
                   className={`w-full p-4 rounded-2xl flex items-center gap-4 transition-all border ${currentView === 'workout' ? 'bg-theme-primary/10 border-theme-primary/50' : 'bg-slate-800/10 border-transparent text-slate-400 hover:bg-slate-800/20'}`}
                 >
                    <i className="fa-solid fa-dumbbell text-lg" style={{ color: currentView === 'workout' ? 'var(--primary)' : undefined }}></i>
                    <span className="font-bold" style={{ color: currentView === 'workout' ? 'var(--text-main)' : undefined }}>Training Floor</span>
                 </button>
                 <button 
                   onClick={() => { setCurrentView('nutrition'); setIsMenuOpen(false); }}
                   className={`w-full p-4 rounded-2xl flex items-center gap-4 transition-all border ${currentView === 'nutrition' ? 'bg-emerald-600/10 border-emerald-500/50' : 'bg-slate-800/10 border-transparent text-slate-400 hover:bg-slate-800/20'}`}
                 >
                    <i className="fa-solid fa-utensils text-lg" style={{ color: currentView === 'nutrition' ? '#10b981' : undefined }}></i>
                    <span className="font-bold" style={{ color: currentView === 'nutrition' ? 'var(--text-main)' : undefined }}>Metabolic Hub</span>
                 </button>
               </div>
            </div>

            {/* Theme Customizer */}
            <div className="p-6 border-t border-slate-800/30">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Visual Profile</h3>
              <div className="grid grid-cols-5 gap-3">
                {Object.entries(THEMES).map(([id, theme]) => (
                  <button
                    key={id}
                    onClick={() => setActiveTheme(id)}
                    title={theme.name}
                    className={`aspect-square rounded-xl transition-all border-2 relative ${activeTheme === id ? 'border-theme-primary scale-110 shadow-lg' : 'border-slate-800 hover:border-slate-600'}`}
                    style={{ backgroundColor: theme.bgMain }}
                  >
                    <div className="absolute inset-2 rounded-lg" style={{ backgroundColor: theme.primary }}></div>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 border-t border-slate-800/30">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Training Roster</h3>
              <nav className="space-y-2">
                {WORKOUT_PLAN.map((plan, idx) => (
                  <button
                    key={plan.day}
                    onClick={() => { setCurrentDayIndex(idx); setIsMenuOpen(false); }}
                    className={`w-full p-3 rounded-xl text-left transition-all flex items-center gap-4 border ${
                      currentDayIndex === idx 
                      ? 'bg-slate-800/30 border-slate-700 shadow-xl' 
                      : 'bg-transparent border-transparent hover:bg-slate-800/10'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs ${currentDayIndex === idx ? 'bg-theme-primary text-white' : 'bg-slate-800/50 text-slate-500'}`}>
                      {plan.day}
                    </div>
                    <div>
                      <p className={`text-[11px] font-bold ${currentDayIndex === idx ? 'text-theme-primary' : 'text-slate-400'}`}>{plan.title}</p>
                    </div>
                  </button>
                ))}
              </nav>
            </div>

            {/* System Controls - Relocated as requested */}
            <div className="p-6 border-t border-slate-800/30 space-y-4">
              <h3 className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em] mb-4">System Controls</h3>
              <button 
                onClick={resetSessionClock}
                className="w-full p-3 rounded-xl border border-red-500/20 text-red-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-500/10 transition-all flex items-center justify-center gap-3"
              >
                <i className="fa-solid fa-clock-rotate-left"></i> Reset Session Time
              </button>
              <button 
                onClick={resetAllProgress}
                className="w-full p-3 rounded-xl bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all flex items-center justify-center gap-3 shadow-lg"
              >
                <i className="fa-solid fa-skull-crossbones"></i> Wipe Daily Logs
              </button>
            </div>
          </div>

          <div className="p-6 bg-theme-main/50 border-t border-slate-800/30 space-y-4">
             <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-500 uppercase tracking-widest text-[9px]">Session Clock</span>
                <span className="tabular-nums" style={{ color: 'var(--text-main)' }}>{formatSessionTime(sessionTime)}</span>
             </div>
          </div>
        </aside>
      </div>

      <header className="bg-theme-card border-b border-slate-800/50 sticky top-0 z-50 px-4 py-4 backdrop-blur-md bg-opacity-90 transition-all">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="w-10 h-10 bg-slate-800/10 hover:bg-slate-800/30 rounded-lg flex items-center justify-center text-slate-300 border border-slate-700/50 transition-colors group relative"
            >
              <i className="fa-solid fa-bars transition-transform group-hover:scale-110"></i>
              {isSessionActive && <span className="absolute -top-1 -right-1 w-3 h-3 bg-theme-primary border-2 border-theme-card rounded-full shadow-[0_0_8px_var(--primary-glow)]"></span>}
            </button>
            <div className="hidden xs:block">
              <h1 className="text-xl font-extrabold tracking-tighter uppercase italic leading-none" style={{ color: 'var(--text-main)' }}>TITAN<span className="text-theme-primary">AI</span></h1>
            </div>
          </div>
          
          <div className="hidden md:flex bg-theme-main/50 p-1 rounded-xl border border-slate-800/50 transition-all">
            <button 
              onClick={() => setCurrentView('workout')}
              className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${currentView === 'workout' ? 'bg-theme-primary text-white shadow-lg shadow-theme-glow' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <i className="fa-solid fa-dumbbell mr-2"></i> Training Floor
            </button>
            <button 
              onClick={() => setCurrentView('nutrition')}
              className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${currentView === 'nutrition' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/40' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <i className="fa-solid fa-utensils mr-2"></i> Metabolic Hub
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-slate-800/10 px-3 py-1.5 rounded-lg border border-slate-700/50 flex items-center gap-2">
               <i className={`fa-solid fa-clock text-xs ${isSessionActive ? 'text-theme-primary animate-pulse' : 'text-slate-500'}`}></i>
               <span className="text-sm font-black tabular-nums" style={{ color: 'var(--text-main)' }}>{formatSessionTime(sessionTime)}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {currentView === 'workout' ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-theme-card/60 border border-slate-800/50 rounded-[2.5rem] p-8 mb-12 flex flex-col md:flex-row gap-8 items-center justify-between shadow-2xl relative overflow-hidden transition-all">
               <div className="absolute top-0 right-0 w-64 h-64 bg-theme-primary/5 blur-[100px] pointer-events-none"></div>
               <div className="flex-1 relative z-10">
                  <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-2 leading-none" style={{ color: 'var(--text-main)' }}>
                    {currentWorkout.title} <span className="text-theme-primary">Phase</span>
                  </h2>
                  <p className="text-slate-500 text-sm font-medium italic opacity-70">"{currentWorkout.description}"</p>
               </div>
               
               <div className="flex gap-4 relative z-10">
                  <div className="bg-theme-main/80 border border-slate-800/50 p-4 rounded-3xl flex flex-col items-center">
                     <span className="text-[9px] font-black text-theme-accent uppercase tracking-widest mb-2">Hydration</span>
                     <div className="flex gap-1 mb-3">
                        {[1,2,3,4].map(i => (
                          <div key={i} className={`w-3 h-5 rounded-sm transition-all ${waterCount >= i ? 'bg-theme-accent shadow-[0_0_8px_var(--primary-glow)]' : 'bg-slate-800/50'}`}></div>
                        ))}
                     </div>
                     <div className="flex gap-2">
                        <button onClick={() => setWaterCount(Math.max(0, waterCount - 1))} className="w-8 h-8 rounded-xl bg-slate-800/50 flex items-center justify-center text-xs hover:bg-slate-700 transition-colors"><i className="fa-solid fa-minus"></i></button>
                        <button onClick={() => setWaterCount(Math.min(8, waterCount + 1))} className="w-8 h-8 rounded-xl bg-theme-accent flex items-center justify-center text-xs hover:opacity-80 transition-all text-theme-main"><i className="fa-solid fa-plus"></i></button>
                     </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => setIsSessionActive(!isSessionActive)}
                      className={`px-12 py-6 rounded-[2rem] font-black uppercase text-sm tracking-[0.2em] transition-all flex items-center justify-center gap-3 border-2 ${
                        isSessionActive 
                        ? 'bg-red-600/10 border-red-600 text-red-500' 
                        : 'bg-theme-primary border-theme-primary text-white shadow-xl shadow-theme-glow'
                      }`}
                    >
                      <i className={`fa-solid ${isSessionActive ? 'fa-stop animate-pulse' : 'fa-play'}`}></i>
                      {isSessionActive ? 'End Phase' : 'Log Start'}
                    </button>
                  </div>
               </div>
            </div>

            <SectionHeader icon="fa-solid fa-fire-flame-curved" title="Step 1: The Ignition" colorClass="text-theme-primary" />
            <div className="bg-theme-card/30 border border-slate-800/30 rounded-3xl p-8 mb-10 transition-all">
               <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-6">
                  <div className="max-w-xl">
                    <span className="text-[9px] font-black text-theme-primary uppercase tracking-widest block mb-2">Trainer's Insight</span>
                    <p className="text-lg leading-relaxed italic font-medium opacity-80" style={{ color: 'var(--text-main)' }}>"{currentWorkout.warmUp.importance}"</p>
                  </div>
                  <button onClick={() => toggleManual('warmUp')} className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shrink-0 ${checklist.warmUp ? 'bg-emerald-600 text-white' : 'bg-slate-800/50 text-slate-500'}`}>
                    {checklist.warmUp ? <><i className="fa-solid fa-check mr-2"></i> Ignition Ready</> : 'Mark Ready'}
                  </button>
               </div>
               <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentWorkout.warmUp.exercises.map((ex, i) => (
                    <li key={i} className="bg-theme-main/30 p-4 rounded-2xl border border-slate-800/30 flex items-center gap-4 group transition-all">
                      <div className="w-8 h-8 rounded-lg bg-theme-primary/10 flex items-center justify-center text-theme-primary font-black text-xs group-hover:bg-theme-primary group-hover:text-white transition-all">{i+1}</div>
                      <span className="text-sm font-bold opacity-80" style={{ color: 'var(--text-main)' }}>{ex}</span>
                    </li>
                  ))}
               </ul>
            </div>

            <SectionHeader icon="fa-solid fa-bolt" title="Step 2: Hypertrophy" colorClass="text-theme-primary" />
            <div className="mb-12">
              {currentWorkout.mainWorkout.map((ex, i) => (
                <ExerciseCard key={i} exercise={ex} onToggleComplete={(done) => toggleExercise(ex.name, done)} />
              ))}
            </div>

            <NutritionSection workout={currentWorkout} />

            <SectionHeader icon="fa-solid fa-list-check" title="Step 3: Accountability Log" colorClass="text-emerald-500" />
            <div className="bg-theme-card border-2 border-slate-800/30 rounded-[2.5rem] p-10 mb-16 shadow-2xl relative transition-all">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                 <div className="space-y-6">
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Mandatory Milestones</h4>
                    {[
                      { key: 'warmUp', label: 'Ignition Warm-up', desc: 'Blood flow & joint prep', manual: true },
                      { key: 'exercises', label: 'Main Split Targets', desc: `${completedExercises.length}/${currentWorkout.mainWorkout.length} Exercises`, manual: false },
                      { key: 'coolDown', label: 'Recovery Protocol', desc: 'Static stretches finished', manual: true }
                    ].map((item) => (
                      <div key={item.key} className="flex items-start gap-5">
                         {item.manual ? (
                           <button onClick={() => toggleManual(item.key as any)} className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-all ${checklist[item.key as keyof typeof checklist] ? 'bg-emerald-500 border-emerald-500' : 'bg-transparent border-slate-800'}`}>
                              {checklist[item.key as keyof typeof checklist] && <i className="fa-solid fa-check text-white"></i>}
                           </button>
                         ) : (
                           <div className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-all ${checklist[item.key as keyof typeof checklist] ? 'bg-emerald-500 border-emerald-500' : 'bg-slate-800/50 border-slate-800'}`}>
                              {checklist[item.key as keyof typeof checklist] ? <i className="fa-solid fa-check text-white"></i> : <i className="fa-solid fa-lock text-slate-600 text-xs"></i>}
                           </div>
                         )}
                         <div><p className={`font-black text-xl transition-all ${checklist[item.key as keyof typeof checklist] ? 'text-slate-500 line-through' : ''}`} style={{ color: checklist[item.key as keyof typeof checklist] ? undefined : 'var(--text-main)' }}>{item.label}</p><p className="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-widest">{item.desc}</p></div>
                      </div>
                    ))}
                 </div>
                 <div className="space-y-6">
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Quality & Intake</h4>
                    <div className="flex items-start gap-5">
                       <button onClick={() => toggleManual('form')} className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-all ${checklist.form ? 'bg-theme-primary border-theme-primary' : 'bg-transparent border-slate-800'}`}>
                          {checklist.form && <i className="fa-solid fa-star text-white"></i>}
                       </button>
                       <div><p className={`font-black text-xl transition-all ${checklist.form ? 'text-slate-500 line-through' : ''}`} style={{ color: checklist.form ? undefined : 'var(--text-main)' }}>Form Integrity</p><p className="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-widest">Zero momentum / Full ROM</p></div>
                    </div>
                    <div className="flex items-start gap-5">
                       <div className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-all ${checklist.water ? 'bg-theme-accent border-theme-accent' : 'bg-slate-800/50 border-slate-800'}`}>
                          {checklist.water ? <i className="fa-solid fa-droplet text-theme-main"></i> : <span className="text-slate-500 text-xs font-black">{waterCount}/4</span>}
                       </div>
                       <div><p className={`font-black text-xl transition-all ${checklist.water ? 'text-slate-500 line-through' : ''}`} style={{ color: checklist.water ? undefined : 'var(--text-main)' }}>Hydration Goal</p><p className="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-widest">Sip water consistently</p></div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="mb-12">
               <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white"><i className="fa-solid fa-chart-line text-xl"></i></div>
                  <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter leading-none" style={{ color: 'var(--text-main)' }}>Metabolic <span className="text-emerald-500">Hub</span></h2>
               </div>
               <p className="text-slate-500 text-lg max-w-2xl font-medium opacity-80">Precision fueling for an 8-day hyper-performance cycle.</p>
             </div>
             <CalorieTracker />
          </div>
        )}

        {/* Floating Mobile Dock */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-theme-card/90 backdrop-blur-2xl border-t border-slate-800/50 z-[45] transition-all">
           <div className="max-w-4xl mx-auto flex flex-col gap-4">
             <div className="md:hidden flex bg-theme-main/50 p-1 rounded-2xl border border-slate-800/50 mb-2">
                <button onClick={() => setCurrentView('workout')} className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase transition-all ${currentView === 'workout' ? 'bg-theme-primary text-white shadow-lg shadow-theme-glow' : 'text-slate-500'}`}><i className="fa-solid fa-dumbbell mr-2"></i> Training</button>
                <button onClick={() => setCurrentView('nutrition')} className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase transition-all ${currentView === 'nutrition' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-500'}`}><i className="fa-solid fa-utensils mr-2"></i> Metabolism</button>
             </div>
             {!isChecklistComplete ? (
               <div className="bg-slate-800/10 text-slate-500 text-center py-6 rounded-3xl font-black uppercase text-xs border border-slate-800/30 tracking-[0.2em]">Verify all milestones to advance Phase</div>
             ) : (
               <button onClick={handleNextDay} className="w-full bg-theme-primary hover:bg-theme-primary/90 text-white font-black py-6 rounded-3xl text-xl uppercase tracking-[0.1em] flex items-center justify-center gap-6 group shadow-2xl shadow-theme-glow">Titan Phase Complete <i className="fa-solid fa-arrow-right group-hover:translate-x-3 transition-transform"></i></button>
             )}
           </div>
        </div>
      </main>
    </div>
  );
};

export default App;
