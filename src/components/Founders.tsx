import { motion } from 'motion/react';
import { Linkedin, Mail } from 'lucide-react';

const founders = [
  {
    name: 'David Tucker',
    role: 'Co-Creative Director | Founder',
    bio: 'A titan of the entertainment industry with nearly three decades of expertise. Former writer, producer, and editor at the ABC for Good Game and Spawn Point.',
    firstGame: 'Space Invaders',
    favGame: 'Rocket League',
    image: 'https://picsum.photos/seed/david/400/400'
  },
  {
    name: 'Michael Refalo',
    role: 'Co-Creative Director | Founder',
    bio: 'A visionary leader in marketing and consumer products. Passionate about designing interactive spaces that capture attention and drive deep engagement.',
    firstGame: 'Final Fantasy: Mystic Quest',
    favGame: 'Half-Life: Alyx',
    image: 'https://picsum.photos/seed/michael/400/400'
  }
];

export default function Founders() {
  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-avgm-blue font-bold uppercase tracking-widest text-xs mb-4 block">The Team</span>
          <h2 className="text-5xl font-bold text-avgm-blue">Who are <span className="text-avgm-accent">We?</span></h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {founders.map((founder, i) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-avgm-blue/5 p-10 rounded-[3rem] border border-avgm-blue/5 flex flex-col md:flex-row gap-10 items-center md:items-start"
            >
              <div className="w-40 h-40 rounded-full overflow-hidden flex-shrink-0 border-4 border-white shadow-xl">
                <img 
                  src={founder.image} 
                  alt={founder.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-avgm-blue mb-1">{founder.name}</h3>
                <p className="text-avgm-accent text-sm font-bold uppercase tracking-wider mb-6">{founder.role}</p>
                <p className="text-avgm-dark/70 leading-relaxed mb-8">
                  {founder.bio}
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white p-4 rounded-2xl shadow-sm">
                    <p className="text-[10px] font-bold text-avgm-blue/40 uppercase mb-1">First Game</p>
                    <p className="text-xs font-bold text-avgm-blue">{founder.firstGame}</p>
                  </div>
                  <div className="bg-white p-4 rounded-2xl shadow-sm">
                    <p className="text-[10px] font-bold text-avgm-blue/40 uppercase mb-1">Favorite Game</p>
                    <p className="text-xs font-bold text-avgm-blue">{founder.favGame}</p>
                  </div>
                </div>

                <div className="flex justify-center md:justify-start gap-4">
                  <a href="#" className="w-10 h-10 bg-avgm-blue text-white rounded-full flex items-center justify-center hover:bg-avgm-accent transition-colors">
                    <Linkedin size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 bg-avgm-blue text-white rounded-full flex items-center justify-center hover:bg-avgm-accent transition-colors">
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
