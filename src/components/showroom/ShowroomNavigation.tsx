"use client";

import { useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Vehicle } from "@/data/vehicles";
import { cn } from "@/lib/cn";

interface ShowroomNavigationProps {
  vehicles: Vehicle[];
  currentIndex: number;
  onSelectVehicle: (index: number, direction: "next" | "prev") => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function ShowroomNavigation({
  vehicles,
  currentIndex,
  onSelectVehicle,
  onNext,
  onPrev,
}: ShowroomNavigationProps) {
  /* ---- Keyboard Shortcuts ---- */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        onNext();
      } else if (e.key === "ArrowLeft") {
        onPrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onNext, onPrev]);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-4 sm:py-6 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 border-t border-[#d4af37]/15 bg-[#060608]/95 backdrop-blur-md z-30">
      {/* Top Row / Counter Display & Small Hint */}
      <div className="flex items-center justify-between w-full md:w-auto">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl md:text-4xl font-extralight text-[#d4af37] font-mono tracking-tight">
            {String(currentIndex + 1).padStart(2, "0")}
          </span>
          <span className="text-base text-text-muted font-light">/</span>
          <span className="text-base text-text-muted font-mono">
            {String(vehicles.length).padStart(2, "0")}
          </span>
        </div>

        <span className="text-[10px] text-text-muted font-mono uppercase tracking-wider md:hidden">
          Swipe or tap 01-10
        </span>
      </div>

      {/* Touch-friendly Numbered Navigation Selector (01 - 10) */}
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto max-w-full py-1.5 scrollbar-none w-full md:w-auto justify-start md:justify-center">
        {vehicles.map((v, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={v.id}
              onClick={() => {
                const dir = idx > currentIndex ? "next" : "prev";
                onSelectVehicle(idx, dir);
              }}
              aria-label={`Select vehicle ${idx + 1}: ${v.brand} ${v.model}`}
              className={cn(
                "relative px-3 sm:px-3.5 py-2.5 text-xs font-mono tracking-wider transition-all duration-300 rounded-sm cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center flex-shrink-0",
                isActive
                  ? "bg-[#d4af37] text-black font-semibold shadow-[0_0_15px_rgba(212,175,55,0.4)] scale-105"
                  : "text-text-muted hover:text-text-primary hover:bg-white/5 border border-transparent"
              )}
            >
              {String(idx + 1).padStart(2, "0")}
            </button>
          );
        })}
      </div>

      {/* PREVIOUS / NEXT Touch-friendly Buttons */}
      <div className="grid grid-cols-2 gap-3 w-full md:w-auto">
        <button
          onClick={onPrev}
          aria-label="Previous vehicle"
          className="flex items-center justify-center gap-2 border border-border-default hover:border-[#d4af37] px-4 py-3 text-xs tracking-widest text-text-primary hover:text-[#d4af37] transition-all cursor-pointer group rounded-sm min-h-[44px]"
        >
          <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>PREVIOUS</span>
        </button>

        <button
          onClick={onNext}
          aria-label="Next vehicle"
          className="flex items-center justify-center gap-2 border border-border-default hover:border-[#d4af37] px-4 py-3 text-xs tracking-widest text-text-primary hover:text-[#d4af37] transition-all cursor-pointer group rounded-sm min-h-[44px]"
        >
          <span>NEXT</span>
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
