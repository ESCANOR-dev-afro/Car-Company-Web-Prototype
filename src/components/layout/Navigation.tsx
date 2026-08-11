"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import gsap from "gsap";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Showroom", href: "/showroom" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [entered, setEntered] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const desktopLinksRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileLinksRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  /* ---- Entrance animation ---- */
  useEffect(() => {
    const tl = gsap.timeline({
      delay: 0.2,
      onComplete: () => setEntered(true),
    });

    // Logo
    if (logoRef.current) {
      tl.fromTo(
        logoRef.current,
        { opacity: 0, y: -15 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        0
      );
    }

    // Desktop links stagger
    if (desktopLinksRef.current) {
      const links = desktopLinksRef.current.querySelectorAll("a");
      tl.fromTo(
        links,
        { opacity: 0, y: -10 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.06,
          duration: 0.6,
          ease: "power3.out",
        },
        0.15
      );
    }

    // Mobile hamburger
    if (hamburgerRef.current) {
      tl.fromTo(
        hamburgerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: "power2.out" },
        0.2
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  /* ---- Scroll detection: transparent → backdrop, hide/show ---- */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setHidden(y > lastScrollY.current && y > 200);
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---- Mobile menu open/close animation ---- */
  const openMobile = useCallback(() => {
    setMobileOpen(true);
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      if (mobileMenuRef.current) {
        gsap.fromTo(
          mobileMenuRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: "power2.out" }
        );
      }
      if (mobileLinksRef.current) {
        const links = mobileLinksRef.current.querySelectorAll("a");
        gsap.fromTo(
          links,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.6,
            delay: 0.15,
            ease: "power3.out",
          }
        );
      }
    });
  }, []);

  const closeMobile = useCallback(() => {
    if (mobileMenuRef.current) {
      gsap.to(mobileMenuRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          setMobileOpen(false);
          document.body.style.overflow = "";
        },
      });
    }
  }, []);

  /* ---- Close mobile menu on route change ---- */
  useEffect(() => {
    if (mobileOpen) {
      closeMobile();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <>
      {/* ======================== Desktop / Mobile Header Bar ======================== */}
      <nav
        ref={navRef}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled
            ? "bg-bg-primary/80 backdrop-blur-md border-b border-border-subtle"
            : "bg-transparent",
          hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0"
        )}
      >
        <div className="container-main flex items-center justify-between h-18 md:h-20">
          {/* Logo */}
          <Link
            ref={logoRef}
            href="/"
            className="relative flex-shrink-0 opacity-0"
            aria-label="Sarkin Mota Group — Home"
          >
            <Image
              src="/assets/logo-transparent.png"
              alt="Sarkin Mota Group"
              width={160}
              height={60}
              className="h-10 md:h-12 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Links */}
          <div ref={desktopLinksRef} className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-caption tracking-[0.12em] transition-colors duration-300 relative group opacity-0",
                  entered && "opacity-100",
                  pathname === link.href
                    ? "text-accent-gold"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px bg-accent-gold transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    pathname === link.href
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            ref={hamburgerRef}
            onClick={mobileOpen ? closeMobile : openMobile}
            className="md:hidden relative w-8 h-8 flex items-center justify-center opacity-0"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <div className="flex flex-col items-end gap-1.5">
              <span
                className={cn(
                  "block h-px bg-text-primary transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  mobileOpen
                    ? "w-6 rotate-45 translate-y-[3.5px]"
                    : "w-6"
                )}
              />
              <span
                className={cn(
                  "block h-px bg-text-primary transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  mobileOpen
                    ? "w-6 -rotate-45 -translate-y-[3.5px]"
                    : "w-4"
                )}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* ======================== Mobile Fullscreen Overlay ======================== */}
      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          className="fixed inset-0 z-40 bg-bg-primary/98 backdrop-blur-xl flex flex-col justify-center items-center md:hidden"
        >
          <div ref={mobileLinksRef} className="flex flex-col items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMobile}
                className={cn(
                  "text-headline font-light tracking-tight transition-colors duration-300",
                  pathname === link.href
                    ? "text-accent-gold"
                    : "text-text-primary hover:text-accent-gold"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu footer accent */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
            <p className="text-overline text-text-muted tracking-widest">
              Sarkin Mota Group
            </p>
          </div>
        </div>
      )}
    </>
  );
}
