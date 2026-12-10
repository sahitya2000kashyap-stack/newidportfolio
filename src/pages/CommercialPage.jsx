import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, EyeOff, Copy, Check } from 'lucide-react';
import ProjectImage from '../components/ProjectImage';
import { LayersIcon, DropletsIcon, BatteryChargingIcon } from '../components/Icons';
import { COMMERCIAL_PROGRAMS } from '../data/commercialData';

function getProgramIcon(iconType) {
  switch (iconType) {
    case 'layers':
      return <LayersIcon className="size-4 text-neutral-700" />;
    case 'droplets':
      return <DropletsIcon className="size-4 text-neutral-700" />;
    case 'battery':
      return <BatteryChargingIcon className="size-4 text-neutral-700" />;
    default:
      return null;
  }
}

/* --- PAGE 3: COMMERCIAL --- */
export default function CommercialPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('design.er.saahi@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-16 pb-24">
      <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs text-neutral-600 hover:text-neutral-900 mb-10 transition-colors duration-150">
        <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
        <span>Back to home</span>
      </Link>
      
      <header className="max-w-3xl mb-16">
        <div className="inline-flex items-center gap-2 mb-6 font-mono text-xs text-neutral-600">
          <Lock className="size-4" strokeWidth={1.5} aria-hidden="true" />
          <span>Client-Confidential Commercial Programs</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-medium text-neutral-900 mb-6 leading-[1.08] text-balance">
          Commercialized &amp; <br /> Mass Produced Projects
        </h1>
        <p className="text-lg md:text-xl text-neutral-600 leading-relaxed font-normal text-pretty">
          Selected production programs spanning household appliances and institutional hardware. Focused on product form development and full-scale physical mockups, with client identities anonymized under non-disclosure agreements.
        </p>
      </header>

      <section className="space-y-20" aria-labelledby="commercial-programs-heading">
        <h2 id="commercial-programs-heading" className="sr-only">
          Commercial Hardware Programs
        </h2>
        {COMMERCIAL_PROGRAMS.map((prog, pIdx) => (
          <div key={pIdx} className="border-t border-neutral-200 pt-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="size-10 rounded-lg bg-[#f4f4f5] border border-neutral-200 flex items-center justify-center shrink-0">
                {getProgramIcon(prog.iconType)}
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-medium text-neutral-900 text-balance">{prog.category}</h3>
                <span className="text-xs font-mono text-neutral-600">{prog.badge}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {prog.items.map((item, itemIdx) => (
                <div 
                  key={itemIdx} 
                  className="bg-white rounded-xl border border-neutral-200 overflow-hidden flex flex-col justify-between"
                >
                  <div className="w-full aspect-[16/10] md:aspect-[16/9] bg-neutral-900 relative overflow-hidden border-b border-neutral-200">
                    <ProjectImage 
                      id={item.imageId} 
                      altText={`${item.title} — Client-Protected Hardware Preview`} 
                      priority={pIdx === 0 && itemIdx === 0}
                      className="w-full h-full object-cover filter blur-[8px] scale-105 opacity-35"
                    />
                    <div className="absolute inset-0 bg-neutral-950/55 flex flex-col items-center justify-center text-center p-4">
                      <div className="bg-[#141415]/95 border border-neutral-700 text-[#ededed] px-3 py-1.5 rounded-lg flex items-center gap-2 font-mono text-xs mb-1.5">
                        <EyeOff className="size-4 text-neutral-400" strokeWidth={1.5} aria-hidden="true" />
                        <span>Client Visual Redacted</span>
                      </div>
                      <span className="font-mono text-xs text-neutral-300">
                        Available for private walkthroughs
                      </span>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-xs text-neutral-600 block mb-2">{item.tag}</span>
                      <h4 className="text-lg md:text-xl font-medium text-neutral-900 mb-3 text-balance">{item.title}</h4>
                      <p className="text-neutral-600 text-sm leading-relaxed mb-6 font-normal text-pretty">{item.desc}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-200">
                      {item.specs.map((s, i) => (
                        <span key={i} className="text-xs font-mono bg-[#f4f4f5] border border-neutral-200 px-2.5 py-1 rounded-md text-neutral-700 tabular-nums">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
      
      <section className="mt-20 p-8 md:p-12 bg-[#141415] border border-neutral-800 rounded-2xl text-center flex flex-col items-center" aria-labelledby="walkthrough-heading">
        <h2 id="walkthrough-heading" className="text-2xl md:text-3xl font-medium text-[#ededed] mb-4 text-balance">Request a Commercial Portfolio Walkthrough</h2>
        <p className="text-[#b4b4ba] text-base mb-8 max-w-xl font-normal text-pretty">
          Available for private video walkthroughs covering design process, full-scale prototypes, and manufacturing details for hiring teams.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a 
            href="mailto:design.er.saahi@gmail.com?subject=Confidential%20Portfolio%20Review" 
            className="bg-[#ededed] text-[#141415] px-6 h-11 inline-flex items-center justify-center rounded-lg font-medium text-sm hover:bg-white active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out"
          >
            Email for access
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="bg-[#19191b] border border-neutral-700 hover:border-neutral-500 text-[#ededed] px-4 h-11 inline-flex items-center gap-2 rounded-lg font-mono text-xs cursor-pointer transition-colors duration-150"
          >
            {copiedEmail ? (
              <>
                <Check className="size-4 text-emerald-400" strokeWidth={1.5} aria-hidden="true" />
                <span>Copied design.er.saahi@gmail.com</span>
              </>
            ) : (
              <>
                <Copy className="size-4 text-[#a1a1a6]" strokeWidth={1.5} aria-hidden="true" />
                <span>design.er.saahi@gmail.com</span>
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}
