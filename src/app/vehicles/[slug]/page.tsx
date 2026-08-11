import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { vehicles, getVehicleBySlug } from "@/data/vehicles";
import PageTransition from "@/components/ui/PageTransition";
import VehicleDetailClient from "./VehicleDetailClient";

interface VehiclePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return vehicles.map((v) => ({
    slug: v.slug,
  }));
}

export async function generateMetadata({ params }: VehiclePageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);

  if (!vehicle) {
    return {
      title: "Vehicle Not Found",
    };
  }

  return {
    title: `${vehicle.brand} ${vehicle.model} (${vehicle.year})`,
    description: vehicle.shortDescription,
    openGraph: {
      title: `${vehicle.brand} ${vehicle.model} | Sarkin Mota Group`,
      description: vehicle.shortDescription,
    },
  };
}

export default async function VehicleDetailPage({ params }: VehiclePageProps) {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);

  if (!vehicle) {
    notFound();
  }

  // Find previous and next vehicles in order
  const currentIndex = vehicles.findIndex((v) => v.slug === vehicle.slug);
  const prevVehicle = vehicles[(currentIndex - 1 + vehicles.length) % vehicles.length];
  const nextVehicle = vehicles[(currentIndex + 1) % vehicles.length];

  return (
    <PageTransition>
      <VehicleDetailClient
        vehicle={vehicle}
        prevVehicle={prevVehicle}
        nextVehicle={nextVehicle}
        currentIndex={currentIndex + 1}
        totalVehicles={vehicles.length}
      />
    </PageTransition>
  );
}
