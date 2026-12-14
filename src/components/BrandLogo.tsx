import React from 'react';
import { MEDIA } from '../config/media';

interface BrandLogoProps {
  variant?: 'nav' | 'footer';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'nav', className = '' }) => {
  const isFooter = variant === 'footer';

  return (
    <div className={`inline-flex items-center gap-3.5 group select-none ${className}`}>
      <div
        className={`relative flex items-center justify-center rounded-xl overflow-hidden transition-transform duration-300 group-hover:scale-105 shadow-md ${
          isFooter
            ? 'w-14 h-14 bg-[#180D0C] border border-[#EFEFC9]/20 p-1'
            : 'w-12 h-12 bg-[#2F1B1A] border border-[#640017]/40 p-1'
        }`}
      >
        <img
          src={MEDIA.logo}
          alt="8ARCH Worldwide Brand Expression"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-black tracking-tight text-xl md:text-2xl ${
            isFooter ? 'text-[#EFEFC9]' : 'text-[#2F1B1A]'
          }`}
        >
          8ARCH
        </span>
        <span
          className={`text-[9px] font-extrabold uppercase tracking-[0.16em] mt-1 ${
            isFooter ? 'text-[#5A5E27]' : 'text-[#640017]'
          }`}
        >
          Worldwide Brand Expression
        </span>
      </div>
    </div>
  );
};
