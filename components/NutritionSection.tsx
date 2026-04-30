
import React from 'react';
import { WorkoutDay, MuscleGroup } from '../types';

interface NutritionSectionProps {
  workout: WorkoutDay;
}

const NutritionSection: React.FC<NutritionSectionProps> = ({ workout }) => {
  // Logic for dynamic elite tips based on muscle group
  const getEliteTip = () => {
    switch (workout.title) {
      case MuscleGroup.Legs:
        return "Leg day is metabolically expensive. Increase complex carb intake by 20% today to sustain intensity and prevent glycogen depletion.";
      case MuscleGroup.Back:
        return "Heavy pulling requires massive CNS support. Ensure your post-workout meal includes high-quality fats like avocado or walnuts.";
      case MuscleGroup.Chest:
        return "Focus on sodium intake pre-workout today. A slight increase in salt will improve your 'pump' and muscle-mind connection.";
      default:
        return "Consistency in your anabolic window is key. Aim to consume 30-40g of fast-acting protein within 60 minutes of your final set.";
    }
  };

  return (
    <div className="mt-16 mb-12">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600/20 flex items-center justify-center border border-emerald-600/30">
            <i className="fa-solid fa-utensils text-emerald-500 text-lg"></i>
          </div>
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Nutrition Protocol</h2>
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Optimized for {workout.title} Day</p>
          </div>
        </div>
        <div className="hidden sm:block bg-slate-900 px-4 py-2 rounded-full border border-slate-800">
           <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest flex items-center gap-2">
             <i className="fa-solid fa-shield-halved"></i> Verified Titan Stack
           </span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Pre-Workout: The Ignition */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group hover:border-emerald-500/30 transition-all duration-500">
          <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 blur-2xl group-hover:bg-yellow-500/10 transition-colors"></div>
          <div className="flex items-center gap-3 mb-4">
            <i className="fa-solid fa-fire-flame-simple text-yellow-500"></i>
            <h4 className="text-xs font-black text-white uppercase tracking-widest">The Ignition</h4>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">
            {workout.nutrition.pre}
          </p>
          <div className="pt-4 border-t border-slate-800/50">
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">Elite Stack</span>
            <p className="text-[11px] text-emerald-400 font-bold italic">Caffeine (200mg) + Citrulline Malate</p>
          </div>
        </div>

        {/* Post-Workout: Anabolic Window */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group hover:border-emerald-500/30 transition-all duration-500">
          <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 blur-2xl group-hover:bg-orange-500/10 transition-colors"></div>
          <div className="flex items-center gap-3 mb-4">
            <i className="fa-solid fa-shrimp text-orange-500"></i>
            <h4 className="text-xs font-black text-white uppercase tracking-widest">Anabolic Window</h4>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">
            {workout.nutrition.post}
          </p>
          <div className="pt-4 border-t border-slate-800/50">
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">Elite Stack</span>
            <p className="text-[11px] text-emerald-400 font-bold italic">Whey Isolate + 5g Creatine Monohydrate</p>
          </div>
        </div>

        {/* Hydration: The Plasma Sweep */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group hover:border-emerald-500/30 transition-all duration-500">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 blur-2xl group-hover:bg-blue-500/10 transition-colors"></div>
          <div className="flex items-center gap-3 mb-4">
            <i className="fa-solid fa-droplet text-blue-400"></i>
            <h4 className="text-xs font-black text-white uppercase tracking-widest">Plasma Sweep</h4>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">
            {workout.nutrition.hydration}
          </p>
          <div className="pt-4 border-t border-slate-800/50">
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">Elite Stack</span>
            <p className="text-[11px] text-emerald-400 font-bold italic">Intra-workout Electrolytes + BCAAs</p>
          </div>
        </div>
      </div>
      
      {/* Dynamic Pro Tip Banner */}
      <div className="mt-8 p-6 bg-emerald-600/5 border-2 border-emerald-600/10 rounded-[2rem] flex items-center gap-6 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500"></div>
        <div className="hidden sm:flex w-12 h-12 rounded-full bg-emerald-600 flex-shrink-0 items-center justify-center text-white text-xl">
           <i className="fa-solid fa-brain"></i>
        </div>
        <div>
          <h5 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">Personal Trainer Wisdom</h5>
          <p className="text-slate-300 text-sm leading-relaxed italic">
            "{getEliteTip()}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default NutritionSection;
