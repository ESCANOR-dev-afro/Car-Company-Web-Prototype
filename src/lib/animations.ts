"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ------------------------------------------------------------------ */
/*  Fade-in reveal (opacity + vertical shift)                         */
/* ------------------------------------------------------------------ */
export function fadeIn(
  element: gsap.TweenTarget,
  options: {
    y?: number;
    duration?: number;
    delay?: number;
    ease?: string;
    scrollTrigger?: ScrollTrigger.Vars;
  } = {}
) {
  const {
    y = 40,
    duration = 1,
    delay = 0,
    ease = "power3.out",
    scrollTrigger,
  } = options;

  return gsap.fromTo(
    element,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      ease,
      scrollTrigger: scrollTrigger
        ? {
            start: "top 85%",
            toggleActions: "play none none none",
            ...scrollTrigger,
          }
        : undefined,
    }
  );
}

/* ------------------------------------------------------------------ */
/*  Staggered children reveal                                         */
/* ------------------------------------------------------------------ */
export function staggerIn(
  elements: gsap.TweenTarget,
  options: {
    y?: number;
    stagger?: number;
    duration?: number;
    delay?: number;
    ease?: string;
    scrollTrigger?: ScrollTrigger.Vars;
  } = {}
) {
  const {
    y = 30,
    stagger = 0.1,
    duration = 0.8,
    delay = 0,
    ease = "power3.out",
    scrollTrigger,
  } = options;

  return gsap.fromTo(
    elements,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      stagger,
      duration,
      delay,
      ease,
      scrollTrigger: scrollTrigger
        ? {
            start: "top 85%",
            toggleActions: "play none none none",
            ...scrollTrigger,
          }
        : undefined,
    }
  );
}

/* ------------------------------------------------------------------ */
/*  Parallax on scroll                                                */
/* ------------------------------------------------------------------ */
export function parallax(
  element: gsap.TweenTarget,
  options: {
    y?: number;
    trigger?: string | Element;
    start?: string;
    end?: string;
  } = {}
) {
  const {
    y = -80,
    trigger,
    start = "top bottom",
    end = "bottom top",
  } = options;

  return gsap.to(element, {
    y,
    ease: "none",
    scrollTrigger: {
      trigger: (trigger as gsap.DOMTarget) || (element as gsap.DOMTarget),
      start,
      end,
      scrub: true,
    },
  });
}

/* ------------------------------------------------------------------ */
/*  Line reveal (clip-path wipe)                                      */
/* ------------------------------------------------------------------ */
export function lineReveal(
  element: gsap.TweenTarget,
  options: {
    duration?: number;
    delay?: number;
    ease?: string;
    scrollTrigger?: ScrollTrigger.Vars;
  } = {}
) {
  const {
    duration = 1.2,
    delay = 0,
    ease = "power4.inOut",
    scrollTrigger,
  } = options;

  return gsap.fromTo(
    element,
    { clipPath: "inset(0 100% 0 0)" },
    {
      clipPath: "inset(0 0% 0 0)",
      duration,
      delay,
      ease,
      scrollTrigger: scrollTrigger
        ? {
            start: "top 85%",
            toggleActions: "play none none none",
            ...scrollTrigger,
          }
        : undefined,
    }
  );
}

/* ------------------------------------------------------------------ */
/*  Cleanup helper                                                    */
/* ------------------------------------------------------------------ */
export function killScrollTriggers(scope?: string | Element) {
  ScrollTrigger.getAll().forEach((trigger) => {
    if (!scope || trigger.vars.trigger === scope) {
      trigger.kill();
    }
  });
}
