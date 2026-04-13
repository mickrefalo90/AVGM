import { motion } from 'motion/react';

const games = [
  { name: 'Untitled Goose Game', developer: 'House House', year: '2019' },
  { name: 'Hollow Knight', developer: 'Team Cherry', year: '2017' },
  { name: 'Fruit Ninja', developer: 'Halfbrick', year: '2010' },
  { name: 'Crossy Road', developer: 'Hipster Whale', year: '2014' },
  { name: 'Webbed', developer: 'Sbug Games', year: '2021' },
  { name: 'L.A. Noire', developer: 'Team Bondi', year: '2011' },
];

export default function History() {
  return (
    <section className="py-32 bg-avgm-blue text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-avgm-accent font-bold uppercase tracking-widest text-xs mb-4 block">Preserving History</span>
            <h2 className="text-5xl font-bold mb-8 leading-tight">
              Celebrating Australia's <br />
              <span className="text-avgm-accent">Gaming Legacy</span>
            </h2>
            <p className="text-lg text-white/60 leading-relaxed">
              From the first major video game produced in Australia, 'The Hobbit' (1982), to modern global hits, we showcase the fundamental impact Australia has made on the world of gaming.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/5 p-8 rounded-[3rem] border border-white/10"
          >
            <p className="text-2xl font-serif italic mb-6">
              "Who are you, that do not know your history."
            </p>
            <p className="text-xs font-bold uppercase tracking-widest text-avgm-accent">— Pipboy</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {games.map((game, i) => (
            <motion.div
              key={game.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-white/10 relative">
                <img 
                  src={`https://picsum.photos/seed/${game.name.replace(/\s/g, '')}/400/600`} 
                  alt={game.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-avgm-blue/40 group-hover:bg-transparent transition-colors" />
              </div>
              <h4 className="font-bold text-sm mb-1">{game.name}</h4>
              <p className="text-[10px] text-white/40 font-bold uppercase tracking-tighter">{game.developer} • {game.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
