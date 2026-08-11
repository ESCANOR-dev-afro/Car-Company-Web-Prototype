import type { Metadata } from "next";
import PageTransition from "@/components/ui/PageTransition";
import CinematicShowroom from "@/components/showroom/CinematicShowroom";

export const metadata: Metadata = {
  title: "Showroom",
  description:
    "Explore the Sarkin Mota Group curated collection of 10 luxury, executive, and exotic high-performance automobiles.",
};

export default function ShowroomPage() {
  return (
    <PageTransition>
      <CinematicShowroom />
    </PageTransition>
  );
}
