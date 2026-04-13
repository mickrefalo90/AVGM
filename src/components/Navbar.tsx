import { motion } from 'motion/react';
import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { name: 'The Museum', id: 'the-museum' },
    { name: 'Exhibitions', id: 'exhibitions' },
    { name: 'Education', id: 'education' },
    { name: 'FAQ', id: 'faq' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'bg-avgm-dark/95 backdrop-blur-md py-4 border-b border-white/5' : 'bg-avgm-dark/80 py-8'}`}>
      <div className="container-custom flex justify-between items-center text-white">
        <a 
          href="#" 
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-4 group"
        >
          <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-white scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full" />
            <svg viewBox="0 0 24 24" className="w-6 h-6 relative z-10 fill-white group-hover:fill-avgm-dark transition-colors">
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
        
        <div className="hidden lg:flex items-center gap-12">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={`#${item.id}`} 
              onClick={(e) => handleScroll(e, item.id)}
              className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold hover:text-avgm-accent transition-colors"
            >
              {item.name}
            </a>
          ))}
          <a href="mailto:m2.refalo.mr@gmail.com?subject=AVGM%20Website%20contact%20form&body=Let's%20Start!" className="btn-museum py-2 px-6">Contact Us</a>
        </div>
      </div>
    </nav>
  );
}
