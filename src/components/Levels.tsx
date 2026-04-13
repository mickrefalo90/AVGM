import { motion } from 'motion/react';
import { Gamepad2, Sword, Shield, Trophy, Layout, Puzzle, Users } from 'lucide-react';

const levels = [
  { 
    id: 'arcade', 
    name: 'Arcade', 
    icon: <Gamepad2 size={32} />, 
    description: 'Retro and nostalgic 1970s and 80s arcades.',
    color: 'bg-red-500'
  },
  { 
    id: 'action', 
    name: 'Action / Adventure', 
    icon: <Sword size={32} />, 
    description: 'Immersive worlds influenced by popular franchises.',
    color: 'bg-orange-500'
  },
  { 
    id: 'rpg', 
    name: 'Fantasy / RPG', 
    icon: <Shield size={32} />, 
    description: 'Thematic genre-specific biomes and epic quests.',
    color: 'bg-purple-500'
  },
  { 
    id: 'sports', 
    name: 'Sports', 
    icon: <Trophy size={32} />, 
    description: 'Competitive arenas and athletic challenges.',
    color: 'bg-blue-500'
  },
  { 
    id: 'platform', 
    name: 'Platform', 
    icon: <Layout size={32} />, 
    description: 'Classic side-scrolling adventures and puzzles.',
    color: 'bg-green-500'
  },
  { 
    id: 'strategy', 
    name: 'Strategy / Puzzles', 
    icon: <Puzzle size={32} />, 
    description: 'Mind-bending challenges and tactical warfare.',
    color: 'bg-cyan-500'
  },
  { 
    id: 'sims', 
    name: 'Sims', 
    icon: <Users size={32} />, 
    description: 'Life simulation and creative world building.',
    color: 'bg-pink-500'
  },
];

export default function Levels() {
  return (
    <section id="museum" className="py-32 bg-avgm-blue text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-avgm-accent font-bold uppercase tracking-widest text-xs mb-4 block">The Museum</span>
            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              Explore the <br />
              <span className="text-avgm-accent">Levels</span>
            </h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-md text-white/60 text-lg"
          >
            The museum will house exhibit spaces (or levels) of immersive and unforgettable experiences that transport guests across many spaces.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {levels.map((level, i) => (
            <motion.div
              key={level.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all cursor-pointer overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 ${level.color} opacity-0 group-hover:opacity-20 blur-3xl transition-opacity`} />
              
              <div className="text-avgm-accent mb-6 group-hover:scale-110 transition-transform duration-500">
                {level.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{level.name}</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {level.description}
              </p>
              
              <div className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-avgm-accent opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More <span>→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
