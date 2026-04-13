import { motion } from 'motion/react';
import { Beaker, Cpu, Settings, Palette, Calculator } from 'lucide-react';

const steamSubjects = [
  {
    name: 'Science',
    icon: <Beaker />,
    topics: ['Play Testing', 'Physics', 'Mechanics', 'Coding', 'Discovery'],
    color: 'border-blue-500/20 bg-blue-50/50'
  },
  {
    name: 'Technology',
    icon: <Cpu />,
    topics: ['User Experience', 'Software Dev', '3D Modelling', 'Physics Engines'],
    color: 'border-avgm-accent/20 bg-avgm-accent/5'
  },
  {
    name: 'Engineering',
    icon: <Settings />,
    topics: ['Hardware Dev', 'Controller Design', 'Sustainability', 'Power'],
    color: 'border-avgm-blue/20 bg-avgm-blue/5'
  },
  {
    name: 'Arts',
    icon: <Palette />,
    topics: ['Concept Design', 'Storyboarding', 'Music', 'Voice Acting'],
    color: 'border-purple-500/20 bg-purple-50/50'
  },
  {
    name: 'Mathematics',
    icon: <Calculator />,
    topics: ['3D Modeling', 'Environmental Design', 'Physics Engine', 'Coding'],
    color: 'border-green-500/20 bg-green-50/50'
  }
];

export default function STEAM() {
  return (
    <section id="steam" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center mb-20">
          <div className="lg:w-1/2">
            <span className="text-avgm-blue font-bold uppercase tracking-widest text-xs mb-4 block">Education</span>
            <h2 className="text-5xl font-bold text-avgm-blue mb-8">
              Combining Video Games with <span className="text-avgm-accent">STEAM</span>
            </h2>
            <p className="text-lg text-avgm-dark/70 leading-relaxed">
              Video game development is a complex field that brings together many talented people with specialized skills. We aim to ignite a passion for game development and build a strong future for Australia's creative and tech industries.
            </p>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            {steamSubjects.slice(0, 4).map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-3xl border ${s.color} flex flex-col items-center text-center`}
              >
                <div className="text-avgm-blue mb-4">{s.icon}</div>
                <h4 className="font-bold text-avgm-blue">{s.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steamSubjects.map((subject, i) => (
            <motion.div
              key={subject.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl border border-avgm-blue/5 bg-white shadow-sm hover:shadow-xl transition-all"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="text-avgm-accent">{subject.icon}</div>
                <h4 className="font-bold text-avgm-blue">{subject.name}</h4>
              </div>
              <ul className="space-y-3">
                {subject.topics.map(topic => (
                  <li key={topic} className="text-xs font-medium text-avgm-dark/50 flex items-center gap-2">
                    <div className="w-1 h-1 bg-avgm-accent rounded-full" />
                    {topic}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
