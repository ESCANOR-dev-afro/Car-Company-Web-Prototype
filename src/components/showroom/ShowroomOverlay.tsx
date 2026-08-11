"use client";

import Link from "next/link";
import { ArrowRight, Eye } from "lucide-react";
import { Vehicle, formatPrice } from "@/data/vehicles";

interface ShowroomOverlayProps {
  vehicle: Vehicle;
  onOpenInquiry: (vehicle: Vehicle) => void;
}

export default function ShowroomOverlay({ vehicle, onOpenInquiry }: ShowroomOverlayProps) {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 pt-2 md:pt-4 pb-2 z-20 flex flex-col justify-between space-y-4 md:space-y-6">
      {/* 1. Header Title & Brand Tagline */}
      <div className="text-center space-y-1">
        <p className="text-overline text-[#d4af37] tracking-[0.25em] uppercase font-mono text-[10px] sm:text-[11px]">
          Sarkin Mota Group • Digital Showroom
        </p>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extralight text-text-primary tracking-tight">
          Turntable Presentation
        </h1>
      </div>

      {/* 2. Vehicle Hero Details Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-end bg-[#0b0b10]/80 backdrop-blur-md border border-[#d4af37]/20 p-4 sm:p-6 md:p-8 rounded-sm">
        
        {/* Left Side: Brand, Model, Description & Color */}
        <div className="md:col-span-6 space-y-2 md:space-y-3">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#d4af37] px-2 py-0.5 bg-[#d4af37]/10 border border-[#d4af37]/30 font-mono">
              {vehicle.category}
            </span>
            <span className="text-[11px] sm:text-xs text-text-muted font-mono">
              {vehicle.year} • {vehicle.color}
            </span>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-text-primary tracking-tight">
              <span className="text-text-muted block text-base sm:text-lg font-extralight mb-0.5">{vehicle.brand}</span>
              {vehicle.model}
            </h2>
          </div>

          <p className="text-body-sm text-text-secondary line-clamp-2 leading-relaxed max-w-xl text-xs sm:text-sm">
            {vehicle.shortDescription}
          </p>
        </div>

        {/* Right Side: Key Specs Chips, Price & Actions */}
        <div className="md:col-span-6 flex flex-col justify-between items-start md:items-end space-y-4 w-full">
          {/* Key Specs Pills Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
            <div className="bg-bg-elevated/90 border border-border-subtle p-2 sm:p-2.5 rounded-sm">
              <p className="text-[8px] sm:text-[9px] uppercase text-text-muted tracking-wider font-mono">Engine</p>
              <p className="text-xs font-medium text-text-primary truncate mt-0.5">{vehicle.engine.split(" ")[0]} {vehicle.engine.split(" ")[1]}</p>
            </div>
            <div className="bg-bg-elevated/90 border border-border-subtle p-2 sm:p-2.5 rounded-sm">
              <p className="text-[8px] sm:text-[9px] uppercase text-text-muted tracking-wider font-mono">Output</p>
              <p className="text-xs font-semibold text-[#d4af37] mt-0.5">{vehicle.horsepower} HP</p>
            </div>
            <div className="bg-bg-elevated/90 border border-border-subtle p-2 sm:p-2.5 rounded-sm">
              <p className="text-[8px] sm:text-[9px] uppercase text-text-muted tracking-wider font-mono">Transmission</p>
              <p className="text-xs font-medium text-text-primary truncate mt-0.5">{vehicle.transmission.split(" ")[0]}</p>
            </div>
            <div className="bg-bg-elevated/90 border border-border-subtle p-2 sm:p-2.5 rounded-sm">
              <p className="text-[8px] sm:text-[9px] uppercase text-text-muted tracking-wider font-mono">Drivetrain</p>
              <p className="text-xs font-medium text-text-primary truncate mt-0.5">{vehicle.drivetrain.split(" ")[0]}</p>
            </div>
          </div>

          {/* Price & Touch-Friendly CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between sm:justify-end gap-3 w-full pt-1">
            <div className="text-left sm:text-right pr-4 border-r-0 sm:border-r border-border-subtle">
              <p className="text-[9px] sm:text-[10px] uppercase text-text-muted font-mono tracking-wider">Acquisition</p>
              <p className="text-lg sm:text-xl font-light text-text-primary tracking-tight">
                {formatPrice(vehicle.price)}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <Link
                href={`/vehicles/${vehicle.slug}`}
                className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#d4af37] text-black px-4 sm:px-5 py-3 text-xs tracking-widest font-semibold hover:bg-[#e5c158] transition-all rounded-sm active:scale-95 min-h-[44px]"
              >
                <span>VIEW DETAILS</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>

              <button
                onClick={() => onOpenInquiry(vehicle)}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 border border-border-default hover:border-[#d4af37] text-text-primary hover:text-[#d4af37] px-3 sm:px-4 py-3 text-xs tracking-widest transition-all rounded-sm cursor-pointer min-h-[44px]"
              >
                <Eye className="w-3.5 h-3.5 text-[#d4af37]" />
                <span className="text-[11px] sm:text-xs">PRIVATE VIEWING</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
