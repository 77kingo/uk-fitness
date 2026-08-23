import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Copy, Check, Download } from 'lucide-react';

interface ExerciseDetail {
  name: string;
  setsReps: string;
  rest: string;
  focus: string;
}

interface DayRoutine {
  dayName: string;
  focus: string;
  exercises: ExerciseDetail[];
}

interface TrainingSplit {
  id: string;
  title: string;
  daysPerWeek: number;
  goal: string;
  level: string;
  description: string;
  schedule: DayRoutine[];
}

const SPLITS: TrainingSplit[] = [
  {
    id: 'ppl',
    title: 'Apex Push • Pull • Legs',
    daysPerWeek: 6,
    goal: 'Hypertrophy & Raw Muscle Mass',
    level: 'Intermediate to Advanced',
    description:
      'The gold standard hypertrophy framework designed for maximum muscle protein synthesis with dedicated push, pull, and leg days repeated twice per week.',
    schedule: [
      {
        dayName: 'Day 1: Heavy Push (Chest, Delts, Triceps)',
        focus: 'Compound pressing & shoulder hypertrophy',
        exercises: [
          { name: 'Barbell Flat Bench Press', setsReps: '4 Sets x 6–8 Reps', rest: '2–3 Min', focus: 'Heavy Chest & Anterior Delts' },
          { name: 'Incline Dumbbell Press (30°)', setsReps: '3 Sets x 8–10 Reps', rest: '90 Sec', focus: 'Upper Chest Clavicular Head' },
          { name: 'Standing Dumbbell Lateral Raises', setsReps: '4 Sets x 12–15 Reps', rest: '60 Sec', focus: 'Medial Delt Width' },
          { name: 'Overhead Cable Tricep Extension', setsReps: '3 Sets x 10–12 Reps', rest: '60 Sec', focus: 'Tricep Long Head' },
        ],
      },
      {
        dayName: 'Day 2: Heavy Pull (Back, Rear Delts, Biceps)',
        focus: 'Vertical & horizontal pulling power',
        exercises: [
          { name: 'Conventional Deadlift', setsReps: '3 Sets x 5 Reps', rest: '3 Min', focus: 'Posterior Chain & Spinal Erectors' },
          { name: 'Weighted Neutral-Grip Pull-Ups', setsReps: '4 Sets x 6–8 Reps', rest: '2 Min', focus: 'Lat Width & Upper Back' },
          { name: 'Chest-Supported T-Bar Row', setsReps: '3 Sets x 8–10 Reps', rest: '90 Sec', focus: 'Mid-Back Thickness & Rhomboids' },
          { name: 'Incline Incline Dumbbell Bicep Curls', setsReps: '3 Sets x 10–12 Reps', rest: '60 Sec', focus: 'Bicep Peak Long Head' },
        ],
      },
      {
        dayName: 'Day 3: Quad & Hamstring Dominance',
        focus: 'Lower body foundation & core bracing',
        exercises: [
          { name: 'Barbell Back Squat', setsReps: '4 Sets x 6–8 Reps', rest: '3 Min', focus: 'Quads & Gluteal Drive' },
          { name: 'Romanian Deadlift (RDL)', setsReps: '3 Sets x 8–10 Reps', rest: '2 Min', focus: 'Hamstring Stretch & Hip Hinge' },
          { name: 'Bulgarian Split Squats', setsReps: '3 Sets x 10 Reps/Leg', rest: '90 Sec', focus: 'Unilateral Quad Stability' },
          { name: 'Standing Calibrated Calf Raises', setsReps: '4 Sets x 15 Reps', rest: '45 Sec', focus: 'Gastrocnemius Power' },
        ],
      },
    ],
  },
  {
    id: 'upper_lower',
    title: 'Titan Upper / Lower Powerbuild',
    daysPerWeek: 4,
    goal: 'Strength & Functional Power',
    level: 'All Athletic Levels',
    description:
      'Ideal balance of heavy compound strength progression and optimal recovery. Trains every muscle group twice every 7 days.',
    schedule: [
      {
        dayName: 'Day 1: Upper Body Strength',
        focus: 'Heavy pressing, heavy rows & arm accessory',
        exercises: [
          { name: 'Barbell Overhead Press (OHP)', setsReps: '4 Sets x 5 Reps', rest: '2.5 Min', focus: 'Deltoids & Core Lockout' },
          { name: 'Pendlay Barbell Rows', setsReps: '4 Sets x 6 Reps', rest: '2 Min', focus: 'Explosive Upper Back' },
          { name: 'Weighted Dips', setsReps: '3 Sets x 8–10 Reps', rest: '90 Sec', focus: 'Lower Chest & Triceps' },
          { name: 'Barbell EZ-Bar Skull Crushers', setsReps: '3 Sets x 10 Reps', rest: '60 Sec', focus: 'Triceps Mass' },
        ],
      },
      {
        dayName: 'Day 2: Lower Body Power',
        focus: 'Squats, deadlift variations & core',
        exercises: [
          { name: 'Front Squat (Olympic Clean Grip)', setsReps: '4 Sets x 5 Reps', rest: '2.5 Min', focus: 'Quad Drive & Thoracic Strength' },
          { name: 'Snatch-Grip Deadlifts', setsReps: '3 Sets x 6 Reps', rest: '2.5 Min', focus: 'Upper Back & Hamstrings' },
          { name: 'Leg Press (Wide Stance)', setsReps: '3 Sets x 12 Reps', rest: '90 Sec', focus: 'Adductors & Glutes' },
          { name: 'Hanging Leg Raises to Bar', setsReps: '3 Sets x 12 Reps', rest: '60 Sec', focus: 'Anterior Core' },
        ],
      },
    ],
  },
  {
    id: 'fat_shred',
    title: 'Inferno Athletic Conditioning',
    daysPerWeek: 5,
    goal: 'Fat Loss & High Aerobic Output',
    level: 'Intermediate',
    description:
      'High density training pairing multi-joint athletic lifts with high-octane sled sprints and metabolic recovery cycles.',
    schedule: [
      {
        dayName: 'Day 1: Metabolic Compound Density',
        focus: 'Short rest periods & cardiac load',
        exercises: [
          { name: 'Trap Bar Deadlift (High Handles)', setsReps: '4 Sets x 10 Reps', rest: '60 Sec', focus: 'Full Body Power' },
          { name: 'Dumbbell Thrusters (Squat to Press)', setsReps: '4 Sets x 12 Reps', rest: '60 Sec', focus: 'Cardiovascular Threshold' },
          { name: 'Assault Bike Sprint Intervals', setsReps: '8 Rounds x 20s Max / 40s Rest', rest: '40 Sec', focus: 'Anaerobic Lactic Acid Clearance' },
        ],
      },
    ],
  },
];

export const CustomSplitBuilder: React.FC = () => {
  const [selectedSplitIdx, setSelectedSplitIdx] = useState(0);
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const split = SPLITS[selectedSplitIdx];
  const activeDay = split.schedule[selectedDayIdx] || split.schedule[0];

  const handleCopy = () => {
    const text = `=== UK FITNESS TRAINING SPLIT: ${split.title} ===\nGoal: ${split.goal}\nDays/Week: ${split.daysPerWeek}\n\n` +
      split.schedule.map((day) => `${day.dayName}\nFocus: ${day.focus}\n` + day.exercises.map((e) => `• ${e.name} - ${e.setsReps} (Rest: ${e.rest})`).join('\n')).join('\n\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const text = `=== UK FITNESS TRAINING SPLIT: ${split.title} ===\nGoal: ${split.goal}\nDays/Week: ${split.daysPerWeek}\n\n` +
      split.schedule.map((day) => `${day.dayName}\nFocus: ${day.focus}\n` + day.exercises.map((e) => `• ${e.name} - ${e.setsReps} (Rest: ${e.rest})`).join('\n')).join('\n\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `UK_Fitness_${split.id}_Split.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-10 border border-gray-800 max-w-6xl mx-auto relative overflow-hidden bg-brand-dark/95 shadow-2xl">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-neon/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center gap-2 bg-brand-neon/10 border border-brand-neon/20 px-3.5 py-1.5 rounded-full text-brand-neon font-black text-xs uppercase tracking-widest">
          <Sparkles className="h-4 w-4" />
          <span>Curated Coaching System</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
          Custom Workout Split Builder
        </h2>
        <p className="text-gray-400 text-sm">
          Select proven athletic splits calibrated for hypertrophy, strength powerbuilding, or rapid metabolic fat shred.
        </p>
      </div>

      {/* Split Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        {SPLITS.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => {
              setSelectedSplitIdx(idx);
              setSelectedDayIdx(0);
            }}
            className={`p-4 rounded-2xl text-left border transition-all ${
              selectedSplitIdx === idx
                ? 'bg-brand-neon/15 border-brand-neon text-white shadow-neon-glow'
                : 'bg-black/40 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black uppercase text-brand-neon">{s.daysPerWeek} Days / Week</span>
              <span className="text-[10px] bg-black/60 px-2 py-0.5 rounded text-gray-400 font-bold">{s.level}</span>
            </div>
            <h4 className="text-base font-black text-white uppercase">{s.title}</h4>
            <p className="text-[11px] text-gray-400 mt-1 line-clamp-1">{s.goal}</p>
          </button>
        ))}
      </div>

      {/* Active Split Overview Card */}
      <div className="bg-black/50 border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-6 mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-800 pb-4">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-brand-neon">Selected Framework</span>
            <h3 className="text-2xl font-black text-white uppercase">{split.title}</h3>
            <p className="text-xs text-gray-400 mt-0.5">{split.description}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-4 py-2 rounded-xl bg-gray-900 border border-gray-800 hover:border-brand-neon text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="h-4 w-4 text-brand-neon" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied Split!' : 'Copy Routine'}</span>
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-xl bg-gray-900 border border-gray-800 hover:border-brand-neon text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              {downloaded ? <Check className="h-4 w-4 text-brand-neon" /> : <Download className="h-4 w-4" />}
              <span>{downloaded ? 'Downloaded!' : 'Export Plan (.txt)'}</span>
            </button>
          </div>
        </div>

        {/* Day Selector Pills */}
        <div className="flex flex-wrap gap-2">
          {split.schedule.map((day, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedDayIdx(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all border ${
                selectedDayIdx === idx
                  ? 'bg-brand-neon text-brand-dark border-brand-neon shadow-sm'
                  : 'bg-brand-dark text-gray-400 border-gray-800 hover:text-white'
              }`}
            >
              {day.dayName.split(':')[0]}
            </button>
          ))}
        </div>

        {/* Exercises Table */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay.dayName}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-3"
          >
            <div className="flex items-center justify-between bg-brand-neon/10 border border-brand-neon/20 px-4 py-2.5 rounded-xl">
              <span className="text-xs font-black text-brand-neon uppercase">{activeDay.dayName}</span>
              <span className="text-[11px] text-gray-300 font-bold">🎯 {activeDay.focus}</span>
            </div>

            <div className="space-y-2">
              {activeDay.exercises.map((ex, i) => (
                <div
                  key={i}
                  className="bg-brand-dark/70 border border-gray-800/90 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 hover:border-gray-700 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-brand-neon">{i + 1}.</span>
                      <h5 className="text-sm sm:text-base font-black text-white">{ex.name}</h5>
                    </div>
                    <span className="text-xs text-gray-400 block font-medium">Target: {ex.focus}</span>
                  </div>

                  <div className="flex items-center gap-4 text-xs shrink-0 bg-black/50 px-4 py-2 rounded-xl border border-white/5">
                    <div>
                      <span className="text-[10px] text-gray-500 font-bold block uppercase">Protocol</span>
                      <span className="font-black text-white">{ex.setsReps}</span>
                    </div>
                    <div className="border-l border-white/10 pl-4">
                      <span className="text-[10px] text-gray-500 font-bold block uppercase">Rest</span>
                      <span className="font-black text-brand-neon">{ex.rest}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
