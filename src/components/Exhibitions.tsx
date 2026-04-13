import { motion } from 'motion/react';

const exhibitions = [
  { title: 'Arcade Classics', category: 'Level 01', color: 'bg-red-500/10' },
  { title: 'Fantasy Realms', category: 'Level 02', color: 'bg-purple-500/10' },
  { title: 'Action Adventure', category: 'Level 03', color: 'bg-orange-500/10' },
  { title: 'Ocarina Theatre', category: 'Experience', color: 'bg-blue-500/10' },
];

export default function Exhibitions() {
  return (
    <section id="exhibitions" className="section-padding bg-avgm-paper">
      <div className="container-custom">
        <div className="flex justify-between items-end mb-20">
          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold text-avgm-blue mb-4 block">Current & Future</span>
            <h2 className="text-4xl md:text-6xl">Interactive Exhibitions</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {exhibitions.map((ex, i) => (
            <motion.div
              key={ex.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
              className="group cursor-pointer"
            >
              <div className={`aspect-[4/5] overflow-hidden mb-6 relative ${ex.color}`}>
                <div className="image-placeholder">
                  [Image Placeholder]
                </div>
              </div>
              <span className="font-sans text-[9px] uppercase tracking-widest font-bold text-avgm-blue/50 mb-2 block">{ex.category}</span>
              <h3 className="text-xl group-hover:text-avgm-accent transition-colors">{ex.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
