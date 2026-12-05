import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Download } from 'lucide-react';

/* --- NAVIGATION --- */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-30 bg-[#fafafa]/95 backdrop-blur-sm border-b border-neutral-200/80">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        <Link 
          to="/" 
          onClick={closeMenu}
          className="text-base md:text-lg font-medium text-neutral-900 hover:text-neutral-600 transition-colors duration-150"
        >
          SAHITYA KASHYAP
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6 text-sm font-normal text-neutral-600">
            <Link to="/" className="hover:text-neutral-900 transition-colors duration-150">Home</Link>
            <Link to="/commercial" className="hover:text-neutral-900 transition-colors duration-150">Commercial</Link>
            <Link to="/playground" className="hover:text-neutral-900 transition-colors duration-150">Playground</Link>
            <Link to="/experiments" className="hover:text-neutral-900 transition-colors duration-150">Experiments</Link>
            <Link to="/about" className="hover:text-neutral-900 transition-colors duration-150">About</Link>
            <a 
              href="https://www.behance.net/sahityakashyap" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-neutral-900 transition-colors duration-150"
            >
              Behance
            </a>
          </div>

          <a 
            href="/assets/Sahitya_Kashyap_Industrial_Design_Resume.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center gap-2 h-9 px-4 text-sm font-medium bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out"
          >
            <Download className="size-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            className="p-2 text-neutral-800 hover:text-neutral-900 focus:outline-none cursor-pointer"
          >
            {isOpen ? <X className="size-5" strokeWidth={1.5} aria-hidden="true" /> : <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div id="mobile-nav-menu" className="md:hidden bg-[#fafafa] border-b border-neutral-200 px-6 pt-4 pb-6 shadow-lg">
          <div className="flex flex-col space-y-1 text-sm text-neutral-700">
            <Link to="/" onClick={closeMenu} className="py-2.5 border-b border-neutral-200/70 hover:text-neutral-900 transition-colors duration-150">Home</Link>
            <Link to="/commercial" onClick={closeMenu} className="py-2.5 border-b border-neutral-200/70 hover:text-neutral-900 transition-colors duration-150">Commercial Hardware</Link>
            <Link to="/playground" onClick={closeMenu} className="py-2.5 border-b border-neutral-200/70 hover:text-neutral-900 transition-colors duration-150">Playground</Link>
            <Link to="/experiments" onClick={closeMenu} className="py-2.5 border-b border-neutral-200/70 hover:text-neutral-900 transition-colors duration-150">Experiments &amp; Tooling</Link>
            <Link to="/about" onClick={closeMenu} className="py-2.5 border-b border-neutral-200/70 hover:text-neutral-900 transition-colors duration-150">About</Link>
            <a 
              href="https://www.behance.net/sahityakashyap" 
              target="_blank" 
              rel="noreferrer" 
              onClick={closeMenu}
              className="py-2.5 flex items-center justify-between text-neutral-900 font-medium border-b border-neutral-200/70"
            >
              <span>Behance Portfolio</span>
              <ArrowUpRight className="size-4 text-neutral-500" strokeWidth={1.5} aria-hidden="true" />
            </a>
            <div className="pt-4">
              <a 
                href="/assets/Sahitya_Kashyap_Industrial_Design_Resume.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                download
                onClick={closeMenu}
                className="w-full h-10 inline-flex items-center justify-center gap-2 text-sm font-medium bg-neutral-900 text-white px-4 rounded-lg hover:bg-neutral-800 active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out"
              >
                <Download className="size-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

