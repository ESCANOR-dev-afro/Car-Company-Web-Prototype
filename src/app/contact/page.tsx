import type { Metadata } from "next";
import PageTransition from "@/components/ui/PageTransition";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Sarkin Mota Group. Inquire about our premium automotive collection.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="min-h-screen flex items-center justify-center section-padding pt-32">
        <div className="container-main text-center">
          <p className="text-overline text-accent-gold mb-5">Contact</p>
          <h1 className="text-headline text-text-primary mb-4">
            Get In Touch
          </h1>
          <p className="text-body text-text-secondary max-w-lg mx-auto mb-6">
            For inquiries about our collection or to schedule a private viewing,
            reach out to our team.
          </p>
          <p className="text-body-sm text-text-secondary mb-10">
            <a
              href="mailto:info@sarkinmota.com"
              className="text-accent-gold hover:text-accent-gold-light transition-colors duration-300"
            >
              info@sarkinmota.com
            </a>
          </p>
          <Button href="/" variant="ghost">
            Return Home
          </Button>
        </div>
      </section>
    </PageTransition>
  );
}
