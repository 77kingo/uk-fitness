import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Flame, Heart, Sparkles, Shield, Coffee, Zap } from 'lucide-react';

interface GymZone {
  id: string;
  name: string;
  category: string;
  icon: React.ReactNode;
  tagline: string;
  description: string;
  coordinates: { x: number; y: number }; // percentage position on map
  specs: {
    equipment: string[];
    capacity: string;
    temperature: string;
    vibeSound: string;
  };
  image: string;
}

const GYM_ZONES: GymZone[] = [
  {
    id: 'strength',
    name: 'Heavy Iron & Eleiko Platforms',
    category: 'Strength Zone',
    icon: <Dumbbell className="h-5 w-5 text-brand-neon" />,
    tagline: 'Olympic lifting platforms, calibrated plates & heavy dumbbells up to 70kg',
    description:
      'Engineered for maximum power output. Features 4 full Eleiko competition platforms with sound-dampening drop zones, Hammer Strength ISO-lateral machines, and custom steel racks.',
    coordinates: { x: 22, y: 35 },
    specs: {
      equipment: ['Eleiko IPF Calibrated Plates', 'Hammer Strength ISO Lateral Racks', 'Custom Dumbbells 2kg–70kg', '3 Deadlift Jack Platforms'],
      capacity: '30 Athletes',
      temperature: '19°C (Optimized for PRs)',
      vibeSound: 'Heavy Phonk & Metal (160 BPM)',
    },
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hiit',
    name: 'HIIT Turf & Athletic Sled Track',
    category: 'Conditioning',
    icon: <Flame className="h-5 w-5 text-orange-400" />,
    tagline: '30-meter indoor sprint turf, woodway curves & assault bikes',
    description:
      'High-velocity arena built for functional conditioning. Includes heavy dog sleds, battle ropes, plyo boxes, air bikes, and custom interval countdown displays.',
    coordinates: { x: 50, y: 25 },
    specs: {
      equipment: ['30m Sprint Turf & Heavy Sleds', 'Concept2 Rowers & SkiErgs', 'Rogue Echo AirBikes', 'Heavy Duty Plyo Boxes'],
      capacity: '25 Athletes',
      temperature: '20°C (Dynamic Airflow)',
      vibeSound: 'Cyberpunk Synthwave & Drum & Bass',
    },
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'recovery',
    name: 'Infrared Sauna & Recovery Sanctuary',
    category: 'Wellness & Biohacking',
    icon: <Heart className="h-5 w-5 text-emerald-400" />,
    tagline: 'Infrared heat, cold plunge baths & compression therapy',
    description:
      'A serene thermal recovery suite designed to accelerate lactic acid clearance, reduce DOMS, and optimize autonomic nervous system recovery.',
    coordinates: { x: 80, y: 35 },
    specs: {
      equipment: ['Far-Infrared 80°C Sauna', 'Twin 3°C Sub-Zero Cold Plunges', 'Normatec 3 Compression Boots', 'Hyperice Percussive Guns'],
      capacity: '12 Athletes',
      temperature: 'Sauna 80°C • Plunge 3°C',
      vibeSound: 'Deep Melodic Lo-Fi & Binaural Beats',
    },
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'combat',
    name: 'Combat Cage & Heavy Bag Grid',
    category: 'Martial Conditioning',
    icon: <Zap className="h-5 w-5 text-amber-400" />,
    tagline: 'Muay Thai teardrop bags, speedballs & padded sparring floor',
    description:
      'Dedicated combat zone with premium Fairtex leather bags, calibrated reflex poles, and shock-absorbing tatami flooring for boxing conditioning and agility drills.',
    coordinates: { x: 30, y: 70 },
    specs: {
      equipment: ['6 Fairtex Heavy Bags', 'Aqua Punching Bags', 'Speedball Station', 'High-Density Tatami Mats'],
      capacity: '15 Athletes',
      temperature: '20°C',
      vibeSound: '90s Hardcore Boom Bap (95 BPM)',
    },
    image: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'lounge',
    name: 'Apex Fuel & Shake Bar',
    category: 'Nutrition & Social',
    icon: <Coffee className="h-5 w-5 text-cyan-400" />,
    tagline: 'Custom whey shakes, cold electrolyte brew & athlete lounge',
    description:
      'Refuel instantly with freshly blended grass-fed isolate protein shakes, BCAAs, cold brew, and clean macro meals curated by certified nutritionists.',
    coordinates: { x: 70, y: 72 },
    specs: {
      equipment: ['Cold-Pressed Juicer', 'Nitro Electrolyte Tap', 'Isolate & Vegan Protein Bar', 'High-Speed Wi-Fi & Lounge Workspaces'],
      capacity: '20 Members',
      temperature: '22°C (Lounge Comfort)',
      vibeSound: 'Chill Ambient House',
    },
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
  },
];

export const GymFloorTour: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<GymZone>(GYM_ZONES[0]);

  return (
    <div className="space-y-12">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 bg-brand-neon/10 border border-brand-neon/30 px-3.5 py-1.5 rounded-full text-brand-neon font-black text-xs uppercase tracking-widest">
          <Sparkles className="h-4 w-4" />
          <span>Interactive Facility Architecture</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Explore the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-neon via-lime-300 to-emerald-400">Gym Floor</span>
        </h2>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          Click any zone on our interactive spatial map to inspect live equipment specs, climate zones, and training capabilities.
        </p>
      </div>

      {/* Main Interactive Grid */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-gray-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-7xl mx-auto relative overflow-hidden bg-brand-dark/95 shadow-2xl">
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-neon/5 blur-[120px] rounded-full pointer-events-none" />

        {/* LEFT: Stylized Interactive Spatial Map */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative h-[340px] sm:h-[400px] bg-gradient-to-br from-zinc-950 via-zinc-900 to-black rounded-3xl border border-gray-800 overflow-hidden shadow-inner p-4 flex flex-col justify-between">
            {/* Architectural Grid Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f25_1px,transparent_1px),linear-gradient(to_bottom,#1f1f25_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] opacity-30" />
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/80 pointer-events-none" />

            {/* Map Header */}
            <div className="relative z-10 flex items-center justify-between text-xs font-black text-gray-500 uppercase tracking-widest border-b border-white/5 pb-2">
              <span className="flex items-center gap-1.5 text-brand-neon">
                <Shield className="h-3.5 w-3.5" />
                <span>UK-FITNESS • MAIN FLOOR PLAN</span>
              </span>
              <span>12,000 SQ. FT.</span>
            </div>

            {/* Interactive Hotspot Nodes */}
            <div className="absolute inset-0 z-10">
              {GYM_ZONES.map((zone) => {
                const isSelected = selectedZone.id === zone.id;
                return (
                  <button
                    key={zone.id}
                    onClick={() => setSelectedZone(zone)}
                    style={{ left: `${zone.coordinates.x}%`, top: `${zone.coordinates.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none transition-transform"
                  >
                    {/* Pulsing ring */}
                    <span
                      className={`absolute -inset-2 rounded-full opacity-75 ${
                        isSelected ? 'bg-brand-neon animate-ping' : 'bg-white/10 group-hover:bg-brand-neon/40'
                      }`}
                    />
                    {/* Center Node */}
                    <div
                      className={`relative flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-black uppercase tracking-wider transition-all shadow-lg ${
                        isSelected
                          ? 'bg-brand-neon text-brand-dark border-brand-neon shadow-neon-glow scale-110'
                          : 'bg-black/80 text-gray-300 border-gray-700 hover:border-brand-neon hover:text-white'
                      }`}
                    >
                      <span>{zone.icon}</span>
                      <span className="hidden sm:inline">{zone.name.split(' ')[0]}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Map Footer Indicator */}
            <div className="relative z-10 flex items-center justify-between text-[11px] text-gray-400 font-bold bg-black/60 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-neon animate-pulse" />
                <span>Active: <strong className="text-white">{selectedZone.name}</strong></span>
              </div>
              <span className="text-[10px] text-brand-neon uppercase tracking-widest font-black">Interactive 3D Grid</span>
            </div>
          </div>

          {/* Quick Zone Switcher Pills */}
          <div className="flex flex-wrap gap-2">
            {GYM_ZONES.map((z) => (
              <button
                key={z.id}
                onClick={() => setSelectedZone(z)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${
                  selectedZone.id === z.id
                    ? 'bg-brand-neon text-brand-dark border-brand-neon shadow-sm'
                    : 'bg-black/40 text-gray-400 border-gray-800 hover:text-white'
                }`}
              >
                {z.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: Zone Deep Dive Details & Specs */}
        <div className="lg:col-span-6 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedZone.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Header */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-widest text-brand-neon bg-brand-neon/10 px-3 py-1 rounded-full border border-brand-neon/20">
                    {selectedZone.category}
                  </span>
                  <span className="text-xs text-gray-500 font-bold">• Capacity: {selectedZone.specs.capacity}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                  {selectedZone.name}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {selectedZone.description}
                </p>
              </div>

              {/* Spec Badges Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-black/50 border border-gray-800 p-3.5 rounded-2xl">
                  <span className="text-[10px] text-gray-400 font-bold uppercase block mb-1">Climate Environment</span>
                  <span className="text-sm font-black text-white">{selectedZone.specs.temperature}</span>
                </div>
                <div className="bg-black/50 border border-gray-800 p-3.5 rounded-2xl">
                  <span className="text-[10px] text-gray-400 font-bold uppercase block mb-1">Audio Ambience</span>
                  <span className="text-sm font-black text-brand-neon">{selectedZone.specs.vibeSound}</span>
                </div>
              </div>

              {/* Equipment Inventory List */}
              <div className="space-y-2">
                <span className="text-[11px] font-black text-gray-400 uppercase tracking-wider block">
                  Featured Calibrated Equipment:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedZone.specs.equipment.map((eq, i) => (
                    <div key={i} className="flex items-center gap-2 bg-brand-dark/80 border border-gray-800 px-3 py-2 rounded-xl text-xs text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-neon shrink-0" />
                      <span>{eq}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
