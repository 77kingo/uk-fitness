import React, { useState } from 'react';
import { Dumbbell, Trophy, Activity } from 'lucide-react';

export const OneRepMaxCalculator: React.FC = () => {
  const [lift, setLift] = useState<'squat' | 'bench' | 'deadlift' | 'ohp'>('bench');
  const [weightKg, setWeightKg] = useState<number>(100);
  const [reps, setReps] = useState<number>(5);

  // Epley Formula: 1RM = weight * (1 + reps / 30)
  const calculated1RM = reps === 1 ? weightKg : Math.round(weightKg * (1 + reps / 30));

  // Percentage calculations
  const percentages = [
    { pct: 100, reps: '1 Rep (Max)', weight: calculated1RM },
    { pct: 95, reps: '2 Reps', weight: Math.round(calculated1RM * 0.95) },
    { pct: 90, reps: '3–4 Reps', weight: Math.round(calculated1RM * 0.9) },
    { pct: 85, reps: '5–6 Reps', weight: Math.round(calculated1RM * 0.85) },
    { pct: 80, reps: '7–8 Reps', weight: Math.round(calculated1RM * 0.8) },
    { pct: 75, reps: '9–10 Reps', weight: Math.round(calculated1RM * 0.75) },
    { pct: 70, reps: '11–12 Reps', weight: Math.round(calculated1RM * 0.7) },
    { pct: 65, reps: '15+ Reps', weight: Math.round(calculated1RM * 0.65) },
  ];

  // Olympic Barbell Plate Math (20kg bar)
  const calculatePlates = (targetWeight: number) => {
    let weightPerSide = Math.max(0, (targetWeight - 20) / 2);
    const availablePlates = [
      { weight: 25, color: 'bg-red-600 text-white', label: '25' },
      { weight: 20, color: 'bg-blue-600 text-white', label: '20' },
      { weight: 15, color: 'bg-yellow-500 text-black', label: '15' },
      { weight: 10, color: 'bg-emerald-600 text-white', label: '10' },
      { weight: 5, color: 'bg-white text-black', label: '5' },
      { weight: 2.5, color: 'bg-zinc-700 text-white', label: '2.5' },
      { weight: 1.25, color: 'bg-zinc-800 text-white', label: '1.25' },
    ];

    const platesToLoad: { weight: number; color: string; label: string }[] = [];

    availablePlates.forEach((plate) => {
      while (weightPerSide >= plate.weight) {
        platesToLoad.push(plate);
        weightPerSide -= plate.weight;
      }
    });

    return platesToLoad;
  };

  const currentPlatesPerSide = calculatePlates(calculated1RM);

  // Strength tier
  const getStrengthTier = () => {
    if (lift === 'bench') {
      if (calculated1RM >= 140) return { tier: 'Elite Apex Athlete 🏆', color: 'text-brand-neon' };
      if (calculated1RM >= 110) return { tier: 'Advanced Lifter 🔥', color: 'text-emerald-400' };
      if (calculated1RM >= 85) return { tier: 'Intermediate Gym Floor 💪', color: 'text-blue-400' };
      return { tier: 'Foundational / Novice 🌱', color: 'text-gray-300' };
    }
    if (lift === 'deadlift') {
      if (calculated1RM >= 220) return { tier: 'Elite Apex Athlete 🏆', color: 'text-brand-neon' };
      if (calculated1RM >= 170) return { tier: 'Advanced Lifter 🔥', color: 'text-emerald-400' };
      if (calculated1RM >= 130) return { tier: 'Intermediate Gym Floor 💪', color: 'text-blue-400' };
      return { tier: 'Foundational / Novice 🌱', color: 'text-gray-300' };
    }
    if (lift === 'squat') {
      if (calculated1RM >= 180) return { tier: 'Elite Apex Athlete 🏆', color: 'text-brand-neon' };
      if (calculated1RM >= 140) return { tier: 'Advanced Lifter 🔥', color: 'text-emerald-400' };
      if (calculated1RM >= 105) return { tier: 'Intermediate Gym Floor 💪', color: 'text-blue-400' };
      return { tier: 'Foundational / Novice 🌱', color: 'text-gray-300' };
    }
    // OHP
    if (calculated1RM >= 90) return { tier: 'Elite Apex Athlete 🏆', color: 'text-brand-neon' };
    if (calculated1RM >= 70) return { tier: 'Advanced Lifter 🔥', color: 'text-emerald-400' };
    if (calculated1RM >= 55) return { tier: 'Intermediate Gym Floor 💪', color: 'text-blue-400' };
    return { tier: 'Foundational / Novice 🌱', color: 'text-gray-300' };
  };

  const strengthTier = getStrengthTier();

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-10 border border-gray-800 max-w-5xl mx-auto relative overflow-hidden bg-brand-dark/95 shadow-2xl">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-neon/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center gap-2 bg-brand-neon/10 border border-brand-neon/20 px-3.5 py-1.5 rounded-full text-brand-neon font-black text-xs uppercase tracking-widest">
          <Trophy className="h-4 w-4" />
          <span>Olympic Barbell Analytics</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
          1-Rep Max & Barbell Plate Calculator
        </h2>
        <p className="text-gray-400 text-sm">
          Calculate your true one-rep maximum lift, percentage loading matrix, and exact calibrated plates to rack on the bar.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: Inputs & Lift Controls */}
        <div className="lg:col-span-5 space-y-6 bg-black/40 p-6 rounded-2xl border border-gray-800">
          <h3 className="text-white font-black text-sm uppercase tracking-wider flex items-center gap-2">
            <Dumbbell className="h-4 w-4 text-brand-neon" />
            1. Select Lift & Submaximal Load
          </h3>

          {/* Lift selector */}
          <div>
            <label className="block text-xs font-black text-gray-400 uppercase tracking-wider mb-2">Compound Lift</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'bench', label: 'Bench Press' },
                { id: 'squat', label: 'Back Squat' },
                { id: 'deadlift', label: 'Deadlift' },
                { id: 'ohp', label: 'Overhead Press' },
              ].map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLift(l.id as any)}
                  className={`py-2.5 rounded-xl border text-xs font-black uppercase transition-all ${
                    lift === l.id
                      ? 'bg-brand-neon text-brand-dark border-brand-neon shadow-neon-glow'
                      : 'bg-gray-900 text-gray-400 border-gray-800 hover:text-white'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Inputs */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Weight Lifted (kg)</label>
              <input
                type="number"
                min={20}
                max={400}
                value={weightKg}
                onChange={(e) => setWeightKg(Math.max(20, Math.min(450, Number(e.target.value))))}
                className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white font-bold text-center focus:border-brand-neon focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Reps Completed</label>
              <input
                type="number"
                min={1}
                max={15}
                value={reps}
                onChange={(e) => setReps(Math.max(1, Math.min(15, Number(e.target.value))))}
                className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white font-bold text-center focus:border-brand-neon focus:outline-none"
              />
            </div>
          </div>

          {/* Big Result Badge */}
          <div className="p-5 rounded-2xl bg-brand-neon/10 border border-brand-neon/30 text-center space-y-1">
            <span className="text-[10px] font-black uppercase tracking-widest text-brand-neon block">
              Estimated 1-Rep Maximum
            </span>
            <div className="text-4xl sm:text-5xl font-black text-white tracking-tight">
              {calculated1RM} <span className="text-lg font-bold text-brand-neon">kg</span>
            </div>
            <span className={`text-xs font-black block pt-1 ${strengthTier.color}`}>
              {strengthTier.tier}
            </span>
          </div>

          {/* Olympic Plate Rack Visualizer */}
          <div className="space-y-2 pt-2">
            <span className="text-[11px] font-black text-gray-400 uppercase tracking-wider block">
              Plates to load per side (on 20kg bar):
            </span>
            <div className="p-4 bg-zinc-950 border border-gray-800 rounded-2xl flex items-center justify-center gap-1.5 flex-wrap min-h-[64px]">
              {/* Barbell sleeve */}
              <div className="w-8 h-3 bg-gray-500 rounded-l-md" title="Barbell Sleeve" />
              {currentPlatesPerSide.length === 0 ? (
                <span className="text-xs text-gray-500 font-bold">Barbell only (20kg)</span>
              ) : (
                currentPlatesPerSide.map((plate, idx) => (
                  <div
                    key={idx}
                    className={`h-12 w-6 rounded-md flex items-center justify-center text-[10px] font-black shadow-md ${plate.color}`}
                    title={`${plate.weight}kg plate`}
                  >
                    {plate.label}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: Percentage Matrix Chart */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
              <Activity className="h-4 w-4 text-brand-neon" />
              Training Load & Working Percentages
            </h4>
            <span className="text-xs text-gray-400 font-bold">Epley Standard</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {percentages.map((p) => (
              <div
                key={p.pct}
                className={`p-3.5 rounded-2xl border text-center transition-all ${
                  p.pct === 100
                    ? 'bg-brand-neon/15 border-brand-neon text-white shadow-sm'
                    : 'bg-black/40 border-gray-800/80 text-gray-300'
                }`}
              >
                <span className="text-[10px] font-black uppercase text-brand-neon block mb-0.5">
                  {p.pct}% 1RM
                </span>
                <span className="text-xl font-black text-white block">{p.weight} kg</span>
                <span className="text-[10px] text-gray-400 font-bold block mt-0.5">{p.reps}</span>
              </div>
            ))}
          </div>

          {/* Coaching Insight */}
          <div className="p-4 rounded-2xl bg-brand-dark/70 border border-gray-800 text-xs space-y-1.5 text-gray-300">
            <span className="font-black text-brand-neon uppercase tracking-wider block">
              💡 Powerlifting & Hypertrophy Loading Tip:
            </span>
            <p className="leading-relaxed text-gray-400">
              For maximal strength adaptations, train at <strong>85%–90% 1RM</strong> for 3–5 reps with 3-minute rest periods. For pure hypertrophy, train at <strong>70%–80% 1RM</strong> for 8–12 reps.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
