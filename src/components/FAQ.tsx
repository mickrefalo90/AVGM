import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { 
    q: "How can I contact the museum?", 
    a: "You can reach us directly via email for any inquiries regarding the project, partnerships, or general information." 
  },
  { 
    q: "When will the museum open?", 
    a: "The AVGM is currently in R&D stage. We are working towards a opening date in the near future. Stay tuned for more updates!" 
  },
  { 
    q: "What kind of experiences will be offered?", 
    a: "The museum will feature a vivid and engaging showcase of Australian video game history. A range of gaming stations, immersively themed biomes, interactive moments and exhibits focusing on STEAM subjects and Australian gaming. As well as this, the museum will house an events hall, cafe and bar, arcade and networking space - making it an experience hub unlike anything else, where learning and play combine." 
  },
  { 
    q: "Is the museum suitable for all ages?", 
    a: "Absolutely. We have tailored expereinces and pathways for all age groups, from young children (2-5 years), teens and young adults, to industry professionals and corporate groups." 
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding bg-avgm-paper">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-20">
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold text-avgm-blue mb-8 block">Inquiries</span>
            <h2 className="text-4xl md:text-5xl mb-8">Frequently Asked Questions</h2>
            <p className="text-avgm-dark/60 mb-12">
              Can't find what you're looking for? Feel free to reach out to our team.
            </p>
            <a href="mailto:m2.refalo.mr@gmail.com?subject=AVGM%20Website%20contact%20form&body=Let's%20Start!" className="btn-museum-dark inline-block">Email Us Directly</a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="lg:col-span-8"
          >
            <div className="divide-y divide-avgm-dark/10">
              {faqs.map((faq, i) => (
                <div key={i} className="py-6">
                  <button 
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex justify-between items-center text-left group"
                  >
                    <span className="font-display text-lg font-bold group-hover:text-avgm-accent transition-colors">{faq.q}</span>
                    {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                  </button>
                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 text-avgm-dark/60 leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
