import { motion } from 'motion/react';
import { Smartphone, QrCode, Map as MapIcon, Trophy } from 'lucide-react';

const features = [
  { icon: <QrCode size={20} />, text: 'Exhibit Logging & Unlocking' },
  { icon: <MapIcon size={20} />, text: 'Interactive Museum Map' },
  { icon: <Trophy size={20} />, text: 'Progressive Achievements' },
  { icon: <Smartphone size={20} />, text: 'AR Moments & Overlays' },
];

export default function AppIntegration() {
  return (
    <section className="py-32 bg-avgm-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-avgm-accent font-bold uppercase tracking-widest text-xs mb-4 block">Companion App</span>
            <h2 className="text-5xl font-bold mb-8 leading-tight">
              Level Up your <br />
              <span className="text-avgm-accent">Experience</span>
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-12">
              Our museum is enhanced by the proprietary companion app, "Level Up". Through NFC, QR codes, and geolocation, the app tracks your journey, feeds you documentaries, and unlocks achievements right at your fingertips.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((f, i) => (
                <motion.div 
                  key={f.text}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10"
                >
                  <div className="text-avgm-accent">{f.icon}</div>
                  <span className="text-sm font-medium">{f.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="relative flex justify-center">
            {/* Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative z-10 w-[300px] h-[600px] bg-avgm-dark border-[8px] border-white/10 rounded-[3rem] shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-avgm-dark rounded-b-2xl z-20" />
              <img 
                src="https://picsum.photos/seed/avgmapp/600/1200" 
                alt="App Interface" 
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-avgm-dark via-transparent to-transparent" />
              <div className="absolute bottom-10 left-0 w-full px-8">
                <div className="w-12 h-12 bg-avgm-accent rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-avgm-accent/20">
                  <Zap fill="white" size={24} />
                </div>
                <h4 className="text-2xl font-bold mb-2">Level Up!</h4>
                <p className="text-xs text-white/40 font-medium uppercase tracking-widest">Mobile Companion</p>
              </div>
            </motion.div>
            
            {/* Decorative Circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-avgm-accent/10 rounded-full blur-3xl -z-0" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/5 rounded-full -z-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Zap({ size, fill, className }: { size?: number, fill?: string, className?: string }) {
  return (
    <svg 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill={fill || "none"} 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}
