"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);
  const overlineRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const dividerLineRef = useRef<HTMLDivElement>(null);

  const [videoLoaded, setVideoLoaded] = useState(false);

  /* ---- Video load handler ---- */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onCanPlay = () => setVideoLoaded(true);

    if (video.readyState >= 3) {
      setVideoLoaded(true);
    } else {
      video.addEventListener("canplay", onCanPlay);
    }

    return () => video.removeEventListener("canplay", onCanPlay);
  }, []);

  /* ---- Entrance animation sequence ---- */
  useEffect(() => {
    // Master timeline — cinematic pacing
    const tl = gsap.timeline({
      delay: 0.5,
      defaults: { ease: "power3.out" },
    });

    // 1. Overlay + vignette fade in
    tl.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.8, ease: "power2.out" },
      0
    );

    tl.fromTo(
      vignetteRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 2, ease: "power2.out" },
      0
    );

    // 2. Decorative divider line wipes in
    tl.fromTo(
      dividerLineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.2, ease: "power4.inOut" },
      0.6
    );

    // 3. Overline (small label)
    tl.fromTo(
      overlineRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.8 },
      0.7
    );

    // 4. Headline lines stagger
    const headingLines = [line1Ref.current, line2Ref.current, line3Ref.current];
    tl.fromTo(
      headingLines,
      { opacity: 0, y: 60, skewY: 2 },
      {
        opacity: 1,
        y: 0,
        skewY: 0,
        stagger: 0.12,
        duration: 1.1,
        ease: "power3.out",
      },
      0.9
    );

    // 5. Supporting text
    tl.fromTo(
      subtextRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.9 },
      1.5
    );

    // 6. CTA
    tl.fromTo(
      ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8 },
      1.7
    );

    // 7. Scroll indicator
    tl.fromTo(
      scrollIndicatorRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6 },
      2.2
    );

    // Scroll indicator subtle animation (after entrance completes)
    const scrollAnim = gsap.to(scrollIndicatorRef.current, {
      y: 6,
      duration: 1.8,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
      delay: 3,
    });

    return () => {
      tl.kill();
      scrollAnim.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-dvh min-h-[600px] max-h-[1200px] overflow-hidden bg-bg-primary"
    >
      {/* ==================== Video Background ==================== */}
      {/* Poster / loading state */}
      <div
        className="absolute inset-0 bg-bg-primary transition-opacity duration-1000"
        style={{ opacity: videoLoaded ? 0 : 1 }}
        aria-hidden="true"
      />

      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
        style={{ opacity: videoLoaded ? 1 : 0 }}
      >
        <source src="/assets/vid.mp4" type="video/mp4" />
      </video>

      {/* ==================== Cinematic Overlays ==================== */}
      {/* Gradient overlay — dark enough for text, light enough to see the car */}
      <div
        ref={overlayRef}
        className="absolute inset-0 opacity-0 pointer-events-none"
        style={{
          background: [
            "linear-gradient(180deg, rgba(10,10,10,0.50) 0%, rgba(10,10,10,0.10) 35%, rgba(10,10,10,0.15) 55%, rgba(10,10,10,0.55) 80%, rgba(10,10,10,0.88) 100%)",
          ].join(", "),
        }}
      />

      {/* Vignette — cinematic edge darkening */}
      <div
        ref={vignetteRef}
        className="absolute inset-0 opacity-0 pointer-events-none hero-vignette"
      />

      {/* ==================== Content ==================== */}
      <div className="relative z-10 h-full flex flex-col justify-end container-main pb-16 sm:pb-20 md:pb-24 lg:pb-28">
        {/* Content block */}
        <div className="max-w-4xl">
          {/* Decorative line */}
          <div
            ref={dividerLineRef}
            className="w-16 h-px bg-accent-gold mb-6 origin-left"
            style={{ transform: "scaleX(0)" }}
          />

          {/* Overline */}
          <p
            ref={overlineRef}
            className="text-overline text-accent-gold mb-4 md:mb-5 opacity-0"
          >
            Sarkin Mota Group
          </p>

          {/* Headline — each line separate for staggered animation */}
          <h1 className="mb-5 md:mb-6">
            <span
              ref={line1Ref}
              className="block text-hero-heading text-text-primary opacity-0"
            >
              Automotive
            </span>
            <span
              ref={line2Ref}
              className="block text-hero-heading text-text-primary opacity-0"
            >
              Excellence.
            </span>
            <span
              ref={line3Ref}
              className="block text-hero-heading text-text-primary/70 opacity-0"
            >
              Redefined.
            </span>
          </h1>

          {/* Subtext */}
          <p
            ref={subtextRef}
            className="text-body md:text-lg text-text-secondary max-w-md mb-8 md:mb-10 opacity-0 leading-relaxed"
          >
            Discover a curated collection of exceptional vehicles.
          </p>

          {/* CTA */}
          <div ref={ctaRef} className="opacity-0">
            <Link
              href="/showroom"
              className="group inline-flex items-center gap-3 border border-accent-gold/80 text-accent-gold px-8 py-4 text-caption tracking-[0.14em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-accent-gold hover:text-bg-primary hover:border-accent-gold active:scale-[0.97]"
            >
              <span>Explore Showroom</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* ==================== Scroll Indicator ==================== */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5 opacity-0"
      >
        <span className="text-[9px] font-medium tracking-[0.25em] uppercase text-text-muted/70">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-text-muted/50 to-transparent" />
      </div>

      {/* ==================== Bottom edge gradient (seamless blend into page) ==================== */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, var(--color-bg-primary) 0%, transparent 100%)",
        }}
      />
    </section>
  );
}
