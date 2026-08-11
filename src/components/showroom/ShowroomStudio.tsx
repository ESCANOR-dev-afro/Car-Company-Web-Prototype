"use client";

import React from "react";

interface ShowroomStudioProps {
  children: React.ReactNode;
}

export default function ShowroomStudio({ children }: ShowroomStudioProps) {
  return (
    <div className="relative min-h-[85vh] w-full bg-[#060608] overflow-hidden flex flex-col items-center justify-between select-none">
      {/* 1. Subtle warm champagne overhead spotlight glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-radial from-[#d4af37]/12 via-[#d4af37]/3 to-transparent rounded-full blur-3xl opacity-80" />

      {/* 2. Secondary soft studio light cone */}
      <div className="pointer-events-none absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[800px] bg-gradient-to-b from-[#ffffff]/5 via-[#d4af37]/4 to-transparent blur-2xl opacity-60" />

      {/* 3. Controlled vignette overlay on sides */}
      <div className="pointer-events-none absolute inset-0 bg-radial from-transparent via-[#060608]/50 to-[#060608] z-10" />

      {/* 4. Showroom Floor Stage Grid / Disc */}
      <div className="pointer-events-none absolute bottom-[15%] left-1/2 -translate-x-1/2 w-[85%] max-w-[1100px] aspect-[4/1] rounded-[50%] bg-gradient-to-b from-[#16161c] to-[#0a0a0e] border border-[#d4af37]/20 shadow-[0_20px_80px_rgba(0,0,0,0.9)] opacity-40">
        {/* Stage edge ring glow */}
        <div className="absolute inset-0 rounded-[50%] border border-[#d4af37]/15 blur-[2px]" />
      </div>

      {/* Main Studio Content */}
      <div className="relative z-20 w-full h-full flex flex-col justify-between flex-1">
        {children}
      </div>
    </div>
  );
}
