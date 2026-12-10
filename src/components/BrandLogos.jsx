import React from 'react';
import { BRANDS } from '../data/brandsData';

export default function BrandLogos({ 
  headline = "Brands & Industry Collaborations",
  tagline = "Selected product design and manufacturing engagements across consumer appliances, vehicle interiors, and tooling."
}) {
  return (
    <section className="max-w-[1400px] mx-auto px-6 md:px-12 pt-16 pb-24">
      <div className="border-t border-neutral-200 pt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-medium text-neutral-900 text-balance">
              {headline}
            </h2>
          </div>
          <p className="text-base text-neutral-600 max-w-lg font-normal leading-relaxed text-pretty">
            {tagline}
          </p>
        </div>

        {/* 8-Brand Industrial Logo Grid (static non-interactive exhibition grid) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {BRANDS.map((brand) => (
            <div
              key={brand.id}
              className="flex flex-col items-center justify-center bg-white border border-neutral-200 rounded-xl p-6 md:p-8 h-32"
            >
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                loading="lazy"
                decoding="async"
                width="160"
                height="50"
                className={`${brand.sizeClass} w-auto object-contain filter grayscale contrast-125 opacity-80`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
