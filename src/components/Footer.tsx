import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Twitter, Facebook, Youtube, X } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [toast, setToast] = useState(false);
  const [lightbox, setLightbox] = useState<'privacy' | 'terms' | null>(null);

  const showToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  return (
    <footer className="bg-avgm-dark py-20 text-white border-t border-white/5 relative">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-20 mb-20">
          <div className="flex flex-col gap-8">
            <a href="#" className="flex items-center gap-4 group">
              <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-[10px] font-light tracking-[0.3em] leading-none mb-1">THE AUSTRALIAN</span>
                <span className="font-display text-xl font-bold tracking-tighter leading-none">VIDEO GAME MUSEUM</span>
                <div className="flex flex-col mt-1">
                  <span className="font-sans text-[8px] font-bold tracking-[0.2em] leading-none opacity-50 uppercase">The Home of Interactive Arts</span>
                  <span className="font-sans text-[8px] font-bold tracking-[0.2em] leading-none opacity-50 uppercase mt-1">Sydney, Australia</span>
                </div>
              </div>
            </a>
            <p className="max-w-md text-white/40 text-xs leading-relaxed">
              We Acknowledge the Traditional Owners of Country throughout Australia and acknowledge their continuing connection to land, waters and community. We pay our respects to the people, the cultures and the Elders past and present.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-8">
            <h4 className="font-display text-2xl mb-4">Want to know more?</h4>
            <a href="mailto:m2.refalo.mr@gmail.com?subject=AVGM%20Website%20contact%20form&body=Let's%20Start!" className="btn-museum border-white text-white hover:bg-white hover:text-avgm-dark">Email for Information</a>
            <div className="flex gap-4 mt-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <button 
                  key={i} 
                  onClick={showToast}
                  className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-avgm-dark transition-all"
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-white/20">
          <p>© Australian Video Game Museum. All Rights Reserved.</p>
          <div className="flex gap-8">
            <button onClick={() => setLightbox('privacy')} className="hover:text-white transition-colors">Privacy Policy</button>
            <button onClick={() => setLightbox('terms')} className="hover:text-white transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 right-10 bg-avgm-accent text-white px-6 py-3 rounded-full font-bold text-sm shadow-2xl z-[100]"
          >
            Coming Soon
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-avgm-dark/90 backdrop-blur-xl z-[200] flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-avgm-paper text-avgm-dark p-12 rounded-sm max-w-2xl w-full relative max-h-[80vh] overflow-y-auto"
            >
              <button 
                onClick={() => setLightbox(null)}
                className="absolute top-6 right-6 text-avgm-dark/40 hover:text-avgm-dark transition-colors"
              >
                <X size={24} />
              </button>
              <h2 className="text-3xl mb-8">{lightbox === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}</h2>
              <div className="space-y-6 text-sm text-avgm-dark/60 leading-relaxed">
                <p>
                  This is a placeholder for the Australian Video Game Museum's {lightbox === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}. 
                </p>
                <p>
                  As we develop the AVGM, we are committed to protecting the privacy of our visitors and the integrity of the data we collect. This includes information gathered through our website, mobile app, and interactive exhibits.
                </p>
                <p>
                  We will strictly adhere to Australian Privacy Principles and ensure that any personal information, such as contact details provided for inquiries or account data for the museum app, is handled with the utmost care and security.
                </p>
                <p>
                  Full details will be provided as we move closer to our opening.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
