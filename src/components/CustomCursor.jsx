import React, { useState, useEffect, useRef } from 'react';

/* --- ZERO-LATENCY HARDWARE PRECISION CURSOR --- */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const lastTargetRef = useRef(null);
  const isVisibleRef = useRef(false);
  const lastCoordsRef = useRef({ x: 0, y: 0 });

  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const checkIsDark = (target) => {
      if (!target || target === document.body || target === document.documentElement) return false;
      return Boolean(
        target.closest(
          '.bg-neutral-900, .bg-neutral-800, .bg-neutral-950, .bg-black, [class*="bg-[#141415]"], [class*="bg-[#19191b]"], [class*="bg-[#0f0f10]"], [data-theme="dark"], .dark-section'
        )
      );
    };

    const updateTargetState = (target) => {
      if (!target || target === lastTargetRef.current) return;
      lastTargetRef.current = target;

      if (target.tagName === 'IFRAME') {
        isVisibleRef.current = false;
        setIsVisible(false);
        return;
      }

      const hovered = Boolean(
        target.closest('a, button, input, textarea, [role="button"], .cursor-pointer')
      );
      setIsHovered(hovered);
      setIsDark(checkIsDark(target));
    };

    let rafId = null;
    const onMouseMove = (e) => {
      const target = e.target;
      const isOverIframe = target?.tagName === 'IFRAME';

      if (isOverIframe && isVisibleRef.current) {
        isVisibleRef.current = false;
        setIsVisible(false);
        return;
      }

      if (!isOverIframe && !isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }

      lastCoordsRef.current.x = e.clientX;
      lastCoordsRef.current.y = e.clientY;

      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (dotRef.current) {
          dotRef.current.style.transform = `translate3d(${lastCoordsRef.current.x}px, ${lastCoordsRef.current.y}px, 0)`;
        }
        updateTargetState(target);
        rafId = null;
      });
    };

    const onMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      isVisibleRef.current = true;
      setIsVisible(true);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  return (
    <>
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          html {
            scroll-behavior: smooth;
          }
        }
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: #fafafa;
        }
        ::-webkit-scrollbar-thumb {
          background: #d4d4d4;
          border-radius: 9999px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #737373;
        }
        @media (pointer: fine) {
          body {
            cursor: default;
          }
          p, h1, h2, h3, h4, li, code, pre {
            cursor: text;
          }
          .cursor-not-allowed {
            cursor: not-allowed;
          }
        }
      `}</style>

      {/* Zero-Lag Precision Dot with Adaptive Dark Contrast */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 pointer-events-none z-50 size-6 -ml-3 -mt-3 flex items-center justify-center transition-opacity duration-150 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span
          className={`absolute inset-0 rounded-full transition-[transform,opacity] duration-150 ease-out ${
            isHovered ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          } ${
            isDark
              ? 'bg-white/15 border border-white/80'
              : 'bg-neutral-900/5 border border-neutral-900/80'
          }`}
        />
        <span
          className={`size-2.5 rounded-full transition-transform duration-150 ease-out ${
            isHovered ? 'scale-[0.4]' : 'scale-100'
          } ${
            isDark
              ? 'bg-white ring-1 ring-black/40'
              : 'bg-neutral-900 ring-1 ring-white/70'
          }`}
        />
      </div>
    </>
  );
}

