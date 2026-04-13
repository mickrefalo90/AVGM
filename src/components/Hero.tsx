import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useState, useEffect } from 'react';

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 300]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  // Mouse movement effect
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const springX = useSpring(0, { stiffness: 50, damping: 20 });
  const springY = useSpring(0, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 40;
      const y = (clientY / window.innerHeight - 0.5) * 40;
      springX.set(x);
      springY.set(y);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [springX, springY]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-avgm-dark">
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="w-full h-full bg-avgm-blue/20" />
        <motion.div 
          style={{ x: springX, y: springY }}
          className="absolute inset-0 flex items-center justify-center opacity-10"
        >
          <div className="w-[80vw] h-[80vw] border-[1px] border-white rounded-full" />
          <div className="absolute w-[60vw] h-[60vw] border-[1px] border-white/50 rounded-full" />
          <div className="absolute w-[40vw] h-[40vw] border-[1px] border-white/20 rounded-full" />
        </motion.div>
      </motion.div>

      <div className="container-custom relative z-10 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-9xl leading-[0.9] mb-8 max-w-5xl mx-auto">
            The Australian <br />
            Video Game Museum
          </h1>
          <div className="max-w-xl mx-auto font-sans text-xs md:text-sm uppercase tracking-[0.3em] font-bold opacity-70 mb-12 flex flex-col gap-2">
            <span>The Home of Interactive Arts</span>
            <span>Sydney, Australia</span>
          </div>
          <div className="flex justify-center gap-6">
            <a href="#the-museum" className="btn-museum border-white text-white hover:bg-white hover:text-avgm-dark">Explore the Vision</a>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-12 bg-white/30 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-full bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
