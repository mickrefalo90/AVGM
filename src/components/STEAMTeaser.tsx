import { motion } from 'motion/react';

const subjects = [
  { name: 'Science', desc: 'Physics, mechanics, and discovery through play.' },
  { name: 'Technology', desc: 'Software development and 3D modelling.' },
  { name: 'Engineering', desc: 'Hardware development and controller design.' },
  { name: 'Arts', desc: 'Concept design, storyboarding, and music.' },
  { name: 'Mathematics', desc: 'Environmental design and physics engines.' },
];

export default function STEAMTeaser() {
  return (
    <section id="education" className="section-padding bg-avgm-dark text-white">
      <div className="container-custom">
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold text-avgm-accent mb-8 block">STEAM Integration</span>
            <h2 className="text-4xl md:text-6xl mb-8">Engineering the Future</h2>
            <p className="text-lg text-white/60 leading-relaxed">
              The AVGM is not just preserving the past - it's actively engineering the future of game creation. We translate the complex development process of video games into hands-on discovery.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-5 gap-4">
          {subjects.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="p-8 border border-white/10 hover:border-avgm-accent transition-colors group"
            >
              <h4 className="font-display text-xl mb-4 group-hover:text-avgm-accent transition-colors">{s.name}</h4>
              <p className="text-xs text-white/40 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
