import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface LightboxProps {
  images: string[];
  initialIndex: number | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ images, initialIndex, onClose }) => {
  const [current, setCurrent] = useState<number>(initialIndex ?? 0);

  useEffect(() => {
    if (initialIndex !== null) {
      setCurrent(initialIndex);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [initialIndex]);

  useEffect(() => {
    if (initialIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setCurrent((c) => (c - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight') setCurrent((c) => (c + 1) % images.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [initialIndex, images.length, onClose]);

  if (initialIndex === null || images.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#2F1B1A]/95 backdrop-blur-md flex flex-col"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-5 z-10 w-11 h-11 rounded-full border border-[#EFEFC9]/25 bg-[#2F1B1A]/70 text-[#EFEFC9] flex items-center justify-center hover:bg-[#640017] hover:border-[#640017] transition cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <button
        onClick={() => setCurrent((c) => (c - 1 + images.length) % images.length)}
        aria-label="Previous"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full border border-[#EFEFC9]/25 bg-[#2F1B1A]/70 text-[#EFEFC9] flex items-center justify-center hover:bg-[#5A5E27] hover:border-[#5A5E27] transition cursor-pointer"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={() => setCurrent((c) => (c + 1) % images.length)}
        aria-label="Next"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full border border-[#EFEFC9]/25 bg-[#2F1B1A]/70 text-[#EFEFC9] flex items-center justify-center hover:bg-[#5A5E27] hover:border-[#5A5E27] transition cursor-pointer"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div
        className="flex-1 flex items-center justify-center px-6 md:px-20 pt-14 pb-4 min-h-0"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <img
          src={images[current]}
          alt={`Preview ${current + 1}`}
          className="max-w-full max-h-full object-contain rounded-lg shadow-2xl border border-[#EFEFC9]/10"
        />
      </div>

      <div className="flex-shrink-0 flex gap-2 px-5 pb-5 pt-3 overflow-x-auto justify-start md:justify-center">
        {images.map((src, idx) => (
          <img
            key={`${src}-${idx}`}
            src={src}
            alt={`Thumbnail ${idx + 1}`}
            onClick={() => setCurrent(idx)}
            className={`w-16 h-12 object-cover rounded cursor-pointer flex-shrink-0 border-2 transition ${
              idx === current
                ? 'opacity-100 border-[#5A5E27] scale-105'
                : 'opacity-45 border-transparent hover:opacity-80'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
