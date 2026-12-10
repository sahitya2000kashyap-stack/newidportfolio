import React from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';
import { ArrowLeft, Home, Compass, Wrench, Mail } from 'lucide-react';

export default function NotFoundPage() {
  const location = useLocation();

  // Automatic recovery for legacy URLs ending in .html or index
  if (location.pathname.endsWith('.html') || location.pathname === '/index') {
    const cleanPath = location.pathname.replace(/\.html$/, '');
    return <Navigate to={cleanPath === '/index' ? '/' : cleanPath} replace />;
  }

  return (
    <div className="min-h-[75dvh] flex items-center justify-center px-6 py-24">
      <div className="max-w-xl w-full text-center">
        <p className="font-mono text-xs text-neutral-500 mb-6 tabular-nums">
          404 · Page not found
        </p>
        
        <h1 className="text-6xl md:text-7xl font-medium text-neutral-900 mb-4 font-mono tabular-nums text-balance">
          404
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-medium text-neutral-800 mb-4 text-balance">
          Page not found
        </h2>
        
        <p className="text-neutral-600 text-base font-normal leading-relaxed mb-10 max-w-md mx-auto text-pretty">
          This route does not exist or may have moved. Choose one of the main sections below.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto mb-10 font-mono text-xs text-left">
          <Link 
            to="/" 
            className="p-4 bg-white hover:bg-neutral-50 rounded-xl border border-neutral-200 hover:border-neutral-400 transition-colors duration-150 flex items-center gap-3 group"
          >
            <Home className="size-4 text-neutral-500 group-hover:text-neutral-900 transition-colors duration-150 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <span className="font-medium text-neutral-900 block">Home</span>
              <span className="text-neutral-600 text-xs">Featured projects</span>
            </div>
          </Link>

          <Link 
            to="/commercial" 
            className="p-4 bg-white hover:bg-neutral-50 rounded-xl border border-neutral-200 hover:border-neutral-400 transition-colors duration-150 flex items-center gap-3 group"
          >
            <Compass className="size-4 text-neutral-500 group-hover:text-neutral-900 transition-colors duration-150 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <span className="font-medium text-neutral-900 block">Commercial</span>
              <span className="text-neutral-600 text-xs">Production programs</span>
            </div>
          </Link>

          <Link 
            to="/playground" 
            className="p-4 bg-white hover:bg-neutral-50 rounded-xl border border-neutral-200 hover:border-neutral-400 transition-colors duration-150 flex items-center gap-3 group"
          >
            <Compass className="size-4 text-neutral-500 group-hover:text-neutral-900 transition-colors duration-150 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <span className="font-medium text-neutral-900 block">Playground</span>
              <span className="text-neutral-600 text-xs">Form &amp; material archive</span>
            </div>
          </Link>

          <Link 
            to="/experiments" 
            className="p-4 bg-white hover:bg-neutral-50 rounded-xl border border-neutral-200 hover:border-neutral-400 transition-colors duration-150 flex items-center gap-3 group"
          >
            <Wrench className="size-4 text-neutral-500 group-hover:text-neutral-900 transition-colors duration-150 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <span className="font-medium text-neutral-900 block">Experiments</span>
              <span className="text-neutral-600 text-xs">ID RenderFlo add-on</span>
            </div>
          </Link>

          <Link 
            to="/about" 
            className="p-4 bg-white hover:bg-neutral-50 rounded-xl border border-neutral-200 hover:border-neutral-400 transition-colors duration-150 flex items-center gap-3 group"
          >
            <Compass className="size-4 text-neutral-500 group-hover:text-neutral-900 transition-colors duration-150 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <span className="font-medium text-neutral-900 block">About</span>
              <span className="text-neutral-600 text-xs">Background &amp; CV</span>
            </div>
          </Link>

          <a 
            href="mailto:design.er.saahi@gmail.com" 
            className="p-4 bg-white hover:bg-neutral-50 rounded-xl border border-neutral-200 hover:border-neutral-400 transition-colors duration-150 flex items-center gap-3 group"
          >
            <Mail className="size-4 text-neutral-500 group-hover:text-neutral-900 transition-colors duration-150 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <span className="font-medium text-neutral-900 block">Contact</span>
              <span className="text-neutral-600 text-xs">Direct email</span>
            </div>
          </a>
        </div>

        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-xs font-mono font-medium text-neutral-900 hover:text-neutral-600 transition-colors duration-150 underline underline-offset-4"
        >
          <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
          <span>Back to homepage</span>
        </Link>
      </div>
    </div>
  );
}

