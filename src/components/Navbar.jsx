import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Download } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/commercial', label: 'Commercial' },
  { to: '/playground', label: 'Playground' },
  { to: '/experiments', label: 'Experiments' },
  { to: '/about', label: 'About' }
];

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
          <div className="flex items-center gap-6 text-sm font-normal">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `py-1 border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'text-neutral-900 font-medium border-neutral-900'
                      : 'text-neutral-600 border-transparent hover:text-neutral-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <a 
            href="/assets/Sahitya_Kashyap_Industrial_Design_Resume.pdf" 
            download="Sahitya_Kashyap_Industrial_Design_Resume.pdf"
            className="inline-flex items-center gap-2 h-9 px-4 text-sm font-medium bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out"
          >
            <Download className="size-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Download Resume</span>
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
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `py-2.5 border-b border-neutral-200/70 transition-colors duration-150 ${
                    isActive ? 'text-neutral-900 font-medium' : 'text-neutral-600 hover:text-neutral-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-4">
              <a 
                href="/assets/Sahitya_Kashyap_Industrial_Design_Resume.pdf" 
                download="Sahitya_Kashyap_Industrial_Design_Resume.pdf"
                onClick={closeMenu}
                className="w-full h-10 inline-flex items-center justify-center gap-2 text-sm font-medium bg-neutral-900 text-white px-4 rounded-lg hover:bg-neutral-800 active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out"
              >
                <Download className="size-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

