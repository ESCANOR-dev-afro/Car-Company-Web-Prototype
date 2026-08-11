"use client";

import { useState, useRef, useCallback } from "react";
import gsap from "gsap";
import { Vehicle, vehicles } from "@/data/vehicles";
import ShowroomStudio from "@/components/showroom/ShowroomStudio";
import VehicleVideoPlayer from "@/components/showroom/VehicleVideoPlayer";
import ShowroomOverlay from "@/components/showroom/ShowroomOverlay";
import ShowroomNavigation from "@/components/showroom/ShowroomNavigation";
import InquiryModal from "@/components/ui/InquiryModal";

export default function CinematicShowroom() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedVehicleForInquiry, setSelectedVehicleForInquiry] = useState<Vehicle | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);
  const touchStartX = useRef<number | null>(null);

  const currentVehicle = vehicles[currentIndex];

  // Preload neighboring vehicles (next and previous)
  const prevIndex = (currentIndex - 1 + vehicles.length) % vehicles.length;
  const nextIndex = (currentIndex + 1) % vehicles.length;
  const preloadVehicles = [vehicles[prevIndex], vehicles[nextIndex]];

  /* ---- GSAP Cinematic Stage Transition ---- */
  const animateToVehicle = useCallback((targetIndex: number, direction: "next" | "prev") => {
    if (isAnimatingRef.current || targetIndex === currentIndex) return;
    isAnimatingRef.current = true;

    const stageEl = stageRef.current;
    const xOffset = direction === "next" ? 40 : -40;

    if (stageEl) {
      const tl = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false;
        },
      });

      // Fade out current vehicle presentation
      tl.to(stageEl, {
        opacity: 0,
        scale: 0.96,
        x: -xOffset * 0.5,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => {
          setCurrentIndex(targetIndex);
        },
      });

      // Fade & scale in next vehicle video & metadata
      tl.fromTo(
        stageEl,
        { opacity: 0, scale: 1.04, x: xOffset },
        { opacity: 1, scale: 1, x: 0, duration: 0.65, ease: "power3.out" },
        "+=0.05"
      );
    } else {
      setCurrentIndex(targetIndex);
      isAnimatingRef.current = false;
    }
  }, [currentIndex]);

  const handleNext = useCallback(() => {
    const nextIdx = (currentIndex + 1) % vehicles.length;
    animateToVehicle(nextIdx, "next");
  }, [currentIndex, animateToVehicle]);

  const handlePrev = useCallback(() => {
    const prevIdx = (currentIndex - 1 + vehicles.length) % vehicles.length;
    animateToVehicle(prevIdx, "prev");
  }, [currentIndex, animateToVehicle]);

  /* ---- Touch Swipe Handling for Mobile ---- */
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    touchStartX.current = null;

    if (Math.abs(diffX) > 40) {
      if (diffX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-[#060608] text-text-primary pt-20 md:pt-24 pb-12 flex flex-col justify-between overflow-x-hidden">
      {/* Studio Stage Wrapper */}
      <ShowroomStudio>
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="w-full flex-1 flex flex-col items-center justify-between"
        >
          {/* Animated Stage Container */}
          <div ref={stageRef} className="w-full flex flex-col items-center justify-center flex-1 py-4">
            {/* Real 10-Second 360 Rotating Vehicle Video Player */}
            <VehicleVideoPlayer vehicle={currentVehicle} preloadVehicles={preloadVehicles} />

            {/* Vehicle Overlay Specs & Actions */}
            <ShowroomOverlay
              vehicle={currentVehicle}
              onOpenInquiry={(v) => setSelectedVehicleForInquiry(v)}
            />
          </div>

          {/* Numbered Navigation & Controls (01 - 10) */}
          <ShowroomNavigation
            vehicles={vehicles}
            currentIndex={currentIndex}
            onSelectVehicle={animateToVehicle}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        </div>
      </ShowroomStudio>

      {/* Inquiry Modal */}
      <InquiryModal
        vehicle={selectedVehicleForInquiry}
        isOpen={!!selectedVehicleForInquiry}
        onClose={() => setSelectedVehicleForInquiry(null)}
      />
    </div>
  );
}
