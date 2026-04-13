import { motion } from 'motion/react';

export default function Intro() {
  return (
    <section id="the-museum" className="section-padding bg-avgm-paper">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold text-avgm-blue mb-8 block">The Home of Interactive Arts</span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl leading-none mb-12">
              A space of exploration, experimentation, interactivity and adventure.
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:pt-24"
          >
            <p className="text-lg text-avgm-dark/70 leading-relaxed mb-8">
              We collect and educate our guests about Australia’s rich history in the world of gaming, while also showcasing features of video game development, creation and execution through experiential exhibits, interactive play and discoverability.
            </p>
            <a href="#exhibitions" className="btn-museum-dark">Explore Exhibitions</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
