import { motion } from 'motion/react';
import { Music, Zap, Waves, LayoutGrid } from 'lucide-react';

const experiences = [
  {
    title: 'Ocarina Theatre',
    icon: <Music />,
    description: 'A state-of-the-art 300+ guest theatre showcasing thematic and immersive storytelling through visuals, cinematics, and musical scores.',
    image: 'https://picsum.photos/seed/theatre/800/600'
  },
  {
    title: 'The Kraken Den',
    icon: <Waves />,
    description: 'A next-level hospitality venue and bar with a futuristic space-pirate theme, featuring a multi-limbed Kraken-bartender.',
    image: 'https://picsum.photos/seed/kraken/800/600'
  },
  {
    title: 'IN THE GAME',
    icon: <Zap />,
    description: 'A large LED volume space where you stand in the middle of a world you created throughout your visit.',
    image: 'https://picsum.photos/seed/ingame/800/600'
  },
  {
    title: 'The Hub',
    icon: <LayoutGrid />,
    description: 'The central nervous system of the museum, connecting all levels and experiences through interactive displays.',
    image: 'https://picsum.photos/seed/hub/800/600'
  }
];

export default function Experiences() {
  return (
    <section id="experiences" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-avgm-blue font-bold uppercase tracking-widest text-xs mb-4 block"
          >
            Immersive Moments
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-avgm-blue"
          >
            Beyond the <span className="text-avgm-accent">Screen</span>
          </motion.h2>
        </div>

        <div className="space-y-32">
          {experiences.map((exp, i) => (
            <div 
              key={exp.title}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
            >
              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1"
              >
                <div className="w-16 h-16 bg-avgm-blue/5 rounded-2xl flex items-center justify-center text-avgm-blue mb-8">
                  {exp.icon}
                </div>
                <h3 className="text-4xl font-bold text-avgm-blue mb-6">{exp.title}</h3>
                <p className="text-xl text-avgm-dark/70 leading-relaxed mb-8">
                  {exp.description}
                </p>
                <button className="text-avgm-blue font-bold flex items-center gap-2 group">
                  Discover the Experience 
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </button>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex-1 w-full"
              >
                <div className="aspect-video rounded-[2rem] overflow-hidden shadow-2xl relative group">
                  <img 
                    src={exp.image} 
                    alt={exp.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-avgm-blue/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
