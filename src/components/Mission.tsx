import { motion } from 'motion/react';

export default function Mission() {
  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-avgm-blue mb-8 leading-tight">
              A museum that enlightens, encourages and nurtures the youth of today.
            </h2>
            <div className="space-y-6 text-lg text-avgm-dark/70 leading-relaxed">
              <p>
                The Australian Video Game Museum is the first and only museum in Australia dedicated to the celebration of our nation's contribution to the world of video games.
              </p>
              <p>
                Through interactive exploration, education, and play, we aim to bring Australia to the forefront of video game development while preserving our rich history.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-bold text-avgm-blue mb-2">10,000+</h4>
                <p className="text-sm text-avgm-blue/60 font-medium uppercase tracking-wider">Games to Play</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-avgm-blue mb-2">100+</h4>
                <p className="text-sm text-avgm-blue/60 font-medium uppercase tracking-wider">Gaming Stations</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/avgm-museum/800/800" 
                alt="Museum Concept" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Overlay */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-avgm-accent rounded-3xl -z-10 opacity-20" />
            <div className="absolute -top-10 -left-10 w-32 h-32 border-4 border-avgm-blue rounded-3xl -z-10 opacity-10" />
            
            <div className="absolute bottom-8 left-8 glass p-6 rounded-2xl max-w-xs shadow-xl">
              <p className="text-sm italic text-avgm-blue font-medium">
                "The question is, do you have it in you to make it epic?"
              </p>
              <p className="text-[10px] font-bold uppercase mt-2 text-avgm-blue/60">— Mad Max</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
