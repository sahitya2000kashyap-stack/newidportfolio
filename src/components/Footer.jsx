import React from 'react';
import { Link } from 'react-router-dom';

/* --- FOOTER --- */
export default function Footer() {
  return (
    <footer className="bg-[#f4f4f5] border-t border-neutral-200 py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="max-w-md">
            <h2 className="text-2xl md:text-3xl font-medium text-neutral-900 mb-4 leading-snug text-balance">
              Industrial design grounded in toolmaking and production readiness
            </h2>
            <p className="text-neutral-700 text-base leading-relaxed font-normal text-pretty">
              Based in Mumbai and Delhi. Designing mass-market appliances and hardware built for manufacturing.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-12 md:gap-24">
            <div>
              <p className="font-mono text-xs text-neutral-700 mb-4">Contact</p>
              <div className="flex flex-col gap-3 text-neutral-900 font-medium text-sm">
                <a href="mailto:design.er.saahi@gmail.com" className="hover:text-neutral-600 transition-colors duration-150">design.er.saahi@gmail.com</a>
                <a href="tel:+918800633820" className="hover:text-neutral-600 transition-colors duration-150 tabular-nums">+91-8800633820</a>
                <a href="https://sahityakashyap.in" target="_blank" rel="noreferrer" className="hover:text-neutral-600 transition-colors duration-150">sahityakashyap.in</a>
              </div>
            </div>
            <div>
              <p className="font-mono text-xs text-neutral-700 mb-4">Sections &amp; Social</p>
              <div className="flex flex-col gap-3 text-neutral-900 font-medium text-sm">
                <Link to="/" className="hover:text-neutral-600 transition-colors duration-150">Home</Link>
                <Link to="/commercial" className="hover:text-neutral-600 transition-colors duration-150">Commercial</Link>
                <Link to="/playground" className="hover:text-neutral-600 transition-colors duration-150">Playground</Link>
                <Link to="/experiments" className="hover:text-neutral-600 transition-colors duration-150">Experiments</Link>
                <Link to="/about" className="hover:text-neutral-600 transition-colors duration-150">About</Link>
                <a href="https://www.behance.net/sahityakashyap" target="_blank" rel="noreferrer" className="hover:text-neutral-600 transition-colors duration-150">Behance</a>
                <a href="https://linkedin.com/in/sahityakashyap" target="_blank" rel="noreferrer" className="hover:text-neutral-600 transition-colors duration-150">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-neutral-300/70 flex flex-col sm:flex-row justify-between gap-4 text-xs text-neutral-700 font-mono tabular-nums">
          <p>© {new Date().getFullYear()} Sahitya Kashyap</p>
          <span>Industrial Designer · Mumbai / Delhi</span>
        </div>
      </div>
    </footer>
  );
}

