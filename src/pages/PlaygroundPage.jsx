import React from 'react';
import { Grid2x2 } from 'lucide-react';
import ProjectImage from '../components/ProjectImage';
import PlaygroundHeaderNav from '../components/PlaygroundHeaderNav';
import { PLAYGROUND_RENDERS } from '../data/playgroundData';

/* --- PAGE 4: PLAYGROUND --- */
export default function PlaygroundPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-16 pb-24">
      <PlaygroundHeaderNav />

      <header className="max-w-3xl mb-12">
        <div className="inline-flex items-center gap-2 mb-6 font-mono text-xs text-neutral-600">
          <Grid2x2 className="size-4" strokeWidth={1.5} aria-hidden="true" />
          <span>Playground</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-medium text-neutral-900 mb-6 leading-[1.08] text-balance">
          Renders, Form Studies <br />&amp; Explorations
        </h1>
        <p className="text-lg md:text-xl text-neutral-600 leading-relaxed max-w-[65ch] font-normal text-pretty">
          An ongoing archive of 3D modeling experiments, physical clay models, material &amp; finish swatches, Blender lighting tests, and algorithmic surfaces.
        </p>
      </header>

      <section aria-labelledby="playground-grid-heading">
        <h2 id="playground-grid-heading" className="sr-only">
          CAD Renders &amp; Experimental Form Studies
        </h2>
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-5 space-y-5">
          {PLAYGROUND_RENDERS.map((item, idx) => (
            <div
              key={item.id}
              className="break-inside-avoid rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100"
            >
              <ProjectImage
                id={item.id}
                altText={item.alt || `${item.id} — Industrial design form and material study by Sahitya Kashyap`}
                fitMode="object-cover"
                withLoader={true}
                priority={idx < 4}
                className="w-full h-auto"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
