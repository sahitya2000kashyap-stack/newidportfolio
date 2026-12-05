import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Download } from 'lucide-react';
import ProjectImage from '../components/ProjectImage';
import BrandLogos from '../components/BrandLogos';
import { GraduationCapIcon, WrenchIcon } from '../components/Icons';
import { 
  EDUCATION_DATA, 
  COMPETENCIES_DATA, 
  CERTIFICATIONS_AND_AWARDS, 
  HONORS_AND_CREDENTIALS,
  WORK_EXPERIENCE_DATA 
} from '../data/aboutData';

/* --- PAGE 5: ABOUT ME --- */
export default function AboutPage() {
  useEffect(() => { 
    window.scrollTo(0, 0); 
  }, []);

  return (
    <div>
      <header className="max-w-[1400px] mx-auto px-6 md:px-12 pt-16 pb-20">
        <Link to="/" className="group inline-flex items-center gap-2 font-mono text-xs text-neutral-500 hover:text-neutral-900 mb-10 transition-colors duration-150">
          <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
          <span>Back to home</span>
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 mb-6">
              <span className="relative flex size-2.5 shrink-0" aria-hidden="true">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex size-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full size-2.5 bg-orange-500"></span>
              </span>
              <p className="font-mono text-xs text-neutral-600">
                Toolmaker &amp; Industrial Designer
              </p>
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-neutral-900 mb-6 leading-[1.08] text-balance">
              Design sensibility, <br />
              <span className="text-neutral-500">built on tooling</span>
            </h1>
            <p className="text-lg md:text-xl text-neutral-600 leading-relaxed font-normal mb-8 max-w-2xl text-pretty">
              Formal Industrial Design education from DTU and Offsite Pro, backed by four years of shopfloor Tool &amp; Die training. I build product languages, ergonomic hardware, and CMF specifications ready for mass tooling.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a 
                href="/assets/Sahitya_Kashyap_Industrial_Design_Resume.pdf" 
                download="Sahitya_Kashyap_Industrial_Design_Resume.pdf"
                className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 active:scale-[0.98] text-white px-5 h-10 rounded-lg text-sm font-medium transition-[background-color,transform] duration-150 ease-out"
              >
                <Download className="size-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <span className="font-mono text-xs text-neutral-500 tabular-nums">
                PDF · 586 KB
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
              <ProjectImage 
                id="sahitya-studio-cad-setup"
                altText="Sahitya Kashyap Studio CAD & Prototyping Setup with SolidWorks and 3D Printer" 
                priority={true}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Brands Worked With */}
      <BrandLogos 
        headline="Brands & Industry Client Experience"
        tagline="Design & manufacturing engagements across consumer appliances, cabin interior CMF, and additive manufacturing."
      />

      <section className="bg-[#141415] py-24 text-[#ededed]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          
          {/* Main 2-column layout: Education & Competencies + Work Experience */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
            
            <div className="lg:col-span-5 space-y-10">
              <div>
                <h2 className="text-2xl md:text-3xl font-medium text-[#ededed] mb-4 text-balance">Education &amp; Toolmaking Background</h2>
                <p className="text-[#a1a1a6] text-base font-normal leading-relaxed mb-6 text-pretty">
                  Industrial design driven by user research, physical form development, and production tolerances. My toolmaking background keeps design intent intact through engineering handoff.
                </p>
                <div className="flex flex-wrap gap-2">
                  {CERTIFICATIONS_AND_AWARDS.map((item, idx) => (
                    <span 
                      key={idx}
                      className={`px-3 py-1 border rounded-md text-xs font-mono ${
                        item.highlight 
                          ? 'bg-[#232325] text-[#ededed] border-neutral-700' 
                          : 'border-neutral-800 text-[#a1a1a6]'
                      }`}
                    >
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-[#19191b] rounded-xl border border-neutral-800 space-y-6">
                <h3 className="flex items-center gap-2 text-[#ededed] text-sm font-medium">
                  <GraduationCapIcon className="size-4 text-[#a1a1a6]" />
                  <span>Formal Education</span>
                </h3>
                <div className="space-y-4 text-sm">
                  {EDUCATION_DATA.map((edu, idx) => (
                    <div key={idx} className={idx > 0 ? "border-t border-neutral-800 pt-4" : ""}>
                      <h4 className="font-medium text-[#ededed]">{edu.title}</h4>
                      <p className="text-[#a1a1a6] text-xs mt-1">{edu.institution}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-[#19191b] rounded-xl border border-neutral-800 space-y-6">
                <h3 className="flex items-center gap-2 text-[#ededed] text-sm font-medium">
                  <WrenchIcon className="size-4 text-[#a1a1a6]" />
                  <span>Design Competencies</span>
                </h3>
                <div className="space-y-4 text-xs">
                  {COMPETENCIES_DATA.map((comp, idx) => (
                    <div key={idx} className={idx > 0 ? "border-t border-neutral-800 pt-4" : ""}>
                      <span className="text-[#a1a1a6] block mb-1">{comp.category}</span>
                      <p className="text-[#ededed] font-normal leading-relaxed">{comp.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-7">
              <h2 className="font-mono text-xs text-[#a1a1a6] mb-6">Work Experience</h2>
              <div className="divide-y divide-neutral-800">
                {WORK_EXPERIENCE_DATA.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="py-6 first:pt-0 last:pb-0 flex flex-col md:flex-row justify-between gap-4"
                  >
                    <div>
                      <h3 className="text-lg font-medium text-[#ededed]">{item.role}</h3>
                      <p className="text-[#a1a1a6] text-sm mt-1">{item.company}</p>
                    </div>
                    <div className="md:text-right flex flex-col md:items-end gap-1">
                      <span className="text-[#ededed] text-sm font-mono tabular-nums">{item.period}</span>
                      <span className="text-[#85858b] text-xs font-mono tabular-nums">{item.duration}</span>
                      <p className="text-[#a1a1a6] text-sm max-w-sm md:text-right font-normal mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Recognition & Certifications */}
          <div className="pt-12 border-t border-neutral-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
              
              <div className="lg:col-span-5">
                <h2 className="text-sm font-medium text-[#ededed] mb-2">
                  Honors &amp; Certifications
                </h2>
                <p className="text-[#a1a1a6] text-sm font-normal leading-relaxed max-w-sm">
                  Published software releases, national CAD medals, design press, and verified Dassault Systèmes credentials.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="divide-y divide-neutral-800">
                  {HONORS_AND_CREDENTIALS.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-medium text-[#ededed]">
                            {item.title}
                          </h3>
                          {item.tag && (
                            <span className="text-xs font-mono text-[#a1a1a6] bg-[#19191b] border border-neutral-800 px-2 py-0.5 rounded tabular-nums">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-[#a1a1a6] text-xs mt-1">
                          {item.subtitle} <span className="text-neutral-600">&middot;</span> <span className="font-mono text-[#85858b]">{item.organization}</span>
                        </p>
                      </div>

                      <div className="flex items-center sm:justify-end gap-3 shrink-0">
                        <span className="text-[#85858b] text-xs font-mono tabular-nums">{item.period}</span>
                        {item.link && (
                          <a 
                            href={item.link} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#a1a1a6] hover:text-white transition-colors duration-150 border border-neutral-800 hover:border-neutral-600 bg-[#19191b] px-2.5 py-1 rounded-md"
                            title={`Verify ${item.title}`}
                          >
                            <span>{item.linkLabel || 'Verify'}</span>
                            <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
