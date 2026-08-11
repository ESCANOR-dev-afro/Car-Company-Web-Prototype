"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { fadeIn, staggerIn } from "@/lib/animations";

interface SectionHeadingProps {
  overline?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  overline,
  heading,
  subheading,
  align = "left",
  className,
}: SectionHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll("[data-animate]");

    staggerIn(elements, {
      y: 25,
      stagger: 0.12,
      duration: 0.9,
      scrollTrigger: {
        trigger: containerRef.current,
      },
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      {overline && (
        <p
          data-animate
          className="text-overline text-accent-gold mb-4"
        >
          {overline}
        </p>
      )}
      <h2 data-animate className="text-headline text-text-primary">
        {heading}
      </h2>
      {subheading && (
        <p
          data-animate
          className="text-subheadline text-text-secondary mt-3 max-w-2xl"
          style={align === "center" ? { margin: "0.75rem auto 0" } : undefined}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}
