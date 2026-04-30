
import React, { useState, useEffect, useRef } from 'react';

interface RestTimerProps {
  initialSeconds: number;
  onComplete?: () => void;
}

const RestTimer: React.FC<RestTimerProps> = ({ initialSeconds, onComplete }) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // Sync timer when the workout/exercise (and thus initialSeconds) changes
  useEffect(() => {
    setSeconds(initialSeconds);
    setIsActive(false);
    setIsFinished(false);
  }, [initialSeconds]);

  useEffect(() => {
    let interval: number | undefined;
    
    if (isActive && seconds > 0) {
      setIsFinished(false);
      interval = window.setInterval(() => {
        setSeconds((s) => s - 1);
      }, 1000);
    } else if (seconds === 0 && isActive) {
      setIsActive(false);
      setIsFinished(true);
      if (onComplete) onComplete();
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds, onComplete]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    if (seconds === 0) setSeconds(initialSeconds);
    setIsActive(true);
    setIsFinished(false);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setSeconds(initialSeconds);
    setIsFinished(false);
  };

  // Determine visual theme based on state
  let containerClasses = "bg-slate-950/90 border transition-all duration-500 shadow-2xl overflow-hidden relative";
  let timerTextClasses = "text-6xl font-black mb-2 tabular-nums transition-all duration-500 tracking-tight";
  let statusText = "Awaiting Recovery";
  let statusColor = "text-slate-500";

  if (isFinished) {
    containerClasses += " border-emerald-500 shadow-emerald-900/40 ring-4 ring-emerald-500/20";
    timerTextClasses += " text-emerald-500 animate-bounce";
    statusText = "Recovery Complete! Next Set!";
    statusColor = "text-emerald-400";
  } else if (isActive) {
    containerClasses += " border-orange-500 shadow-orange-900/60";
    timerTextClasses += " text-orange-500 scale-105";
    statusText = "Focus on Deep Breathing";
    statusColor = "text-orange-400";
  } else if (seconds < initialSeconds && seconds > 0) {
    containerClasses += " border-slate-700 shadow-black/40";
    timerTextClasses += " text-slate-300";
    statusText = "Recovery Interval Paused";
    statusColor = "text-slate-400";
  } else {
    containerClasses += " border-slate-800 shadow-black/20";
    timerTextClasses += " text-slate-500";
    statusText = "Ready to Reset";
    statusColor = "text-slate-600";
  }

  return (
    <div className={`flex flex-col items-center justify-center p-8 rounded-[2rem] ${containerClasses}`}>
      {/* Dynamic Background Glow */}
      {isActive && (
        <div className="absolute inset-0 bg-orange-600/10 animate-pulse pointer-events-none"></div>
      )}
      
      <div className={`text-[11px] font-black uppercase tracking-[0.3em] mb-4 ${statusColor} transition-colors duration-500 flex items-center gap-3`}>
        {isFinished ? (
          <i className="fa-solid fa-circle-check text-emerald-500"></i>
        ) : (
          <i className={`fa-solid ${isActive ? 'fa-hourglass-half animate-spin' : 'fa-hourglass-start'}`}></i>
        )}
        {statusText}
      </div>

      <div className={timerTextClasses}>
        {formatTime(seconds)}
      </div>

      {/* Control Module */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-[360px] mt-6 relative z-10">
        <button
          onClick={handleStart}
          disabled={isActive && seconds > 0}
          className={`flex flex-col items-center justify-center gap-1.5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all transform active:scale-95 border-2 ${
            isActive && seconds > 0
            ? 'bg-slate-900/50 border-slate-800 text-slate-700 cursor-not-allowed'
            : 'bg-orange-600 border-orange-500 text-white shadow-lg shadow-orange-900/40 hover:bg-orange-500'
          }`}
        >
          <i className="fa-solid fa-play text-lg"></i>
          <span>Start</span>
        </button>

        <button
          onClick={handlePause}
          disabled={!isActive}
          className={`flex flex-col items-center justify-center gap-1.5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all transform active:scale-95 border-2 ${
            !isActive
            ? 'bg-slate-900/50 border-slate-800 text-slate-700 cursor-not-allowed'
            : 'bg-slate-800 border-slate-700 text-slate-200 shadow-xl hover:bg-slate-700'
          }`}
        >
          <i className="fa-solid fa-pause text-lg"></i>
          <span>Pause</span>
        </button>
        
        <button
          onClick={handleReset}
          className="flex flex-col items-center justify-center gap-1.5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest bg-slate-900/80 text-slate-400 border-2 border-slate-800 hover:text-white hover:border-slate-600 transition-all transform active:scale-95 shadow-lg"
        >
          <i className="fa-solid fa-rotate-left text-lg"></i>
          <span>Reset</span>
        </button>
      </div>

      {/* Progress Visualization */}
      <div className="w-full h-1.5 bg-slate-900 mt-8 rounded-full overflow-hidden border border-slate-800/50">
        <div 
          className={`h-full transition-all duration-1000 ease-linear shadow-[0_0_15px_rgba(234,88,12,0.5)] ${isFinished ? 'bg-emerald-500' : 'bg-orange-600'}`}
          style={{ width: `${(seconds / initialSeconds) * 100}%` }}
        ></div>
      </div>
    </div>
  );
};

export default RestTimer;
