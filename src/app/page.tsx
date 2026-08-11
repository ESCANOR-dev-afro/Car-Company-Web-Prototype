import HeroSection from "@/components/hero/HeroSection";
import Divider from "@/components/ui/Divider";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Brand / Experience Philosophy Section */}
      <section className="section-padding relative bg-bg-primary">
        <div className="container-main">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <p className="text-overline text-accent-gold tracking-[0.2em] font-mono uppercase">
              Our Philosophy
            </p>
            <h2 className="text-3xl md:text-5xl font-light text-text-primary tracking-tight leading-tight">
              Where Passion Meets Precision
            </h2>
            <p className="text-body md:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed font-light">
              Sarkin Mota Group is more than a destination for luxury automobiles.
              We are a curated experience where every vehicle represents engineering mastery,
              and every client is welcomed into an atmosphere of uncompromising refinement.
            </p>
            <div className="pt-4">
              <Button href="/about" variant="ghost">
                Discover Our Story
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Divider className="container-main" />

      {/* 3. Cinematic Showroom Experience CTA */}
      <section className="section-padding relative bg-bg-elevated/40">
        <div className="container-main text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-accent-gold/10 border border-accent-gold/30 text-accent-gold text-overline font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Turntable Presentation</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-light text-text-primary tracking-tight">
            Enter The Digital Showroom
          </h2>

          <p className="text-body md:text-lg text-text-secondary leading-relaxed font-light max-w-xl mx-auto">
            Step onto our continuous digital showroom floor to inspect the complete collection of 10 ultra-luxury, executive, and exotic automobiles on a rotating turntable display.
          </p>

          <div className="pt-4">
            <Link
              href="/showroom"
              className="inline-flex items-center gap-3 bg-accent-gold text-bg-primary px-9 py-4 text-caption tracking-[0.16em] font-semibold hover:bg-accent-gold-light transition-all rounded-sm shadow-2xl active:scale-95 group"
            >
              <span>EXPLORE FULL SHOWROOM (10)</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
