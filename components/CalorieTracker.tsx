
import React, { useState, useEffect } from 'react';
import { CalorieEntry } from '../types';

const CalorieTracker: React.FC = () => {
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('titan_nutri_goals');
    return saved ? JSON.parse(saved) : { kcal: 2500, p: 180, c: 250, f: 70 };
  });
  
  const [entries, setEntries] = useState<CalorieEntry[]>(() => {
    const saved = localStorage.getItem('titan_cal_entries');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [form, setForm] = useState({ name: '', kcal: '', p: '', c: '', f: '' });

  useEffect(() => {
    localStorage.setItem('titan_nutri_goals', JSON.stringify(goals));
    localStorage.setItem('titan_cal_entries', JSON.stringify(entries));
  }, [goals, entries]);

  const addEntry = (type: 'fuel' | 'burn', overrides?: Partial<CalorieEntry>) => {
    const kcal = overrides?.amount || parseInt(form.kcal, 10) || 0;
    if (kcal <= 0 && !overrides?.amount) return;

    const newEntry: CalorieEntry = {
      id: Math.random().toString(36).substr(2, 9),
      name: overrides?.name || form.name || (type === 'fuel' ? 'Quick Fuel' : 'Active Burn'),
      amount: kcal,
      protein: overrides?.protein || parseInt(form.p, 10) || 0,
      carbs: overrides?.carbs || parseInt(form.c, 10) || 0,
      fats: overrides?.fats || parseInt(form.f, 10) || 0,
      type,
      timestamp: Date.now()
    };

    setEntries([newEntry, ...entries]);
    setForm({ name: '', kcal: '', p: '', c: '', f: '' });
  };

  const totals = entries.reduce((acc, curr) => {
    if (curr.type === 'fuel') {
      acc.kcal += curr.amount;
      acc.p += curr.protein;
      acc.c += curr.carbs;
      acc.f += curr.fats;
    } else {
      acc.burned += curr.amount;
    }
    return acc;
  }, { kcal: 0, p: 0, c: 0, f: 0, burned: 0 });

  const remainingKcal = goals.kcal - totals.kcal + totals.burned;
  const progressKcal = Math.min((totals.kcal / (goals.kcal + totals.burned)) * 100, 100);

  const resetDay = () => {
    if (window.confirm("Start a new training day? This will clear all current logs.")) {
      setEntries([]);
    }
  };

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progressKcal / 100) * circumference;

  return (
    <div className="bg-slate-900 border-2 border-slate-800 rounded-[2.5rem] p-8 mb-12 shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/5 blur-[100px] pointer-events-none"></div>
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-600/20 flex items-center justify-center border border-orange-600/30">
            <i className="fa-solid fa-fire-glow text-orange-500 text-lg"></i>
          </div>
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Metabolic Engine</h2>
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Macro-Nutrient Performance</p>
          </div>
        </div>
        <button 
          onClick={resetDay}
          className="text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-red-400 transition-colors flex items-center gap-2"
        >
          <i className="fa-solid fa-rotate"></i> Reset Day
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Visual Core */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative">
            <svg className="w-48 h-48 transform -rotate-90">
              <circle cx="96" cy="96" r={radius} stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-800" />
              <circle
                cx="96" cy="96" r={radius} stroke="currentColor" strokeWidth="12" fill="transparent"
                strokeDasharray={circumference} style={{ strokeDashoffset: offset }} strokeLinecap="round"
                className={`transition-all duration-1000 ${remainingKcal < 0 ? 'text-red-500' : 'text-orange-500'}`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className={`text-4xl font-black tabular-nums ${remainingKcal < 0 ? 'text-red-500' : 'text-white'}`}>
                {remainingKcal}
              </span>
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">KCAL LEFT</span>
            </div>
          </div>

          {/* Macro Progress Bars */}
          <div className="w-full mt-8 space-y-4">
            {[
              { label: 'Protein', icon: 'fa-shrimp', val: totals.p, goal: goals.p, color: 'bg-emerald-500', text: 'text-emerald-400' },
              { label: 'Carbs', icon: 'fa-wheat-awn', val: totals.c, goal: goals.c, color: 'bg-blue-500', text: 'text-blue-400' },
              { label: 'Fats', icon: 'fa-droplet', val: totals.f, goal: goals.f, color: 'bg-yellow-500', text: 'text-yellow-400' },
            ].map(m => (
              <div key={m.label}>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-1.5">
                  <span className="text-slate-400 flex items-center gap-1.5"><i className={`fa-solid ${m.icon} ${m.text}`}></i> {m.label}</span>
                  <span className="text-white">{m.val}g / {m.goal}g</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${m.color} transition-all duration-700`} style={{ width: `${Math.min((m.val / m.goal) * 100, 100)}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Input & Control Panel */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-950/50 p-6 rounded-3xl border border-slate-800">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Precision Fueling</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <input 
                type="text" placeholder="Entry Name" value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
                className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-500 transition-colors"
              />
              <input 
                type="number" placeholder="Kcal Amount" value={form.kcal}
                onChange={e => setForm({...form, kcal: e.target.value})}
                className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-500 transition-colors"
              />
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <input type="number" placeholder="P (g)" value={form.p} onChange={e => setForm({...form, p: e.target.value})} className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs outline-none focus:border-emerald-500" />
              <input type="number" placeholder="C (g)" value={form.c} onChange={e => setForm({...form, c: e.target.value})} className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-500" />
              <input type="number" placeholder="F (g)" value={form.f} onChange={e => setForm({...form, f: e.target.value})} className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs outline-none focus:border-yellow-500" />
            </div>
            <button 
              onClick={() => addEntry('fuel')}
              className="w-full bg-orange-600 hover:bg-orange-500 text-white font-black uppercase text-xs py-3 rounded-xl tracking-widest shadow-lg shadow-orange-900/20 transition-all"
            >
              Log Performance Fuel
            </button>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
               <button onClick={() => addEntry('fuel', { name: 'Whey Shake', amount: 120, protein: 25, carbs: 3, fats: 1 })} className="bg-slate-800 hover:bg-slate-700 p-2 rounded-lg text-[9px] font-bold uppercase">Whey +25P</button>
               <button onClick={() => addEntry('fuel', { name: 'Chicken/Rice', amount: 550, protein: 45, carbs: 65, fats: 8 })} className="bg-slate-800 hover:bg-slate-700 p-2 rounded-lg text-[9px] font-bold uppercase">Meal +45P</button>
               <button onClick={() => addEntry('fuel', { name: 'Snack', amount: 150, protein: 5, carbs: 25, fats: 2 })} className="bg-slate-800 hover:bg-slate-700 p-2 rounded-lg text-[9px] font-bold uppercase">Carb +25C</button>
               <button onClick={() => addEntry('burn', { name: 'Intense Session', amount: 350 })} className="bg-blue-600/20 text-blue-400 border border-blue-600/30 p-2 rounded-lg text-[9px] font-bold uppercase">Burn -350</button>
            </div>
          </div>

          <div className="max-h-52 overflow-y-auto pr-2 custom-scrollbar">
            {entries.length === 0 ? (
              <p className="text-center py-10 text-[10px] text-slate-600 font-black uppercase tracking-widest border-2 border-dashed border-slate-800 rounded-2xl">Awaiting Intake Data...</p>
            ) : (
              <div className="space-y-2">
                {entries.map(entry => (
                  <div key={entry.id} className="bg-slate-950/40 border border-slate-800/50 p-3 rounded-xl flex justify-between items-center group/item">
                    <div className="flex items-center gap-3">
                       <i className={`fa-solid ${entry.type === 'fuel' ? 'fa-bolt text-emerald-500' : 'fa-person-running text-blue-500'} text-[10px]`}></i>
                       <div>
                          <p className="text-xs font-bold text-white leading-none mb-1">{entry.name}</p>
                          <div className="flex gap-2 text-[8px] font-black uppercase text-slate-500 tracking-tighter">
                            {entry.type === 'fuel' && <><span>{entry.protein}P</span><span>{entry.carbs}C</span><span>{entry.fats}F</span></>}
                            <span>{new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                       </div>
                    </div>
                    <div className="flex items-center gap-3">
                       <span className={`text-xs font-black tabular-nums ${entry.type === 'fuel' ? 'text-emerald-400' : 'text-blue-400'}`}>
                         {entry.type === 'fuel' ? '-' : '+'}{entry.amount}
                       </span>
                       <button onClick={() => setEntries(entries.filter(e => e.id !== entry.id))} className="opacity-0 group-hover/item:opacity-100 p-1 text-slate-600 hover:text-red-500 transition-all">
                         <i className="fa-solid fa-trash-can text-[10px]"></i>
                       </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalorieTracker;
