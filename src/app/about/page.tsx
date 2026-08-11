import type { Metadata } from "next";
import PageTransition from "@/components/ui/PageTransition";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Sarkin Mota Group — our story, values, and commitment to automotive excellence.",
};

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="min-h-screen flex items-center justify-center section-padding pt-32">
        <div className="container-main text-center">
          <p className="text-overline text-accent-gold mb-5">About Us</p>
          <h1 className="text-headline text-text-primary mb-4">
            Our Story
          </h1>
          <p className="text-body text-text-secondary max-w-lg mx-auto mb-10">
            The Sarkin Mota Group story is one of passion, precision, and an
            unwavering pursuit of automotive excellence. Full narrative coming
            soon.
          </p>
          <Button href="/" variant="ghost">
            Return Home
          </Button>
        </div>
      </section>
    </PageTransition>
  );
}
