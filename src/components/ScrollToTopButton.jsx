import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

/* --- SCROLL TO TOP FLOATING BUTTON --- */
export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      style={{
        bottom: 'max(1.5rem, env(safe-area-inset-bottom))',
        right: 'max(1.5rem, env(safe-area-inset-right))'
      }}
      className={`fixed z-40 p-3 rounded-lg bg-neutral-900 text-white shadow-md hover:bg-neutral-800 border border-neutral-800 active:scale-[0.98] transition-[opacity,background-color,transform] duration-150 ease-out flex items-center justify-center cursor-pointer ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <ArrowUp className="size-4" strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}

