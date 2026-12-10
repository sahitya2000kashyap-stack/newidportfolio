import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, ArrowUpRight, Grid2x2 } from 'lucide-react';
import ProjectImage from '../components/ProjectImage';
import { GraduationCapIcon } from '../components/Icons';
import { FLAGSHIP_2026_PROJECTS, ARCHIVE_PROJECTS } from '../data/projectsData';
import renderFloIcon from '../assets/id-renderflo-icon.webp';

/* --- PAGE 1: HOME --- */
export default function HomePage() {
  return (
    <div>
      <header className="max-w-[1400px] mx-auto px-6 md:px-12 pt-16 md:pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          
          {/* Main Hero Copy (Left) */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="inline-flex items-center gap-2.5 mb-6">
              <span className="relative flex size-2.5 shrink-0" aria-hidden="true">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex size-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full size-2.5 bg-orange-500"></span>
              </span>
              <p className="font-mono text-xs text-neutral-600">
                Industrial Designer · Future Factory, Mumbai
              </p>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-[72px] font-medium leading-[1.05] text-neutral-900 mb-6 text-balance">
              Designing for <br />
              <span className="text-neutral-500">the real world</span>
            </h1>
            
            <p className="text-lg md:text-xl text-neutral-600 max-w-2xl leading-relaxed font-normal text-pretty">
              Industrial designer translating human behavior into production hardware. Backed by four years of Tool &amp; Die training, I work across product form, ergonomics, and materials &amp; finishes so designs survive high-volume manufacturing.
            </p>
          </div>

          {/* Right Column: Compact Highlight Card */}
          <div className="lg:col-span-5 xl:col-span-4 flex lg:justify-end">
            <Link 
              to="/experiments" 
              className="group w-full max-w-md p-5 bg-[#141415] text-[#ededed] rounded-xl border border-neutral-800 hover:border-neutral-600 shadow-md transition-colors duration-150 ease-out"
            >
              <div className="flex items-start gap-4">
                <img 
                  src={renderFloIcon} 
                  alt="ID RenderFlo Blender Extension" 
                  className="size-11 rounded-lg object-cover border border-neutral-700 shrink-0" 
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-orange-400">
                      <span className="relative flex size-2 shrink-0" aria-hidden="true">
                        <span className="animate-ping motion-reduce:animate-none absolute inline-flex size-full rounded-full bg-orange-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full size-2 bg-orange-500"></span>
                      </span>
                      <span>Published Extension · v3.3.0</span>
                    </span>
                    <ArrowUpRight className="size-4 text-neutral-400 group-hover:text-white transition-colors duration-150 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  </div>

                  <h2 className="text-sm font-medium text-[#ededed] leading-snug text-balance">
                    ID RenderFlo — Industrial Design Rendering Pipeline
                  </h2>

                  <p className="text-xs text-[#a1a1a6] font-normal mt-1.5 leading-relaxed text-pretty">
                    Blender add-on for native 3D CAD import, studio camera presets, and click-to-aim lighting
                  </p>
                </div>
              </div>
            </Link>
          </div>

        </div>
      </header>

      {/* SECTION 1: 2026 FLAGSHIP PROJECTS (Keep blurred/locked until finished) */}
      <section id="work" className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-10 border-b border-neutral-200 pb-4 w-full">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-neutral-900 text-white font-mono text-xs font-medium tabular-nums rounded shrink-0">
              2026
            </span>
            <h2 className="text-sm font-medium text-neutral-900">
              Featured Flagship Works
            </h2>
          </div>
          <span className="text-xs font-mono text-neutral-500 self-end sm:self-auto shrink-0">
            In development
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {FLAGSHIP_2026_PROJECTS.map((proj, idx) => (
            <div 
              key={idx} 
              className="flex flex-col relative select-none cursor-not-allowed"
            >
              <div className="w-full aspect-[4/3] lg:aspect-[16/11] bg-neutral-100 overflow-hidden mb-6 relative rounded-2xl border border-neutral-200">
                <ProjectImage 
                  id={proj.thumbId} 
                  altText={`${proj.title} — ${proj.tagline}`}
                  priority={idx < 2}
                  className="filter blur-[8px] opacity-60 scale-105 pointer-events-none" 
                />
                
                <div className="absolute inset-0 bg-neutral-900/10 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center">
                  <div className="bg-[#141415]/90 border border-neutral-700 text-[#ededed] px-3 py-1.5 rounded-lg flex items-center gap-2 font-mono text-xs mb-1.5">
                    <Lock className="size-3.5 text-orange-400" strokeWidth={1.5} aria-hidden="true" />
                    <span>{idx === 0 ? "High-Airflow Air Purifier" : "Thermal Espresso Machine"}</span>
                  </div>
                  <span className="font-mono text-xs text-neutral-800">
                    {idx === 0 ? "Mold Engineering & Acoustics · 2026" : "Mechanical Motion & Finishes · 2026"}
                  </span>
                </div>
              </div>

              <div className="filter blur-[4px] opacity-40 pointer-events-none">
                <div className="flex items-center justify-between gap-3 mb-2 font-mono text-xs">
                  <span className="text-neutral-700 bg-neutral-100 px-2 py-0.5 rounded">
                    {proj.category}
                  </span>
                  <span className="text-neutral-500 tabular-nums">{proj.date}</span>
                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-medium text-neutral-900 mb-2 leading-snug text-balance">
                    {proj.title}
                  </h3>
                  <p className="text-neutral-600 text-sm font-normal leading-relaxed text-pretty">
                    {proj.tagline}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: 4 PAST CASE STUDIES */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8 border-t border-neutral-200 pt-12 pb-4 w-full">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-neutral-100 border border-neutral-200 text-neutral-700 font-mono text-xs tabular-nums rounded shrink-0">
              2023–2024
            </span>
            <h2 className="text-sm font-medium text-neutral-900">
              Archive Case Studies
            </h2>
          </div>
          <span className="text-xs font-mono text-neutral-500 tabular-nums self-end sm:self-auto shrink-0">
            4 projects
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {ARCHIVE_PROJECTS.map((proj) => (
            <Link 
              key={proj.slug} 
              to={`/project/${proj.slug}`}
              className="group flex flex-col"
            >
              <div className="w-full aspect-[16/10] md:aspect-[16/9] bg-neutral-100 overflow-hidden mb-4 rounded-xl border border-neutral-200 group-hover:border-neutral-400 transition-colors duration-150">
                <ProjectImage 
                  id={proj.thumbId} 
                  altText={`${proj.title} — ${proj.category} by Sahitya Kashyap`}
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5 font-mono text-xs text-neutral-500">
                  <span>{proj.category}</span>
                  <span className="tabular-nums">{proj.date}</span>
                </div>
                <h3 className="text-base font-medium text-neutral-900 mb-1 group-hover:text-neutral-600 transition-colors duration-150 leading-snug text-balance">
                  {proj.title}
                </h3>
                <p className="text-neutral-600 text-xs line-clamp-2 leading-relaxed text-pretty">
                  {proj.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Cross-Page Navigation Directory */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24" aria-labelledby="cross-page-heading">
        <div className="border-t border-neutral-200 pt-12">
          <h2 id="cross-page-heading" className="text-sm font-medium text-neutral-900 mb-6">
            More Work &amp; Background
          </h2>
          <div className="divide-y divide-neutral-200 border-y border-neutral-200 bg-white rounded-xl overflow-hidden">
            <Link 
              to="/commercial" 
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 hover:bg-neutral-50 transition-colors duration-150"
            >
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-neutral-600 font-mono text-xs">
                  <Lock className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>Protected Programs</span>
                </div>
                <h3 className="text-lg font-medium text-neutral-900 text-balance">Commercial Hardware</h3>
                <p className="text-neutral-600 text-sm max-w-xl text-pretty">
                  Mass-produced domestic cleaning tools, institutional water stations, and home energy enclosures.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 shrink-0">
                <span>View programs</span>
                <ArrowUpRight className="size-4 text-neutral-500 group-hover:text-neutral-900 transition-colors duration-150" strokeWidth={1.5} aria-hidden="true" />
              </div>
            </Link>

            <Link 
              to="/playground" 
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 hover:bg-neutral-50 transition-colors duration-150"
            >
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-neutral-600 font-mono text-xs">
                  <Grid2x2 className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>28 Studies</span>
                </div>
                <h3 className="text-lg font-medium text-neutral-900 text-balance">Design Playground</h3>
                <p className="text-neutral-600 text-sm max-w-xl text-pretty">
                  Physical clay studies, 3D lighting tests, sheet-metal nesting, and algorithmic texture experiments.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 shrink-0">
                <span>Browse studies</span>
                <ArrowUpRight className="size-4 text-neutral-500 group-hover:text-neutral-900 transition-colors duration-150" strokeWidth={1.5} aria-hidden="true" />
              </div>
            </Link>

            <Link 
              to="/about" 
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 hover:bg-neutral-50 transition-colors duration-150"
            >
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-neutral-600 font-mono text-xs">
                  <GraduationCapIcon className="size-3.5" />
                  <span>Experience &amp; Credentials</span>
                </div>
                <h3 className="text-lg font-medium text-neutral-900 text-balance">About Sahitya</h3>
                <p className="text-neutral-600 text-sm max-w-xl text-pretty">
                  DTU B.Des, DITE 4-year Tool &amp; Die diploma, Offsite Pro Chicago, SolidWorks CSWP certification, and work history.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 shrink-0">
                <span>Read profile</span>
                <ArrowUpRight className="size-4 text-neutral-500 group-hover:text-neutral-900 transition-colors duration-150" strokeWidth={1.5} aria-hidden="true" />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
