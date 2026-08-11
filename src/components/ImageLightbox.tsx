'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageLightboxProps {
  images: string[];
  alt: string;
  className?: string;
  thumbClassName?: string;
}

export function ImageLightbox({ images, alt, className, thumbClassName }: ImageLightboxProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % images.length);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, images.length]);

  if (images.length === 0) return null;

  return (
    <>
      <div className={className}>
        <button
          onClick={() => setOpen(true)}
          className="block w-full text-left group"
          aria-label="Open image gallery"
        >
          <div className="relative aspect-[4/3] rounded-md overflow-hidden bg-brand-100">
            <Image
              src={images[0]}
              alt={alt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {images.length > 1 && (
              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/70 text-white text-xs font-semibold backdrop-blur-sm">
                +{images.length - 1} more
              </div>
            )}
          </div>
        </button>
        {images.length > 1 && (
          <div className={`grid grid-cols-4 gap-2 mt-2 ${thumbClassName || ''}`}>
            {images.slice(0, 4).map((img, i) => (
              <button
                key={i}
                onClick={() => {
                  setActive(i);
                  setOpen(true);
                }}
                className="relative aspect-square rounded-md overflow-hidden bg-brand-100 hover:ring-2 hover:ring-accent-500 transition"
              >
                <Image src={img} alt={`${alt} ${i + 1}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setOpen(false)}
        >
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition z-10"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute top-4 left-4 text-white/70 text-sm">
            {active + 1} / {images.length}
          </div>
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((i) => (i - 1 + images.length) % images.length);
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition z-10"
                aria-label="Previous"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((i) => (i + 1) % images.length);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition z-10"
                aria-label="Next"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
          <div
            className="relative w-full max-w-6xl aspect-[4/3]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[active]}
              alt={`${alt} ${active + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}
