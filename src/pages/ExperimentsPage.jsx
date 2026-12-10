import React from 'react';
import { 
  Download, 
  Terminal, 
  Camera, 
  Layers, 
  Box, 
  Sliders, 
  Eye, 
  ShieldCheck, 
  Sticker, 
  ExternalLink
} from 'lucide-react';
import PlaygroundHeaderNav from '../components/PlaygroundHeaderNav';
import renderFloIcon from '../assets/id-renderflo-icon.webp';

export default function ExperimentsPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-16 pb-24">
      <PlaygroundHeaderNav />

      {/* Hero Header */}
      <header className="max-w-2xl mb-12">
        <div className="inline-flex items-center gap-2 mb-6 font-mono text-xs text-neutral-600">
          <Terminal className="size-4 text-neutral-600" strokeWidth={1.5} aria-hidden="true" />
          <span>Workflows &amp; Studio Tooling</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-medium text-neutral-900 mb-6 leading-[1.08] text-balance">
          Removing repetitive friction <br />
          <span className="text-neutral-500">from daily CAD work</span>
        </h1>

        <p className="text-lg md:text-xl text-neutral-600 leading-relaxed font-normal text-pretty">
          Built to automate repetitive setup steps—lighting rigs, camera views, and material variations—so studio time stays focused on product design.
        </p>
      </header>

      {/* FEATURED WORKFLOW ASSET: ID RENDERFLO (Primary Focus First) */}
      <section className="bg-[#141415] text-[#ededed] rounded-2xl p-6 md:p-12 mb-16">
        
        {/* Header Metadata Badges */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-neutral-800">
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-orange-500 text-black px-2.5 py-1 rounded-md font-mono text-xs font-medium tabular-nums">
              v3.4.0
            </span>
            <a 
              href="https://extensions.blender.org/add-ons/id-renderflo/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-orange-400 hover:text-orange-300 font-mono text-xs px-2.5 py-1 rounded-md bg-[#19191b] transition-colors duration-150"
            >
              <span>Official Blender Extension</span>
              <ExternalLink className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
            </a>
            <span className="text-[#b4b4ba] font-mono text-xs tabular-nums">
              Blender 4.2 LTS – 5.2+
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#b4b4ba]">
            <ShieldCheck className="size-4 text-[#b4b4ba]" strokeWidth={1.5} aria-hidden="true" />
            <span>GPL-3.0 / MIT · Free &amp; Open</span>
          </div>
        </div>

        {/* Main Title, Icon & Pitch */}
        <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
          <img 
            src={renderFloIcon} 
            alt="ID RenderFlo Blender Extension Official Icon" 
            loading="eager"
            fetchPriority="high"
            className="size-16 md:size-20 rounded-xl object-cover border border-neutral-700 bg-[#19191b] shrink-0"
          />
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-4xl font-medium text-[#ededed] mb-3 leading-tight text-balance">
              ID RenderFlo — Industrial Design Rendering Pipeline
            </h2>
            <p className="text-[#b4b4ba] text-sm md:text-base leading-relaxed font-normal text-pretty">
              Product rendering and CAD setup workflow built directly into Blender's 3D Viewport: native STEP and Rhino (<code className="text-[#ededed]">.3dm</code>) import, multi-angle studio cameras, an interactive 2D lighting canvas, colorway variants, decals, and batch rendering.
            </p>
          </div>
        </div>

        {/* Action / Download Strip (flat hairline divider, no nested bordered card) */}
        <div className="py-5 border-y border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
          <div className="space-y-1 max-w-xl">
            <div className="text-[#ededed] font-mono text-sm font-medium">
              Official Blender Extensions Release
            </div>
            <p className="text-[#b4b4ba] text-xs font-mono text-pretty">
              Install from <code className="text-[#ededed]">Edit &gt; Preferences &gt; Get Extensions</code> or download the standalone archive.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a 
              href="https://extensions.blender.org/add-ons/id-renderflo/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 active:scale-[0.98] text-black px-4 h-10 rounded-lg font-medium text-sm transition-[background-color,transform] duration-150 ease-out"
            >
              <span>Blender Extensions</span>
              <ExternalLink className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </a>

            <a 
              href="/assets/id_renderflo-3.4.0-website-standalone.zip" 
              download="id_renderflo-3.4.0-website-standalone.zip"
              className="inline-flex items-center gap-2 bg-[#ededed] hover:bg-white active:scale-[0.98] text-[#141415] px-4 h-10 rounded-lg font-medium text-sm transition-[background-color,transform] duration-150 ease-out"
            >
              <Download className="size-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Download .zip</span>
              <span className="text-xs text-neutral-700 font-mono tabular-nums">427 KB</span>
            </a>
          </div>
        </div>

        {/* Plugin Video Walkthrough */}
        <div className="w-full mb-12 rounded-xl overflow-hidden bg-[#0f0f10]">
          <div className="relative w-full aspect-video">
            <iframe 
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/10DBt2Cq2s4?si=rHB0aVM1yBxrUf5e" 
              title="ID RenderFlo — Blender Extension Walkthrough & Demo" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerPolicy="strict-origin-when-cross-origin" 
              allowFullScreen
            />
          </div>
        </div>

        {/* 6 Core Features (flat editorial grid, no nested card borders) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 mb-12">
          <div className="pt-4 border-t border-neutral-800 space-y-2">
            <div className="flex items-center gap-2.5 text-[#ededed]">
              <Box className="size-4 text-[#b4b4ba] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium text-balance">CAD Import Bridge</h3>
            </div>
            <p className="text-[#b4b4ba] text-xs font-normal leading-relaxed text-pretty">
              Direct STEP, IGES, STL &amp; Rhino (<code className="text-[#ededed]">.3dm</code>) import with nested Rhino layer hierarchy capture, clean surface shading, true millimeter scale, and one-click model reload.
            </p>
          </div>

          <div className="pt-4 border-t border-neutral-800 space-y-2">
            <div className="flex items-center gap-2.5 text-[#ededed]">
              <Camera className="size-4 text-[#b4b4ba] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium text-balance">Studio &amp; Camera Presets</h3>
            </div>
            <p className="text-[#b4b4ba] text-xs font-normal leading-relaxed text-pretty">
              Multi-shot framing, aspect ratio presets (1:1, 4:5, 16:9, 9:16, 2.39:1), camera lock toggle, and independent quality settings per studio view.
            </p>
          </div>

          <div className="pt-4 border-t border-neutral-800 space-y-2">
            <div className="flex items-center gap-2.5 text-[#ededed]">
              <Sliders className="size-4 text-[#b4b4ba] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium text-balance">2D Lighting Canvas &amp; Pinning</h3>
            </div>
            <p className="text-[#b4b4ba] text-xs font-normal leading-relaxed text-pretty">
              Interactive 2D lighting editor inside the viewport with spotlights, softboxes, and click-to-aim pinning directly onto curved surfaces.
            </p>
          </div>

          <div className="pt-4 border-t border-neutral-800 space-y-2">
            <div className="flex items-center gap-2.5 text-[#ededed]">
              <Eye className="size-4 text-[#b4b4ba] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium text-balance">Material Library &amp; Colorways</h3>
            </div>
            <p className="text-[#b4b4ba] text-xs font-normal leading-relaxed text-pretty">
              Scrollable material shelf with live texture scaling, 14 studio setups, realistic mold-grain matte textures (VDI 3400), and instant colorway saving.
            </p>
          </div>

          <div className="pt-4 border-t border-neutral-800 space-y-2">
            <div className="flex items-center gap-2.5 text-[#ededed]">
              <Layers className="size-4 text-[#b4b4ba] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium text-balance">Model Sets &amp; Exploded Views</h3>
            </div>
            <p className="text-[#b4b4ba] text-xs font-normal leading-relaxed text-pretty">
              Adjustable part-explosion slider and saved part positions per camera view to toggle cleanly between assembled and exploded hardware layouts.
            </p>
          </div>

          <div className="pt-4 border-t border-neutral-800 space-y-2">
            <div className="flex items-center gap-2.5 text-[#ededed]">
              <Sticker className="size-4 text-[#b4b4ba] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium text-balance">Decals, Cutaways &amp; Batch</h3>
            </div>
            <p className="text-[#b4b4ba] text-xs font-normal leading-relaxed text-pretty">
              Surface-wrapped labels without overlap flicker, live cross-section cutaways, sequential batch rendering, and 2D CAD cutting profile export.
            </p>
          </div>
        </div>

        {/* Simple 2-Step Installation for Blender 4.2+ */}
        <div className="pt-6 border-t border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <span className="font-mono text-xs text-orange-400 block tabular-nums">
              Installation · Blender 4.2 LTS – 5.2+
            </span>
            <p className="text-[#b4b4ba] text-xs font-normal leading-relaxed text-pretty">
              Open <strong className="text-[#ededed] font-medium">Edit &gt; Preferences &gt; Get Extensions</strong> in Blender, search <strong className="text-orange-400 font-medium">ID RenderFlo</strong>, and click Install—or choose <strong className="text-[#ededed] font-medium">Install from Disk...</strong> using the downloaded zip.
            </p>
          </div>
          <a 
            href="https://extensions.blender.org/add-ons/id-renderflo/"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-[#ededed] hover:text-white font-mono text-xs inline-flex items-center gap-1.5 border border-neutral-700 hover:border-neutral-500 px-3 h-9 rounded-lg bg-[#19191b] transition-colors duration-150"
          >
            <span>View Extension Page</span>
            <ExternalLink className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Workflow Principles (below primary showcase, no numbered labels) */}
      <section className="mb-16" aria-labelledby="workflow-philosophy-heading">
        <h2 id="workflow-philosophy-heading" className="text-sm font-medium text-neutral-900 mb-6">
          Workflow Principles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-xl border border-neutral-200 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-medium text-neutral-900 mb-2 text-balance">
                Automate repeated steps
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-normal text-pretty">
                Any sequence taking three or more identical clicks per model revision belongs in a macro, template, or studio script.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-neutral-200 font-mono text-xs text-neutral-600">
              Zero redundancy
            </div>
          </div>

          <div className="p-6 bg-white rounded-xl border border-neutral-200 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-medium text-neutral-900 mb-2 text-balance">
                Build with what fits
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-normal text-pretty">
                Good workflow shortcuts don't need complex stacks—Python scripts, Grasshopper definitions, CAD macros, or simple physical workshop jigs.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-neutral-200 font-mono text-xs text-neutral-600">
              Pragmatic engineering
            </div>
          </div>

          <div className="p-6 bg-white rounded-xl border border-neutral-200 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-medium text-neutral-900 mb-2 text-balance">
                Tooling supports the craft
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-normal text-pretty">
                Removing manual setup fatigue keeps attention on proportions, surface continuity, and physical realization.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-neutral-200 font-mono text-xs text-neutral-600">
              Workflow R&amp;D
            </div>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <div className="p-8 bg-white rounded-xl border border-neutral-200 max-w-2xl mx-auto text-center">
        <p className="text-neutral-800 text-base md:text-lg font-normal leading-relaxed mb-3 text-pretty">
          "The best tools are the ones you build because you got tired of repeating the same setup by hand."
        </p>
        <span className="font-mono text-xs text-neutral-600 block">
          Sahitya Kashyap · Industrial Designer
        </span>
      </div>
    </div>
  );
}
