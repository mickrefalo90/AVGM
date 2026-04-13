import { motion } from 'motion/react';

export default function Support() {
  return (
    <section id="support" className="section-padding bg-avgm-blue text-white">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-5xl md:text-8xl mb-12 leading-tight">
            To make this happen, <br />
            <span className="serif-italic text-avgm-accent">we need your help.</span>
          </h2>
          <p className="text-xl text-white/70 mb-16 leading-relaxed">
            The AVGM will accept funding, donations and sponsorship to bring our vision to life. If the AVGM is to provide a space where people do not simply learn about video games, but live it—we need your support.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-8">
            <button className="btn-museum border-white text-white hover:bg-white hover:text-avgm-blue">Donate Artifacts</button>
            <button className="btn-museum border-white text-white hover:bg-white hover:text-avgm-blue">Become a Founder</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
