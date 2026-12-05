import React, { useEffect } from 'react';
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
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-16 pb-24">
      <PlaygroundHeaderNav />

      {/* Hero Header */}
      <header className="max-w-3xl mb-16">
        <div className="inline-flex items-center gap-2 mb-6 font-mono text-xs text-neutral-600">
          <Terminal className="size-4 text-neutral-600" strokeWidth={1.5} aria-hidden="true" />
          <span>Workflows &amp; Studio Tooling</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-medium text-neutral-900 mb-6 leading-[1.08] text-balance">
          Removing repetitive friction <br />
          <span className="text-neutral-500">from daily CAD work</span>
        </h1>

        <p className="text-lg md:text-xl text-neutral-600 leading-relaxed font-normal text-pretty">
          I would rather spend three hours automating a repeatable studio task using the tools on hand than spend twenty minutes repeating manual setup steps for every render pass.
        </p>
      </header>

      {/* 3 Philosophy Cards */}
      <section className="mb-16" aria-labelledby="workflow-philosophy-heading">
        <h2 id="workflow-philosophy-heading" className="sr-only">
          Workflow Leverage Philosophy
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-xl border border-neutral-200 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs text-neutral-500 tabular-nums block mb-3">
                01 · Repeatable Leverage
              </span>
              <h3 className="text-lg font-medium text-neutral-900 mb-2 text-balance">
                Never repeat what a system can automate
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-normal text-pretty">
                If an action takes more than three identical clicks per render or CAD revision, it belongs in a pipeline, a template, or a macro.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-neutral-200 font-mono text-xs text-neutral-500">
              Zero redundancy
            </div>
          </div>

          <div className="p-6 bg-white rounded-xl border border-neutral-200 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs text-neutral-500 tabular-nums block mb-3">
                02 · Resourceful Craft
              </span>
              <h3 className="text-lg font-medium text-neutral-900 mb-2 text-balance">
                Not code for code's sake
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-normal text-pretty">
                Shortcuts do not require heavy software. Use whichever tool fits the problem—Python scripts, Grasshopper definitions, CAD macros, or physical jigs.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-neutral-200 font-mono text-xs text-neutral-500">
              Pragmatic engineering
            </div>
          </div>

          <div className="p-6 bg-white rounded-xl border border-neutral-200 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs text-neutral-500 tabular-nums block mb-3">
                03 · Studio Tooling
              </span>
              <h3 className="text-lg font-medium text-neutral-900 mb-2 text-balance">
                Tools as part of the craft
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-normal text-pretty">
                Refining the studio pipeline removes setup fatigue so attention stays on proportions, surface continuity, and physical realization.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-neutral-200 font-mono text-xs text-neutral-500">
              Workflow R&amp;D
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED WORKFLOW ASSET: ID RENDERFLO */}
      <section className="bg-[#141415] text-[#ededed] rounded-2xl border border-neutral-800 p-6 md:p-12 mb-16">
        
        {/* Header Metadata Badges */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-neutral-800">
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-orange-500 text-black px-2.5 py-1 rounded-md font-mono text-xs font-medium tabular-nums">
              v3.3.0
            </span>
            <a 
              href="https://extensions.blender.org/add-ons/id-renderflo/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-orange-400 hover:text-orange-300 font-mono text-xs bg-[#19191b] border border-neutral-700 hover:border-neutral-600 px-3 py-1 rounded-md transition-colors duration-150"
            >
              <span>Official Blender Extension</span>
              <ExternalLink className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
            </a>
            <span className="text-[#a1a1a6] font-mono text-xs bg-[#19191b] border border-neutral-800 px-3 py-1 rounded-md tabular-nums">
              Blender 4.2 LTS – 5.2+
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#a1a1a6]">
            <ShieldCheck className="size-4 text-[#a1a1a6]" strokeWidth={1.5} aria-hidden="true" />
            <span>GPL-3.0 / MIT · Free &amp; Open</span>
          </div>
        </div>

        {/* Main Title, Icon & Pitch */}
        <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
          <div className="size-16 md:size-20 rounded-xl overflow-hidden border border-neutral-700 bg-[#19191b] shrink-0">
            <img 
              src={renderFloIcon} 
              alt="ID RenderFlo Blender Extension Official Icon" 
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-4xl font-medium text-[#ededed] mb-3 leading-tight text-balance">
              ID RenderFlo — Industrial Design Rendering Pipeline
            </h2>
            <p className="text-[#a1a1a6] text-sm md:text-base leading-relaxed font-normal text-pretty">
              KeyShot-style product visualization and CAD workflow embedded directly inside Blender's 3D Viewport. Native STEP &amp; Rhino <code className="text-[#ededed]">.3dm</code> ingestion, multi-shot studio cameras, procedural HDRI dome with 2D pin canvas, CMF matrix colorways, decals, and headless GPU batch rendering.
            </p>
          </div>
        </div>

        {/* Action / Download Bar */}
        <div className="p-6 bg-[#19191b] rounded-xl border border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
          <div className="space-y-1">
            <div className="text-[#ededed] font-mono text-sm font-medium">
              Official Blender Extensions Release
            </div>
            <p className="text-[#a1a1a6] text-xs font-mono text-pretty">
              Install via <code className="text-[#ededed]">Edit &gt; Preferences &gt; Get Extensions</code> or download the standalone package.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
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
              href="/assets/id_renderflo-3.3.0-website-standalone.zip" 
              download="id_renderflo-3.3.0-website-standalone.zip"
              className="inline-flex items-center gap-2 bg-[#ededed] hover:bg-white active:scale-[0.98] text-[#141415] px-4 h-10 rounded-lg font-medium text-sm transition-[background-color,transform] duration-150 ease-out"
            >
              <Download className="size-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Download .zip</span>
              <span className="text-xs text-neutral-600 font-mono tabular-nums">424 KB</span>
            </a>
          </div>
        </div>

        {/* Plugin Video Walkthrough */}
        <div className="w-full mb-10 rounded-xl overflow-hidden border border-neutral-800 bg-[#0f0f10]">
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

        {/* 6 Core Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          <div className="p-5 bg-[#19191b] rounded-xl border border-neutral-800 space-y-2">
            <div className="flex items-center gap-2.5 text-[#ededed]">
              <Box className="size-4 text-[#a1a1a6] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium">CAD Bridge</h3>
            </div>
            <p className="text-[#a1a1a6] text-xs font-normal leading-relaxed text-pretty">
              Native STEP, IGES, STL &amp; Rhino <code className="text-[#ededed]">.3dm</code> import with true CAD split normals, millimeter true-scale calibration (0.001x), and 1-click hot-reload.
            </p>
          </div>

          <div className="p-5 bg-[#19191b] rounded-xl border border-neutral-800 space-y-2">
            <div className="flex items-center gap-2.5 text-[#ededed]">
              <Camera className="size-4 text-[#a1a1a6] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium">Studio &amp; Camera Dock</h3>
            </div>
            <p className="text-[#a1a1a6] text-xs font-normal leading-relaxed text-pretty">
              Multi-shot framing, aspect ratio presets (1:1, 4:5, 16:9, 9:16, 2.39:1), camera padlock toggle, and independent per-studio render samples.
            </p>
          </div>

          <div className="p-5 bg-[#19191b] rounded-xl border border-neutral-800 space-y-2">
            <div className="flex items-center gap-2.5 text-[#ededed]">
              <Sliders className="size-4 text-[#a1a1a6] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium">HDRI Dome &amp; 2D Pin Canvas</h3>
            </div>
            <p className="text-[#a1a1a6] text-xs font-normal leading-relaxed text-pretty">
              Interactive 2D panoramic canvas inside the 3D Viewport with specular spotlights, softboxes, and surface normal raycasting to pin reflections onto fillets.
            </p>
          </div>

          <div className="p-5 bg-[#19191b] rounded-xl border border-neutral-800 space-y-2">
            <div className="flex items-center gap-2.5 text-[#ededed]">
              <Eye className="size-4 text-[#a1a1a6] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium">Materials &amp; CMF Matrix</h3>
            </div>
            <p className="text-[#a1a1a6] text-xs font-normal leading-relaxed text-pretty">
              Scrollable material shelf with live 3D preview sizing, 14 studio environments, procedural VDI 3400 spark erosion textures, and 1-click CMF quick-save.
            </p>
          </div>

          <div className="p-5 bg-[#19191b] rounded-xl border border-neutral-800 space-y-2">
            <div className="flex items-center gap-2.5 text-[#ededed]">
              <Layers className="size-4 text-[#a1a1a6] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium">Model Sets &amp; Exploded Views</h3>
            </div>
            <p className="text-[#a1a1a6] text-xs font-normal leading-relaxed text-pretty">
              Non-destructive parametric explosion slider and per-studio transform memory. Toggle between assembled hero and exploded technical views cleanly.
            </p>
          </div>

          <div className="p-5 bg-[#19191b] rounded-xl border border-neutral-800 space-y-2">
            <div className="flex items-center gap-2.5 text-[#ededed]">
              <Sticker className="size-4 text-[#a1a1a6] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium">Decals, Cutaways &amp; Batch</h3>
            </div>
            <p className="text-[#a1a1a6] text-xs font-normal leading-relaxed text-pretty">
              Conformal shrinkwrap surface stickers without Z-fighting, live boolean slicing cutaways, and sequential GPU batch matrix renders with DXF export.
            </p>
          </div>
        </div>

        {/* Simple 2-Step Installation for Blender 4.2+ */}
        <div className="p-6 bg-[#19191b] rounded-xl border border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-xs text-orange-400 block tabular-nums">
              Installation · Blender 4.2 LTS – 5.2+
            </span>
            <p className="text-[#a1a1a6] text-xs font-normal leading-relaxed text-pretty">
              In Blender, open <strong className="text-[#ededed] font-medium">Edit &gt; Preferences &gt; Get Extensions</strong>, search <strong className="text-orange-400 font-medium">ID RenderFlo</strong>, and click Install. Or choose <strong className="text-[#ededed] font-medium">Install from Disk...</strong> with the zip archive.
            </p>
          </div>
          <a 
            href="https://extensions.blender.org/add-ons/id-renderflo/"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-[#ededed] hover:text-white font-mono text-xs inline-flex items-center gap-1.5 border border-neutral-700 hover:border-neutral-500 px-3 h-9 rounded-lg bg-[#232325] transition-colors duration-150"
          >
            <span>View Extension Page</span>
            <ExternalLink className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Footer Note */}
      <div className="p-8 bg-white rounded-xl border border-neutral-200 max-w-2xl mx-auto text-center">
        <p className="text-neutral-800 text-base md:text-lg font-normal leading-relaxed mb-3 text-pretty">
          "The best tools are the ones you build because you got tired of repeating the same setup by hand."
        </p>
        <span className="font-mono text-xs text-neutral-500 block">
          Sahitya Kashyap · Industrial Designer
        </span>
      </div>
    </div>
  );
}
