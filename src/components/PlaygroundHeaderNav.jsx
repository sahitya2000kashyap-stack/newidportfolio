import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Grid2x2, Terminal } from 'lucide-react';

export default function PlaygroundHeaderNav() {
  const location = useLocation();
  const isPlayground = location.pathname === '/playground' || location.pathname === '/personal';
  const isExperiments = location.pathname === '/experiments';

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12 border-b border-neutral-200 pb-6">
      <Link 
        to="/" 
        className="group inline-flex items-center gap-2 font-mono text-xs text-neutral-500 hover:text-neutral-900 transition-colors duration-150"
      >
        <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
        <span>Back to home</span>
      </Link>

      {/* Dual Tab Switcher */}
      <div className="inline-flex items-center p-1 rounded-lg bg-[#f4f4f5] border border-neutral-200 text-sm self-start sm:self-auto gap-1">
        <Link
          to="/playground"
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md font-medium transition-[background-color,color] duration-150 ${
            isPlayground
              ? 'bg-neutral-900 text-white'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          <Grid2x2 className="size-4" strokeWidth={1.5} aria-hidden="true" />
          <span>Visual Lab</span>
        </Link>
        <Link
          to="/experiments"
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md font-medium transition-[background-color,color] duration-150 ${
            isExperiments
              ? 'bg-neutral-900 text-white'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          <Terminal className="size-4" strokeWidth={1.5} aria-hidden="true" />
          <span>Experiments</span>
        </Link>
      </div>
    </div>
  );
}

