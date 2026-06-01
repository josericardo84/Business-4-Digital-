/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface B4DLogoProps {
  className?: string;
  variant?: 'full' | 'monogram' | 'compact';
}

export default function B4DLogo({ className = 'h-12', variant = 'full' }: B4DLogoProps) {
  if (variant === 'monogram') {
    return (
      <svg
        className={className}
        viewBox="0 0 200 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Stylized Monogram B4D */}
        {/* Letter B (Left, white) */}
        <path
          d="M30 20 H65 C78 20 85 27 82 40 C80 50 72 55 60 55 H30 Z M30 55 H55 C68 55 75 62 72 75 C70 80 65 80 50 80 H30 Z"
          fill="white"
          style={{ mixBlendMode: 'lighten' }}
        />
        {/* Number 4 (Middle, red, overlaps) */}
        <path
          d="M85 80 V55 H55 V40 L90 20 H102 V55 H112 V67 H102 V80 Z"
          fill="#DC2626"
        />
        {/* Letter D (Right, white) */}
        <path
          d="M100 20 H125 C150 20 160 40 155 55 C150 70 140 80 115 80 H100 Z"
          fill="white"
          style={{ mixBlendMode: 'lighten' }}
        />
      </svg>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-2 select-none">
        <svg
          className="w-12 h-6"
          viewBox="0 0 200 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Stylized Logo monogram */}
          {/* B */}
          <path d="M40 25 H65 C72 25 76 29 76 36 C76 43 71 47 64 47 H40 V25 Z M40 47 H58 C66 47 70 51 70 58 C70 65 65 75 50 75 H40 V47 Z" fill="white" />
          {/* 4 */}
          <path d="M85 75 V53 H67 V44 L87 25 H97 V53 H105 V62 H97 V75 Z" fill="#DC2626" />
          {/* D */}
          <path d="M102 25 H123 C138 25 145 37 145 50 C145 63 138 75 120 75 H102 V25 Z" fill="white" />
        </svg>
        <div className="flex flex-col">
          <span className="text-xs font-display font-extrabold text-white uppercase tracking-wider leading-none">
            Business <span className="text-red-650 font-black">4</span> Digital
          </span>
          <span className="text-[7px] font-mono tracking-[0.25em] text-red-500 font-bold uppercase leading-none mt-0.5">
            MARKETING
          </span>
        </div>
      </div>
    );
  }

  // Full brand Logo matching the user's uploaded banner
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      {/* Top Monogram B4D */}
      <svg
        className="w-48 h-18"
        viewBox="0 0 260 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Custom Hand-Drawn Styled SVG Monogram based on image */}
        {/* Letter B */}
        <path
          d="M50 25 H85 C95 25 102 30 100 42 C98 50 92 53 82 53 H50 V25 Z M50 53 H76 C86 53 92 58 90 70 C88 75 82 75 66 75 H50 V53 Z"
          fill="white"
        />
        {/* Number 4 in absolute center/italic overlay */}
        <path
          d="M110 75 V53 H85 V44 L114 25 H125 V53 H135 V62 H125 V75 Z"
          fill="#DC2626"
        />
        {/* Letter D */}
        <path
          d="M132 25 H160 C185 25 195 43 192 53 C189 65 178 75 152 75 H132 V25 Z"
          fill="white"
        />
      </svg>

      {/* "Business 4 Digital" Text */}
      <div className="text-xl sm:text-2xl font-display font-black tracking-wide text-white uppercase mt-0">
        Business <span className="text-red-650">4</span> Digital
      </div>

      {/* "MARKETING" thin lines footer */}
      <div className="w-full flex items-center justify-center gap-3 mt-1.5 px-4 max-w-[210px]">
        <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent to-red-650 opacity-80"></div>
        <span className="text-[9px] font-mono tracking-[0.45em] text-red-500 font-bold uppercase leading-none">
          MARKETING
        </span>
        <div className="h-[1px] flex-grow bg-gradient-to-l from-transparent to-red-650 opacity-80"></div>
      </div>
    </div>
  );
}
