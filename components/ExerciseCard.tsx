
import React, { useState, useEffect } from 'react';
import { Exercise } from '../types';
import VideoPlayer from './VideoPlayer';
import RestTimer from './RestTimer';

interface ExerciseCardProps {
  exercise: Exercise;
  onToggleComplete?: (completed: boolean) => void;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, onToggleComplete }) => {
  const [activeExercise, setActiveExercise] = useState<Exercise>(exercise);
  const [showAlts, setShowAlts] = useState(false);
  const [showRestTimer, setShowRestTimer] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    setActiveExercise(exercise);
    setShowAlts(false);
    setShowRestTimer(false);
    setIsCompleted(false);
  }, [exercise]);

  const handleSwap = (selectedAlt: Exercise) => {
    const pool = [exercise, ...(exercise.alternatives || [])];
    const newActive: Exercise = {
      ...selectedAlt,
      alternatives: pool.filter(ex => ex.name !== selectedAlt.name)
    };
    setActiveExercise(newActive);
    setShowAlts(false);
  };

  const toggleComplete = () => {
    const nextValue = !isCompleted;
    setIsCompleted(nextValue);
    if (onToggleComplete) onToggleComplete(nextValue);
  };

  const parseRestSeconds = (restStr: string): number => {
    const match = restStr.match(/\d+/);
    return match ? parseInt(match[0], 10) : 60;
  };

  const hasAlternatives = exercise.alternatives && exercise.alternatives.length > 0;

  return (
    <div className={`transition-all duration-500 border rounded-3xl p-6 mb-10 shadow-2xl group relative overflow-hidden ${
      isCompleted 
      ? 'bg-emerald-900/10 border-emerald-500/50 opacity-90' 
      : 'bg-theme-card/40 border-slate-700/50 hover:bg-theme-card/80'
    }`}>
      {/* Dynamic Glow */}
      <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl -mr-16 -mt-16 transition-all duration-500 ${isCompleted ? 'bg-emerald-500/10' : 'bg-theme-primary/5 group-hover:bg-theme-primary/10'}`}></div>

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 gap-6">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h3 className={`text-3xl font-black tracking-tight leading-none transition-colors ${isCompleted ? 'text-emerald-400' : ''}`} style={{ color: isCompleted ? undefined : 'var(--text-main)' }}>
                {activeExercise.name}
              </h3>
              {isCompleted && <i className="fa-solid fa-circle-check text-emerald-500 text-xl animate-bounce"></i>}
              {!isCompleted && hasAlternatives && (
                <button 
                  onClick={() => setShowAlts(!showAlts)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                    showAlts 
                    ? 'bg-theme-primary text-white shadow-lg shadow-theme-glow' 
                    : 'bg-slate-900/50 text-slate-400 hover:text-theme-primary hover:bg-slate-800/50 border border-slate-700/50'
                  }`}
                >
                  <i className={`fa-solid fa-shuffle ${showAlts ? 'rotate-180' : ''} transition-transform`}></i>
                  {showAlts ? 'Close' : 'Swap'}
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className={`inline-block px-3 py-1 text-[10px] font-black rounded-md border uppercase tracking-widest transition-all ${
                isCompleted 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                : 'bg-theme-primary/10 text-theme-primary border-theme-primary/20'
              }`}>
                {activeExercise.target}
              </span>
            </div>
          </div>

          <div className="flex gap-3 text-sm font-bold shrink-0">
            <div className="flex flex-col items-center bg-theme-main/30 px-5 py-3 rounded-2xl border border-slate-700/50 min-w-[70px]">
              <span className="text-slate-500 uppercase text-[9px] mb-1 tracking-widest">Sets</span>
              <span className="text-xl font-black" style={{ color: 'var(--text-main)' }}>{activeExercise.sets}</span>
            </div>
            <div className="flex flex-col items-center bg-theme-main/30 px-5 py-3 rounded-2xl border border-slate-700/50 min-w-[70px]">
              <span className="text-slate-500 uppercase text-[9px] mb-1 tracking-widest">Reps</span>
              <span className="text-xl font-black" style={{ color: 'var(--text-main)' }}>{activeExercise.reps}</span>
            </div>
            <button 
              onClick={() => setShowRestTimer(!showRestTimer)}
              className={`flex flex-col items-center px-5 py-3 rounded-2xl border min-w-[70px] transition-all ${
                showRestTimer 
                ? 'bg-theme-primary/20 border-theme-primary' 
                : 'bg-theme-main/30 border-slate-700/50 hover:border-theme-primary/50'
              }`}
            >
              <span className="text-slate-500 uppercase text-[9px] mb-1 tracking-widest">Rest</span>
              <span className={`text-lg font-black ${showRestTimer ? 'text-theme-primary' : ''}`} style={{ color: showRestTimer ? undefined : 'var(--text-main)' }}>{activeExercise.rest}</span>
            </button>
          </div>
        </div>

        {showRestTimer && (
          <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
            <RestTimer initialSeconds={parseRestSeconds(activeExercise.rest)} />
          </div>
        )}

        {showAlts && !isCompleted && hasAlternatives && (
          <div className="mb-8 p-6 bg-theme-main/80 border border-theme-primary/20 rounded-2xl animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center gap-2 mb-4">
              <i className="fa-solid fa-arrows-spin text-theme-primary"></i>
              <h4 className="text-sm font-black uppercase tracking-widest" style={{ color: 'var(--text-main)' }}>Select Variation</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeExercise.alternatives?.map((alt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSwap(alt)}
                  className="group/alt relative px-4 py-3 bg-slate-900/50 hover:bg-theme-primary border border-slate-700/50 hover:border-theme-primary rounded-xl transition-all text-left"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-200 group-hover/alt:text-white transition-colors">{alt.name}</span>
                    <span className="text-[9px] text-slate-500 group-hover/alt:text-white/80 uppercase font-black tracking-widest transition-colors">{alt.target}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {!isCompleted && <VideoPlayer videoUrl={activeExercise.videoUrl} />}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-6 rounded-full bg-theme-primary/20 flex items-center justify-center border border-theme-primary/30">
                <i className="fa-solid fa-play text-theme-primary text-[10px]"></i>
              </div>
              <h4 className="font-black uppercase text-xs tracking-widest" style={{ color: 'var(--text-main)' }}>Execution Protocol</h4>
            </div>
            <ul className="space-y-4">
              {activeExercise.execution.map((step, idx) => (
                <li key={idx} className="flex gap-4 items-start group/step">
                  <span className={`flex-none w-6 h-6 rounded-lg bg-theme-main/50 border flex items-center justify-center text-[10px] font-black transition-all ${isCompleted ? 'border-emerald-500/50 text-emerald-500' : 'border-slate-700/50 text-theme-primary group-hover/step:border-theme-primary'}`}>
                    {idx + 1}
                  </span>
                  <p className={`text-sm leading-relaxed pt-0.5 transition-colors ${isCompleted ? 'text-slate-500' : 'opacity-80'}`} style={{ color: isCompleted ? undefined : 'var(--text-main)' }}>{step}</p>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="space-y-8">
            <div className={`border-l-4 p-5 rounded-r-2xl transition-all ${isCompleted ? 'bg-emerald-500/5 border-emerald-500/50' : 'bg-theme-accent/5 border-theme-accent'}`}>
              <h4 className={`font-black uppercase text-[10px] mb-2 tracking-widest flex items-center gap-2 transition-colors ${isCompleted ? 'text-emerald-500/70' : 'text-theme-accent'}`}>
                <i className="fa-solid fa-wind"></i> Breathing Tempo
              </h4>
              <p className={`text-sm leading-relaxed transition-colors ${isCompleted ? 'text-slate-500' : 'opacity-80'}`} style={{ color: isCompleted ? undefined : 'var(--text-main)' }}>{activeExercise.breathing}</p>
            </div>
            
            <button
              onClick={toggleComplete}
              className={`w-full py-4 rounded-xl font-black uppercase tracking-widest transition-all transform active:scale-95 flex items-center justify-center gap-3 border-2 ${
                isCompleted 
                ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-900/40' 
                : 'bg-slate-900/50 border-slate-700/50 text-slate-500 hover:border-emerald-500/50 hover:text-emerald-500 hover:bg-emerald-600/10'
              }`}
            >
              <i className={`fa-solid ${isCompleted ? 'fa-check-double' : 'fa-check'}`}></i>
              {isCompleted ? 'Exercise Finished' : 'Mark as Finished'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExerciseCard;
