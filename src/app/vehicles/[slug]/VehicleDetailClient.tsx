"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { Vehicle, formatPrice } from "@/data/vehicles";
import { useState } from "react";
import InquiryModal from "@/components/ui/InquiryModal";
import SectionHeading from "@/components/ui/SectionHeading";
import Divider from "@/components/ui/Divider";

interface VehicleDetailClientProps {
  vehicle: Vehicle;
  prevVehicle: Vehicle;
  nextVehicle: Vehicle;
  currentIndex: number;
  totalVehicles: number;
}

export default function VehicleDetailClient({
  vehicle,
  prevVehicle,
  nextVehicle,
  currentIndex,
  totalVehicles,
}: VehicleDetailClientProps) {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const heroVideoContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const specsRef = useRef<HTMLDivElement>(null);

  /* ---- Play Video on Mount & Route Change ---- */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  }, [vehicle.videoUrl]);

  /* ---- Page Mount Entrance Animation ---- */
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (heroVideoContainerRef.current) {
      tl.fromTo(
        heroVideoContainerRef.current,
        { opacity: 0, y: 30, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 1 }
      );
    }

    if (detailsRef.current) {
      tl.fromTo(
        detailsRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.8 },
        "-=0.7"
      );
    }
  }, [vehicle.slug]);

  return (
    <article className="bg-[#060608] text-text-primary min-h-screen pt-24 pb-24 select-none">
      {/* Editorial Navigation Header */}
      <div className="container-main mb-8 flex items-center justify-between">
        <Link
          href="/showroom"
          className="inline-flex items-center gap-2 text-overline text-text-secondary hover:text-[#d4af37] transition-colors duration-300 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Showroom</span>
        </Link>

        <div className="text-overline text-[#d4af37] font-mono tracking-widest">
          {String(currentIndex).padStart(2, "0")} / {String(totalVehicles).padStart(2, "0")} • {vehicle.category}
        </div>
      </div>

      {/* =================================================================== */}
      {/* EDITORIAL HERO STAGE WITH REAL 10-SECOND ROTATING VIDEO             */}
      {/* =================================================================== */}
      <section className="container-main mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Main Visual: 360° Rotating Vehicle Video (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div
              ref={heroVideoContainerRef}
              className="relative aspect-[16/10] w-full bg-[#0a0a0e] border border-[#d4af37]/20 rounded-sm overflow-hidden shadow-2xl flex items-center justify-center group"
            >
              <video
                ref={videoRef}
                src={vehicle.videoUrl}
                autoPlay
                muted
                playsInline
                loop
                preload="auto"
                aria-label={`${vehicle.brand} ${vehicle.model} 360 view`}
                className="w-full h-full object-contain filter brightness-[1.02] contrast-[1.05]"
              />

              {/* Edge vignetting & gradient blend */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-[#060608]/40 opacity-80" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060608]/70 via-transparent to-[#060608]/70 opacity-60" />

              {/* Top Category Badge */}
              <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md border border-[#d4af37]/30 px-3 py-1 text-overline text-[#d4af37] font-mono">
                {vehicle.color}
              </div>
            </div>
          </div>

          {/* Editorial Specs & Primary Action (Right 5 Cols) */}
          <div ref={detailsRef} className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-overline text-[#d4af37] mb-2 tracking-widest uppercase font-mono">
                {vehicle.brand} • {vehicle.year}
              </p>
              <h1 className="text-4xl md:text-5xl font-light tracking-tight text-text-primary mb-3">
                {vehicle.model}
              </h1>
              <p className="text-body text-text-secondary leading-relaxed">
                {vehicle.shortDescription}
              </p>
            </div>

            {/* Price Banner */}
            <div className="bg-[#0b0b10] border border-[#d4af37]/20 p-6 rounded-sm">
              <p className="text-overline text-text-muted mb-1 font-mono">Acquisition Price</p>
              <p className="text-3xl md:text-4xl font-light text-text-primary tracking-tight">
                {formatPrice(vehicle.price)}
              </p>
              <p className="text-xs text-text-muted mt-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Bespoke client concierge advisory included</span>
              </p>
            </div>

            {/* Spec Matrix Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="border border-border-subtle p-3.5 bg-bg-surface rounded-sm">
                <p className="text-[10px] uppercase text-text-muted tracking-wider font-mono">Engine</p>
                <p className="text-sm font-medium text-text-primary mt-0.5 truncate">
                  {vehicle.engine}
                </p>
              </div>
              <div className="border border-border-subtle p-3.5 bg-bg-surface rounded-sm">
                <p className="text-[10px] uppercase text-text-muted tracking-wider font-mono">Horsepower</p>
                <p className="text-sm font-semibold text-[#d4af37] mt-0.5">
                  {vehicle.horsepower} HP
                </p>
              </div>
              <div className="border border-border-subtle p-3.5 bg-bg-surface rounded-sm">
                <p className="text-[10px] uppercase text-text-muted tracking-wider font-mono">Drivetrain</p>
                <p className="text-sm font-medium text-text-primary mt-0.5 truncate">
                  {vehicle.drivetrain}
                </p>
              </div>
              <div className="border border-border-subtle p-3.5 bg-bg-surface rounded-sm">
                <p className="text-[10px] uppercase text-text-muted tracking-wider font-mono">Fuel System</p>
                <p className="text-sm font-medium text-text-primary mt-0.5 truncate">
                  {vehicle.fuelType}
                </p>
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="pt-2">
              <button
                onClick={() => setIsInquiryOpen(true)}
                className="w-full group inline-flex items-center justify-center gap-3 border border-[#d4af37] bg-[#d4af37] text-black py-4 px-8 text-caption tracking-[0.16em] font-semibold hover:bg-[#e5c158] transition-all cursor-pointer shadow-xl active:scale-[0.98] rounded-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>ENQUIRE ABOUT THIS VEHICLE</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      <Divider className="container-main mb-16" />

      {/* =================================================================== */}
      {/* STORYTELLING & DETAILED SPECIFICATION MATRIX                        */}
      {/* =================================================================== */}
      <section className="container-main mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Detailed Narrative (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              overline="Engineering & Heritage"
              heading="Designed Without Compromise"
            />
            <div className="prose prose-invert max-w-none">
              <p className="text-body md:text-lg text-text-secondary leading-relaxed whitespace-pre-line font-light">
                {vehicle.longDescription}
              </p>
            </div>
          </div>

          {/* Full Specifications Table (Right 5 Cols) */}
          <div ref={specsRef} className="lg:col-span-5">
            <h3 className="text-overline text-[#d4af37] mb-4 tracking-widest uppercase font-mono">
              Full Technical Specifications
            </h3>

            <div className="bg-[#0b0b10] border border-border-subtle divide-y divide-border-subtle rounded-sm">
              {vehicle.specs.map((spec, idx) => (
                <div key={idx} className="p-4 flex items-center justify-between text-body-sm">
                  <span className="text-text-muted">{spec.label}</span>
                  <span className="text-text-primary font-medium">{spec.value}</span>
                </div>
              ))}
              <div className="p-4 flex items-center justify-between text-body-sm">
                <span className="text-text-muted">Transmission</span>
                <span className="text-text-primary font-medium">{vehicle.transmission}</span>
              </div>
              <div className="p-4 flex items-center justify-between text-body-sm">
                <span className="text-text-muted">Mileage / Odometer</span>
                <span className="text-text-primary font-medium">{vehicle.mileage}</span>
              </div>
              <div className="p-4 flex items-center justify-between text-body-sm">
                <span className="text-text-muted">Exterior Finish</span>
                <span className="text-[#d4af37] font-medium">{vehicle.color}</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Divider className="container-main mb-16" />

      {/* =================================================================== */}
      {/* NEXT / PREVIOUS VEHICLE EDITORIAL PAGINATION                        */}
      {/* =================================================================== */}
      <section className="container-main">
        <div className="bg-[#0b0b10] border border-border-subtle p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 rounded-sm">
          
          {/* Previous Vehicle Link */}
          <Link
            href={`/vehicles/${prevVehicle.slug}`}
            className="group flex items-center gap-4 text-left hover:text-[#d4af37] transition-colors w-full md:w-auto"
          >
            <div className="p-3 border border-border-subtle group-hover:border-[#d4af37] transition-colors rounded-sm">
              <ChevronLeft className="w-5 h-5 text-[#d4af37] group-hover:-translate-x-1 transition-transform" />
            </div>
            <div>
              <p className="text-overline text-text-muted font-mono">Previous Vehicle</p>
              <p className="text-lg font-light text-text-primary group-hover:text-[#d4af37] transition-colors">
                {prevVehicle.brand} {prevVehicle.model}
              </p>
            </div>
          </Link>

          {/* Collection Status */}
          <div className="text-center hidden lg:block">
            <p className="text-overline text-[#d4af37] tracking-widest uppercase font-mono">Sarkin Mota Collection</p>
            <p className="text-caption text-text-muted mt-1 font-mono">
              {String(currentIndex).padStart(2, "0")} / {String(totalVehicles).padStart(2, "0")}
            </p>
          </div>

          {/* Next Vehicle Link */}
          <Link
            href={`/vehicles/${nextVehicle.slug}`}
            className="group flex items-center justify-end gap-4 text-right hover:text-[#d4af37] transition-colors w-full md:w-auto"
          >
            <div>
              <p className="text-overline text-text-muted font-mono">Next Vehicle</p>
              <p className="text-lg font-light text-text-primary group-hover:text-[#d4af37] transition-colors">
                {nextVehicle.brand} {nextVehicle.model}
              </p>
            </div>
            <div className="p-3 border border-border-subtle group-hover:border-[#d4af37] transition-colors rounded-sm">
              <ChevronRight className="w-5 h-5 text-[#d4af37] group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

        </div>
      </section>

      {/* Private Inquiry Modal */}
      <InquiryModal
        vehicle={vehicle}
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
      />
    </article>
  );
}
