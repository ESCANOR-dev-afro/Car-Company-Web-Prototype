"use client";

import { useEffect, useRef, useState } from "react";
import { Vehicle } from "@/data/vehicles";

interface VehicleVideoPlayerProps {
  vehicle: Vehicle;
  preloadVehicles?: Vehicle[];
}

export default function VehicleVideoPlayer({ vehicle, preloadVehicles = [] }: VehicleVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldPreload, setShouldPreload] = useState(false);

  // Determine if network conditions permit background preloading
  useEffect(() => {
    if (typeof window !== "undefined" && "connection" in navigator) {
      const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
      if (conn?.saveData || conn?.effectiveType === "2g" || conn?.effectiveType === "3g") {
        setShouldPreload(false);
        return;
      }
    }
    // Only preload neighbor on non-constrained networks
    setShouldPreload(true);
  }, []);

  // Ensure video plays smoothly on mount and src change
  useEffect(() => {
    setIsLoaded(false);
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
  }, [vehicle.id, vehicle.videoUrl]);

  return (
    <div className="relative w-full max-w-[1100px] mx-auto aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/9] lg:aspect-[2.2/1] flex items-center justify-center overflow-hidden">
      {/* Dynamic floor shadow beneath vehicle video */}
      <div className="pointer-events-none absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[85%] sm:w-[75%] h-[20%] bg-black/95 blur-xl rounded-full z-0 opacity-80" />

      {/* Loading Shimmer Placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#09090d] animate-pulse flex items-center justify-center z-5">
          <div className="w-10 h-10 border-2 border-[#d4af37]/30 border-t-[#d4af37] rounded-full animate-spin" />
        </div>
      )}

      {/* Main Active Vehicle Video Container — Single Instance tied to vehicle.id */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <video
          key={vehicle.id}
          ref={videoRef}
          src={vehicle.videoUrl}
          autoPlay
          muted
          playsInline
          loop
          preload="auto"
          onLoadedData={() => setIsLoaded(true)}
          aria-label={`${vehicle.brand} ${vehicle.model} 360 rotation view`}
          className="w-full h-full object-contain filter brightness-[1.02] contrast-[1.05] transition-opacity duration-500"
          style={{ opacity: isLoaded ? 1 : 0 }}
        />

        {/* Soft edge blend overlays to integrate video smoothly into showroom environment */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-[#060608]/40 opacity-80" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060608]/80 via-transparent to-[#060608]/80 opacity-60" />
      </div>

      {/* Conditional background preloader for adjacent vehicle (only on fast networks) */}
      {shouldPreload && preloadVehicles.length > 0 && (
        <div className="hidden aria-hidden" aria-hidden="true">
          {preloadVehicles.slice(0, 1).map((v) => (
            <video key={`preload-${v.id}`} src={v.videoUrl} preload="metadata" muted playsInline />
          ))}
        </div>
      )}
    </div>
  );
}
