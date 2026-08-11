import Link from "next/link";
import Image from "next/image";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Showroom", href: "/showroom" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle">
      <div className="container-main py-16 md:py-20">
        {/* Top row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 md:gap-16">
          {/* Brand block */}
          <div className="max-w-sm">
            <Image
              src="/assets/logo-transparent.png"
              alt="Sarkin Mota Group"
              width={140}
              height={50}
              className="h-10 w-auto object-contain mb-5"
            />
            <p className="text-body-sm text-text-secondary leading-relaxed">
              Premium automobiles, curated for those who demand the
              extraordinary. Experience automotive excellence with Sarkin Mota
              Group.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="flex gap-10 md:gap-14">
            <div>
              <p className="text-overline text-text-muted mb-4">Navigation</p>
              <ul className="space-y-3">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-body-sm text-text-secondary hover:text-text-primary transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-overline text-text-muted mb-4">Contact</p>
              <ul className="space-y-3">
                <li className="text-body-sm text-text-secondary">
                  Abuja, Nigeria
                </li>
                <li>
                  <a
                    href="mailto:info@sarkinmota.com"
                    className="text-body-sm text-text-secondary hover:text-text-primary transition-colors duration-300"
                  >
                    info@sarkinmota.com
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Divider */}
        <div className="gold-line my-10 opacity-30" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-overline text-text-muted">
            &copy; {currentYear} Sarkin Mota Group. All rights reserved.
          </p>
          <p className="text-overline text-text-muted">
            Premium Automotive Experience
          </p>
        </div>
      </div>
    </footer>
  );
}
