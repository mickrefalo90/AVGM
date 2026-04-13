import { motion } from 'motion/react';

export default function Architecture() {
  return (
    <section className="section-padding bg-avgm-dark text-white overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-5xl md:text-7xl mb-8 leading-tight">
              A Place Like <br />
              <span className="text-avgm-accent">No Other</span>
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-12 max-w-lg">
              Guests will be able to explore the many environments of the museum, scaling multiple storeys, that house well known characters, experiences and interactive exhibits; all connected through our progressive mobile app.
            </p>
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-6 border-b border-white/10 pb-6">
                <span className="font-display text-3xl text-avgm-accent">01</span>
                <div>
                  <h4 className="font-bold uppercase text-[10px] tracking-widest mb-1">Immersive Biomes</h4>
                  <p className="text-xs text-white/40">Genre-specific themed environments that transport you into other worlds.</p>
                </div>
              </div>
              <div className="flex items-center gap-6 border-b border-white/10 pb-6">
                <span className="font-display text-3xl text-avgm-accent">02</span>
                <div>
                  <h4 className="font-bold uppercase text-[10px] tracking-widest mb-1">Interactive Levels</h4>
                  <p className="text-xs text-white/40">Gaming stations, Interactive Exhibits and Immersive Moments to Educate, Entertain and Inspire.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5]"
          >
            <div className="image-placeholder bg-white/5 text-white/10">
              [Architecture Concept Image]
            </div>
            <div className="absolute -bottom-12 -left-12 bg-avgm-accent p-12 hidden md:block">
              <p className="font-display text-4xl leading-none">Sydney <br /> Australia</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
