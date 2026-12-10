import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, Quote, Wrench } from 'lucide-react';
import ProjectImage from '../components/ProjectImage';
import ImageLightbox from '../components/ImageLightbox';
import { ALL_PROJECTS, ARCHIVE_PROJECTS } from '../data/projectsData';

function ZoomableFigure({
  imageId,
  altText,
  caption,
  aspectClass = 'aspect-[16/10]',
  fitMode = 'object-cover',
  priority = false,
  containerClass = 'bg-neutral-100 rounded-xl',
  showCaption = false,
  figNumber,
  centeredCaption = false,
  onOpen,
}) {
  return (
    <figure>
      <button
        type="button"
        onClick={() => onOpen({ id: imageId, alt: altText || 'Case study visual', caption: showCaption ? caption : undefined })}
        aria-label={`Inspect full size: ${altText || 'Case study visual'}`}
        className={`group relative block w-full ${aspectClass} ${containerClass} overflow-hidden border border-neutral-200 hover:border-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 transition-colors duration-150 cursor-zoom-in text-left`}
      >
        <ProjectImage
          id={imageId}
          altText={altText}
          fitMode={fitMode}
          priority={priority}
          className="w-full h-full"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#141415]/85 text-white font-mono text-[11px] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 pointer-events-none"
        >
          <Maximize2 className="size-3.5" strokeWidth={1.5} />
          <span>Expand</span>
        </span>
      </button>
      {showCaption && caption && (
        <figcaption
          className={`font-mono text-xs text-neutral-500 tabular-nums mt-3 ${centeredCaption ? 'text-center' : ''}`}
        >
          {figNumber ? `Fig. ${figNumber} — ${caption}` : caption}
        </figcaption>
      )}
    </figure>
  );
}

/* --- PROJECT CASE STUDY PAGE --- */
export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [zoomImage, setZoomImage] = useState(null);

  const project = ALL_PROJECTS.find((p) => p.slug === slug);
  const archiveIndex = ARCHIVE_PROJECTS.findIndex((p) => p.slug === slug);
  const isArchiveProject = archiveIndex !== -1;
  const showCaptions = !isArchiveProject;
  const showSpecs = !isArchiveProject && !!project?.specs;

  const prevProject = isArchiveProject && archiveIndex > 0 ? ARCHIVE_PROJECTS[archiveIndex - 1] : null;
  const nextProject =
    isArchiveProject && archiveIndex < ARCHIVE_PROJECTS.length - 1
      ? ARCHIVE_PROJECTS[archiveIndex + 1]
      : null;

  if (!project) {
    return (
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-32 text-center">
        <h1 className="text-2xl font-medium text-neutral-900 mb-4">Project Not Found</h1>
        <p className="text-sm text-neutral-600 mb-6">
          That case study route does not exist or is no longer listed.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#171717] text-white rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors"
        >
          <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
          <span>Back to projects</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="pb-24">
      <header className="max-w-[1400px] mx-auto px-6 md:px-12 pt-16 pb-16">
        <div className="max-w-4xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-neutral-600 hover:text-neutral-900 mb-10 transition-colors duration-150"
          >
            <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Back to projects</span>
          </Link>

          <div className="mb-6 flex flex-wrap gap-2">
            <span className="px-2.5 py-1 bg-[#f4f4f5] border border-neutral-200 text-neutral-700 text-xs rounded-md font-mono">
              {project.category}
            </span>
            <span className="px-2.5 py-1 bg-[#f4f4f5] border border-neutral-200 text-neutral-700 text-xs rounded-md font-mono tabular-nums">
              {project.date} · {project.timeline}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-medium text-neutral-900 mb-6 leading-[1.08] text-balance">
            {project.title}
          </h1>
          <p className="text-lg md:text-xl text-neutral-600 leading-relaxed max-w-3xl font-normal text-pretty">
            {project.tagline}
          </p>

          {project.metaHeader && (
            <div className="mt-8 pt-6 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs text-neutral-600 tabular-nums">
              <div>
                <span className="text-neutral-500 block mb-1">Timeline</span>
                {project.metaHeader.timeline}
              </div>
              <div>
                <span className="text-neutral-500 block mb-1">Client / Context</span>
                {project.metaHeader.client}
              </div>
              <div>
                <span className="text-neutral-500 block mb-1">Focus</span>
                {project.metaHeader.focus}
              </div>
            </div>
          )}
        </div>

        {project.heroMetrics && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 mt-12 pt-8 border-t border-neutral-200 font-mono tabular-nums">
            {project.heroMetrics.map((m, idx) => (
              <div key={idx}>
                <span className="text-xs text-neutral-500 block mb-1">{m.label}</span>
                <span className="text-lg font-medium text-neutral-900">{m.val}</span>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* Main Wide Hero Banner */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-24">
        <ZoomableFigure
          imageId={project.heroId}
          altText={`${project.title} Hero Industrial Design Render`}
          aspectClass={project.heroAspectClass || 'aspect-[16/10] md:aspect-[21/9]'}
          containerClass="bg-neutral-100 rounded-2xl"
          priority={true}
          showCaption={false}
          onOpen={setZoomImage}
        />
      </div>

      {/* Dynamic Case Study Blocks */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 space-y-24" aria-labelledby="case-study-heading">
        <h2 id="case-study-heading" className="sr-only">
          Detailed Case Study &amp; Engineering Process
        </h2>

        {project.deckBlocks &&
          project.deckBlocks.map((block, idx) => {
            /* LAYOUT: Video Embed (YouTube Privacy-Enhanced Player) */
            if (block.type === 'video_embed') {
              return (
                <section key={idx} className="border-t border-neutral-200 pt-16">
                  <div className="max-w-2xl mb-8">
                    <span className="font-mono text-xs text-neutral-500 block mb-2">{block.tag}</span>
                    <h3 className="text-2xl md:text-3xl font-medium text-neutral-900 mb-3 text-balance">{block.title}</h3>
                    {block.desc && (
                      <p className="text-base text-neutral-600 font-normal leading-relaxed max-w-[65ch] text-pretty">{block.desc}</p>
                    )}
                  </div>
                  <div className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-neutral-200 bg-black">
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube-nocookie.com/embed/${block.youtubeId}?rel=0&modestbranding=1`}
                      title={block.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  <span className="font-mono text-xs text-neutral-500 block mt-3 text-center">
                    Mechanism demo video
                  </span>
                </section>
              );
            }

            /* LAYOUT: Thin Horizontal Strip */
            if (block.type === 'thin_horizontal_strip') {
              return (
                <section key={idx} className="border-t border-neutral-200 pt-16">
                  <div className="max-w-2xl mb-8">
                    <span className="font-mono text-xs text-neutral-500 block mb-2">{block.tag}</span>
                    <h3 className="text-2xl md:text-3xl font-medium text-neutral-900 mb-3 text-balance">{block.title}</h3>
                    {block.desc && (
                      <p className="text-base text-neutral-600 font-normal leading-relaxed max-w-[65ch] text-pretty">{block.desc}</p>
                    )}
                  </div>
                  <ZoomableFigure
                    imageId={block.imageId}
                    altText={block.caption || block.title}
                    aspectClass={block.aspectClass || 'aspect-[21/8]'}
                    fitMode={block.fitMode || 'object-contain'}
                    containerClass="bg-white p-2 rounded-xl"
                    showCaption={showCaptions}
                    figNumber={idx + 1}
                    caption={block.caption}
                    onOpen={setZoomImage}
                  />
                </section>
              );
            }

            /* LAYOUT: Problem Breakdown */
            if (block.type === 'problem_breakdown') {
              return (
                <section key={idx} className="border-t border-neutral-200 pt-16">
                  <div className="max-w-2xl mb-8">
                    <span className="font-mono text-xs text-neutral-500 block mb-2">{block.tag}</span>
                    <h3 className="text-2xl md:text-3xl font-medium text-neutral-900 mb-4 text-balance">{block.title}</h3>
                    <p className="text-base md:text-lg text-neutral-600 font-normal leading-relaxed max-w-[65ch] mb-6 text-pretty">
                      {block.desc}
                    </p>

                    {block.steps && (
                      <div className="flex flex-wrap gap-3 font-mono text-xs">
                        {block.steps.map((st, sIdx) => (
                          <div
                            key={sIdx}
                            className="bg-white border border-neutral-200 text-neutral-800 px-3 py-2 rounded-lg flex items-center gap-2 tabular-nums"
                          >
                            <span className="size-5 rounded-md bg-neutral-900 text-white flex items-center justify-center text-xs font-medium">
                              {sIdx + 1}
                            </span>
                            <span>{st}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <ZoomableFigure
                    imageId={block.imageId}
                    altText={block.caption || block.title}
                    aspectClass={block.aspectClass || 'aspect-[16/9]'}
                    fitMode={block.fitMode || 'object-cover'}
                    showCaption={showCaptions}
                    figNumber={idx + 1}
                    caption={block.caption}
                    onOpen={setZoomImage}
                  />
                </section>
              );
            }

            /* LAYOUT: Success Criteria Cards */
            if (block.type === 'criteria_cards') {
              return (
                <section key={idx} className="border-t border-neutral-200 pt-16">
                  <div className="max-w-2xl mb-8">
                    <span className="font-mono text-xs text-neutral-500 block mb-2">{block.tag}</span>
                    <h3 className="text-2xl md:text-3xl font-medium text-neutral-900 text-balance">{block.title}</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {block.items.map((it, iIdx) => (
                      <div
                        key={iIdx}
                        className="p-6 bg-white rounded-xl border border-neutral-200 flex flex-col justify-between"
                      >
                        <span className="font-mono text-xs text-neutral-500 tabular-nums mb-4 block">
                          Criterion {iIdx + 1}
                        </span>
                        <div>
                          <h4 className="text-lg font-medium text-neutral-900 mb-2">{it.title}</h4>
                          <p className="text-neutral-600 text-sm font-normal leading-relaxed">{it.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            /* LAYOUT: Text Top, Big Image Bottom (and Evaluation Verification) */
            if (block.type === 'text_top_image_bottom' || block.type === 'success_verification') {
              return (
                <section key={idx} className="border-t border-neutral-200 pt-16">
                  <div className="max-w-2xl mb-8">
                    <span className="font-mono text-xs text-neutral-500 block mb-2">{block.tag}</span>
                    <h3 className="text-2xl md:text-3xl font-medium text-neutral-900 mb-3 text-balance">{block.title}</h3>
                    {block.desc && (
                      <p className="text-base text-neutral-600 font-normal leading-relaxed max-w-[65ch] text-pretty">{block.desc}</p>
                    )}
                  </div>
                  <ZoomableFigure
                    imageId={block.imageId}
                    altText={block.caption || block.title}
                    aspectClass={block.aspectClass || 'aspect-[16/10]'}
                    fitMode={block.fitMode || 'object-cover'}
                    showCaption={showCaptions}
                    figNumber={idx + 1}
                    caption={block.caption}
                    onOpen={setZoomImage}
                  />
                </section>
              );
            }

            /* LAYOUT: Text Left, Image Right / Brand Manifesto */
            if (block.type === 'text_left_image_right' || block.type === 'brand_manifesto') {
              return (
                <section key={idx} className="border-t border-neutral-200 pt-16">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5 space-y-4">
                      <span className="font-mono text-xs text-neutral-500 block">{block.tag}</span>
                      <h3 className="text-2xl md:text-3xl font-medium text-neutral-900 leading-snug text-balance">
                        {block.title}
                      </h3>
                      <p className="text-base text-neutral-600 font-normal leading-relaxed max-w-[65ch] text-pretty">{block.desc}</p>
                    </div>
                    <div className="lg:col-span-7">
                      <ZoomableFigure
                        imageId={block.imageId}
                        altText={block.caption || block.title}
                        aspectClass={block.aspectClass || 'aspect-[16/10]'}
                        fitMode={block.fitMode || 'object-cover'}
                        showCaption={showCaptions}
                        figNumber={idx + 1}
                        caption={block.caption}
                        onOpen={setZoomImage}
                      />
                    </div>
                  </div>
                </section>
              );
            }

            /* LAYOUT: Image Left, Text Right */
            if (block.type === 'text_right_image_left') {
              return (
                <section key={idx} className="border-t border-neutral-200 pt-16">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-7 order-2 lg:order-1">
                      <ZoomableFigure
                        imageId={block.imageId}
                        altText={block.caption || block.title}
                        aspectClass={block.aspectClass || 'aspect-[16/10]'}
                        fitMode={block.fitMode || 'object-cover'}
                        showCaption={showCaptions}
                        figNumber={idx + 1}
                        caption={block.caption}
                        onOpen={setZoomImage}
                      />
                    </div>
                    <div className="lg:col-span-5 order-1 lg:order-2 space-y-4">
                      <span className="font-mono text-xs text-neutral-500 block">{block.tag}</span>
                      <h3 className="text-2xl md:text-3xl font-medium text-neutral-900 leading-snug text-balance">
                        {block.title}
                      </h3>
                      <p className="text-base text-neutral-600 font-normal leading-relaxed max-w-[65ch] text-pretty">{block.desc}</p>
                    </div>
                  </div>
                </section>
              );
            }

            /* LAYOUT: Comparison Columns */
            if (block.type === 'comparison_columns') {
              return (
                <section key={idx} className="border-t border-neutral-200 pt-16">
                  <div className="max-w-2xl mb-8">
                    <span className="font-mono text-xs text-neutral-500 block mb-2">{block.tag}</span>
                    <h3 className="text-2xl md:text-3xl font-medium text-neutral-900 text-balance">{block.title}</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {block.concepts.map((c, cIdx) => (
                      <div
                        key={cIdx}
                        className={`p-6 rounded-xl border flex flex-col justify-between ${
                          c.selected
                            ? 'bg-[#141415] text-[#ededed] border-neutral-800'
                            : 'bg-white text-neutral-900 border-neutral-200'
                        }`}
                      >
                        <div>
                          <div className="flex justify-between items-center mb-4 font-mono text-xs">
                            <span className={c.selected ? 'text-orange-400 font-medium' : 'text-neutral-500'}>
                              {c.tag}
                            </span>
                            {c.selected && (
                              <span className="bg-orange-500 text-black px-2 py-0.5 rounded font-medium">
                                Selected
                              </span>
                            )}
                          </div>
                          <h4 className="text-xl font-medium mb-4">{c.name}</h4>
                          <div className="space-y-3 text-sm font-normal">
                            <p>
                              <strong className={c.selected ? 'text-[#ededed] font-medium' : 'text-neutral-900 font-medium'}>
                                Pros:
                              </strong>{' '}
                              {c.pros}
                            </p>
                            <p>
                              <strong className={c.selected ? 'text-[#ededed] font-medium' : 'text-neutral-900 font-medium'}>
                                Cons:
                              </strong>{' '}
                              {c.cons}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            /* LAYOUT: Pure Standalone Render Spread */
            if (block.type === 'pure_render_spread') {
              return (
                <section key={idx} className="border-t border-neutral-200 pt-12">
                  <ZoomableFigure
                    imageId={block.imageId}
                    altText={block.caption || `${project.title} visual spread`}
                    aspectClass={block.aspectClass || 'aspect-[16/9] md:aspect-[21/9]'}
                    fitMode={block.fitMode || 'object-cover'}
                    containerClass="bg-neutral-100 rounded-2xl"
                    showCaption={showCaptions}
                    centeredCaption={true}
                    caption={block.caption}
                    onOpen={setZoomImage}
                  />
                </section>
              );
            }

            /* LAYOUT: Quote & Insights Block */
            if (block.type === 'quote_and_insights') {
              return (
                <section key={idx} className="border-t border-neutral-200 pt-16">
                  <h3 className="sr-only">{block.tag || 'Field Research & Insights'}</h3>
                  <div className="p-8 bg-white rounded-xl border border-neutral-200 mb-10">
                    <Quote className="size-6 text-neutral-400 mb-4" strokeWidth={1.5} aria-hidden="true" />
                    <p className="text-lg md:text-xl text-neutral-800 font-normal leading-relaxed max-w-[56ch] mb-4 text-pretty">
                      &ldquo;{block.quote}&rdquo;
                    </p>
                    <span className="font-mono text-xs text-neutral-500 block">— {block.quoteAuthor}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {block.insights.map((ins, inIdx) => (
                      <div key={inIdx} className="p-6 bg-white rounded-xl border border-neutral-200">
                        <span className="font-mono text-xs text-neutral-500 tabular-nums block mb-2">
                          Insight {inIdx + 1}
                        </span>
                        <h4 className="text-base font-medium text-neutral-900 mb-2 text-balance">{ins.label}</h4>
                        <p className="text-neutral-600 text-xs font-normal leading-relaxed text-pretty">{ins.text}</p>
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            /* LAYOUT: Dual Goals Grid */
            if (block.type === 'dual_goals') {
              return (
                <section key={idx} className="border-t border-neutral-200 pt-16">
                  <div className="max-w-2xl mb-8">
                    <span className="font-mono text-xs text-neutral-500 block mb-2">{block.tag}</span>
                    <h3 className="text-2xl md:text-3xl font-medium text-neutral-900 text-balance">{block.title}</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 md:p-8 bg-white rounded-xl border border-neutral-200">
                      <span className="font-mono text-xs text-neutral-500 block mb-6">Project Goals</span>
                      <div className="space-y-6">
                        {block.projectGoals.map((pg, pIdx) => (
                          <div key={pIdx}>
                            <h4 className="text-base font-medium text-neutral-900 mb-1">{pg.label}</h4>
                            <p className="text-neutral-600 text-sm font-normal leading-relaxed">{pg.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 md:p-8 bg-[#141415] text-[#ededed] rounded-xl border border-neutral-800">
                      <span className="font-mono text-xs text-[#a1a1a6] block mb-6">Personal Goals</span>
                      <div className="space-y-6">
                        {block.personalGoals.map((pg, pIdx) => (
                          <div key={pIdx}>
                            <h4 className="text-base font-medium text-[#ededed] mb-1">{pg.label}</h4>
                            <p className="text-[#a1a1a6] text-sm font-normal leading-relaxed">{pg.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              );
            }

            /* FALLBACK */
            return (
              <section key={idx} className="border-t border-neutral-200 pt-16">
                {block.title && (
                  <div className="max-w-2xl mb-8">
                    {block.tag && (
                      <span className="font-mono text-xs text-neutral-500 block mb-2">{block.tag}</span>
                    )}
                    <h3 className="text-2xl md:text-3xl font-medium text-neutral-900 mb-3 text-balance">{block.title}</h3>
                    {block.desc && (
                      <p className="text-base text-neutral-600 font-normal leading-relaxed max-w-[65ch] text-pretty">{block.desc}</p>
                    )}
                  </div>
                )}
                {block.imageId && (
                  <ZoomableFigure
                    imageId={block.imageId}
                    altText={block.caption || block.title || project.title}
                    aspectClass={block.aspectClass || 'aspect-[16/10]'}
                    fitMode={block.fitMode || 'object-cover'}
                    showCaption={showCaptions}
                    figNumber={idx + 1}
                    caption={block.caption}
                    onOpen={setZoomImage}
                  />
                )}
              </section>
            );
          })}

        {/* Technical Manufacturing Specifications Drawer (Active for upcoming Flagship Projects only) */}
        {showSpecs && project.specs && (
          <div className="p-8 bg-[#141415] text-[#ededed] rounded-2xl border border-neutral-800 font-mono text-xs">
            <h2 className="text-[#a1a1a6] font-medium mb-6 flex items-center gap-2 text-xs">
              <Wrench className="size-4 text-orange-400" strokeWidth={1.5} aria-hidden="true" />
              <span>Production &amp; Mold Architecture</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <span className="text-[#a1a1a6] block mb-1">Material Specification</span>
                <span className="text-[#ededed] font-medium leading-relaxed block">{project.specs.material}</span>
              </div>
              <div>
                <span className="text-[#a1a1a6] block mb-1">Surface &amp; Finish</span>
                <span className="text-[#ededed] font-medium leading-relaxed block">{project.specs.finish}</span>
              </div>
              <div>
                <span className="text-[#a1a1a6] block mb-1">Mold &amp; Tooling</span>
                <span className="text-[#ededed] font-medium leading-relaxed block">{project.specs.tooling}</span>
              </div>
              <div>
                <span className="text-[#a1a1a6] block mb-1">Software &amp; Visuals</span>
                <span className="text-[#ededed] font-medium leading-relaxed block">{project.specs.software}</span>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Case Study Navigation */}
        <nav aria-label="Case study pagination" className="pt-8 border-t border-neutral-200 space-y-6">
          {(prevProject || nextProject) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevProject ? (
                <Link
                  to={`/project/${prevProject.slug}`}
                  className="group p-5 bg-white rounded-xl border border-neutral-200 hover:border-neutral-900 transition-colors flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="font-mono text-xs text-neutral-500 block mb-1">Previous case study</span>
                    <span className="text-base font-medium text-neutral-900 group-hover:underline underline-offset-4">
                      {prevProject.title}
                    </span>
                  </div>
                  <ArrowLeft
                    className="size-4 text-neutral-400 group-hover:text-neutral-900 group-hover:-translate-x-1 transition-all shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
              ) : (
                <div />
              )}

              {nextProject && (
                <Link
                  to={`/project/${nextProject.slug}`}
                  className="group p-5 bg-white rounded-xl border border-neutral-200 hover:border-neutral-900 transition-colors flex items-center justify-between gap-4 sm:text-right"
                >
                  <ArrowRight
                    className="size-4 text-neutral-400 group-hover:text-neutral-900 group-hover:translate-x-1 transition-all shrink-0 order-2 sm:order-1"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div className="order-1 sm:order-2 sm:ml-auto">
                    <span className="font-mono text-xs text-neutral-500 block mb-1">Next case study</span>
                    <span className="text-base font-medium text-neutral-900 group-hover:underline underline-offset-4">
                      {nextProject.title}
                    </span>
                  </div>
                </Link>
              )}
            </div>
          )}

          <div className="flex flex-wrap justify-between items-center gap-4 font-mono text-xs">
            <Link
              to="/"
              className="text-neutral-600 hover:text-neutral-900 underline underline-offset-4 transition-colors duration-150"
            >
              ← Return to overview
            </Link>
            <a
              href="https://www.behance.net/sahityakashyap"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-neutral-900 font-medium hover:underline underline-offset-4"
            >
              <span>Full High-Res Boards on Behance</span>
              <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </nav>
      </section>

      <ImageLightbox
        isOpen={Boolean(zoomImage)}
        imageId={zoomImage?.id}
        altText={zoomImage?.alt}
        caption={zoomImage?.caption}
        onClose={() => setZoomImage(null)}
      />
    </article>
  );
}
