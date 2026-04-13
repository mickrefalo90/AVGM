import { motion } from 'motion/react';
import { Heart, DollarSign, Users } from 'lucide-react';

export default function CTA() {
  return (
    <section id="support" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-avgm-blue rounded-[4rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              To make this happen, <br />
              <span className="text-avgm-accent">we need your help.</span>
            </h2>
            <p className="max-w-2xl mx-auto text-xl text-white/70 mb-12 leading-relaxed">
              The AVGM will provide a space where people do not simply learn about video games, but live it. Join us in bringing this vision to life.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-avgm-accent">
                  <DollarSign />
                </div>
                <h4 className="font-bold">Donate</h4>
                <p className="text-sm text-white/50">Relics, artifacts, or monetary support.</p>
              </div>
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-avgm-accent">
                  <Users />
                </div>
                <h4 className="font-bold">Sponsorship</h4>
                <p className="text-sm text-white/50">Partner with us to sponsor exhibits.</p>
              </div>
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-avgm-accent">
                  <Heart />
                </div>
                <h4 className="font-bold">Become a Patreon</h4>
                <p className="text-sm text-white/50">Build a community dedicated to the arts.</p>
              </div>
            </div>

            <button className="bg-white text-avgm-blue px-12 py-6 rounded-full font-bold text-xl hover:bg-avgm-accent hover:text-white transition-all shadow-xl">
              Support the Vision
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
