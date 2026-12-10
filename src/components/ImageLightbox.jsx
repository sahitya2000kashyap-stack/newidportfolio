import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectImage from './ProjectImage';

export default function ImageLightbox({
  isOpen,
  imageId,
  altText,
  caption,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev && onPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext && onNext) onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, hasPrev, hasNext, onClose, onPrev, onNext]);

  if (!isOpen || !imageId) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption || altText || 'Enlarged technical view'}
      className="fixed inset-0 z-40 bg-neutral-950/90 backdrop-blur-sm flex flex-col justify-between p-4 md:p-8"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 text-neutral-200 max-w-6xl w-full mx-auto">
        <span className="font-mono text-xs text-neutral-300 truncate">
          {caption || altText}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Close enlarged view"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-mono text-white cursor-pointer transition-colors duration-150 shrink-0"
        >
          <X className="size-4" strokeWidth={1.5} aria-hidden="true" />
          <span>Close</span>
        </button>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {hasPrev && onPrev && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous image"
            className="hidden sm:inline-flex items-center justify-center size-10 rounded-lg bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-700 text-white mr-4 cursor-pointer transition-colors duration-150 shrink-0"
          >
            <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        )}

        <div className="w-full h-full flex items-center justify-center rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800">
          <ProjectImage
            id={imageId}
            altText={altText || caption}
            fitMode="object-contain"
            priority={true}
            className="w-full h-full max-h-[80dvh]"
          />
        </div>

        {hasNext && onNext && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Next image"
            className="hidden sm:inline-flex items-center justify-center size-10 rounded-lg bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-700 text-white ml-4 cursor-pointer transition-colors duration-150 shrink-0"
          >
            <ChevronRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex items-center justify-center gap-4 sm:hidden" onClick={(e) => e.stopPropagation()}>
        {hasPrev && onPrev && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous image"
            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-700 text-xs font-mono text-white cursor-pointer"
          >
            <ChevronLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Prev</span>
          </button>
        )}
        {hasNext && onNext && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Next image"
            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-700 text-xs font-mono text-white cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
