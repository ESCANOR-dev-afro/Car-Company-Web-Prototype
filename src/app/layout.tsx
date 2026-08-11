import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sarkin Mota Group — Premium Automotive Experience",
    template: "%s | Sarkin Mota Group",
  },
  description:
    "Discover the finest luxury automobiles curated by Sarkin Mota Group. A premium automotive showroom experience for those who demand the extraordinary.",
  keywords: [
    "luxury cars",
    "premium automobiles",
    "Sarkin Mota Group",
    "automotive",
    "showroom",
    "Nigeria",
  ],
  openGraph: {
    title: "Sarkin Mota Group — Premium Automotive Experience",
    description:
      "Discover the finest luxury automobiles curated by Sarkin Mota Group.",
    type: "website",
    locale: "en_NG",
    siteName: "Sarkin Mota Group",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-bg-primary text-text-primary">
        <SmoothScroll>
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
