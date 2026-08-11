export interface VehicleSpec {
  label: string;
  value: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  category: string;
  price: number;
  engine: string;
  horsepower: number;
  transmission: string;
  drivetrain: string;
  fuelType: string;
  mileage: string;
  color: string;
  videoUrl: string;
  shortDescription: string;
  longDescription: string;
  primaryImage?: string;
  galleryImages?: string[];
  featured: boolean;
  specs: VehicleSpec[];
}

export const vehicles: Vehicle[] = [
  {
    id: "porsche-911-gt3-rs",
    slug: "porsche-911-gt3-rs",
    brand: "Porsche",
    model: "911 GT3 RS",
    year: 2025,
    category: "Luxury Sports Car",
    price: 345000000,
    engine: "4.0L Naturally Aspirated Flat-6",
    horsepower: 518,
    transmission: "7-Speed PDK Dual-Clutch",
    drivetrain: "Rear-Wheel Drive (RWD)",
    fuelType: "Premium Gasoline",
    mileage: "0 km (New)",
    color: "Ice White",
    videoUrl: "/assets/videos/Porsche 911 GT3 RS. Ice White.mp4",
    shortDescription: "Pure motorsport DNA engineered for relentless track performance and road dominance.",
    longDescription: "The Porsche 911 GT3 RS is an uncompromising track weapon built for maximum aerodynamic downforce and visceral driver engagement. Featuring active drag reduction systems (DRS), lightweight carbon fiber reinforced plastic (CFRP) construction, double-wishbone front suspension, and a high-revving 9,000 RPM naturally aspirated engine, it sets the ultimate benchmark for road-legal sports cars.",
    featured: true,
    specs: [
      { label: "Horsepower", value: "518 HP @ 8,500 RPM" },
      { label: "0–100 km/h", value: "3.2 seconds" },
      { label: "Top Speed", value: "296 km/h" },
      { label: "Engine", value: "4.0L Flat-6" },
      { label: "Finish", value: "Ice White" },
      { label: "Downforce", value: "860 kg @ 285 km/h" }
    ]
  },
  {
    id: "mercedes-amg-gt-63",
    slug: "mercedes-amg-gt-63",
    brand: "Mercedes-AMG",
    model: "GT 63 S E Performance",
    year: 2025,
    category: "High-Performance Coupe",
    price: 390000000,
    engine: "4.0L V8 Biturbo + Electric Motor",
    horsepower: 805,
    transmission: "9-Speed AMG SPEEDSHIFT MCT",
    drivetrain: "AMG Performance 4MATIC+ AWD",
    fuelType: "Hybrid (Gas/Electric)",
    mileage: "0 km (New)",
    color: "Obsidian Black Metallic",
    videoUrl: "/assets/videos/Mercedes-AMG GT 63 S E Performance. Obsidian Black Metallic.mp4",
    shortDescription: "Handcrafted V8 muscle combined with Formula 1 derived hybrid technology.",
    longDescription: "The Mercedes-AMG GT 63 S E Performance delivers breathtaking acceleration with 805 combined horsepower and 1,047 lb-ft of torque. Featuring active roll stabilization, rear-axle steering, and bespoke AMG ceramic high-performance composite braking system, this four-door supercar coupe effortlessly bridges supreme long-distance comfort with brutal track capability.",
    featured: true,
    specs: [
      { label: "Horsepower", value: "805 HP Combined" },
      { label: "0–100 km/h", value: "2.8 seconds" },
      { label: "Top Speed", value: "320 km/h" },
      { label: "Engine", value: "4.0L V8 Biturbo Hybrid" },
      { label: "Finish", value: "Obsidian Black Metallic" },
      { label: "Drive", value: "Fully Variable AWD" }
    ]
  },
  {
    id: "mercedes-maybach-s680",
    slug: "mercedes-maybach-s680",
    brand: "Mercedes-Maybach",
    model: "S 680 4MATIC",
    year: 2025,
    category: "Ultra-Luxury Sedan",
    price: 480000000,
    engine: "6.0L Twin-Turbo V12",
    horsepower: 621,
    transmission: "9G-TRONIC 9-Speed Automatic",
    drivetrain: "All-Wheel Drive (4MATIC)",
    fuelType: "Premium Gasoline",
    mileage: "0 km (New)",
    color: "Deep Emerald Green Metallic",
    videoUrl: "/assets/videos/Mercedes-Maybach S 680 . Deep Emerald Green Metallic.mp4",
    shortDescription: "The zenith of chauffeur-driven luxury powered by a legendary V12 powerplant.",
    longDescription: "The Mercedes-Maybach S 680 represents the absolute pinnacle of automotive opulence. Featuring executive rear seating with calf massage, active road noise compensation, hand-fitted Nappa leather, silver champagne flutes, and signature two-tone metallic paintwork, it offers an unsurpassed sanctuary of tranquility on any road.",
    featured: true,
    specs: [
      { label: "Horsepower", value: "621 HP @ 5,250 RPM" },
      { label: "0–100 km/h", value: "4.5 seconds" },
      { label: "Top Speed", value: "250 km/h (Limited)" },
      { label: "Engine", value: "6.0L Biturbo V12" },
      { label: "Finish", value: "Deep Emerald Green" },
      { label: "Audio", value: "Burmester High-End 4D" }
    ]
  },
  {
    id: "bmw-760i-xdrive",
    slug: "bmw-760i-xdrive",
    brand: "BMW",
    model: "760i xDrive Excellence",
    year: 2025,
    category: "Executive Sedan",
    price: 260000000,
    engine: "4.4L Twin-Turbo V8 with 48V Mild Hybrid",
    horsepower: 536,
    transmission: "8-Speed Sport Automatic",
    drivetrain: "xDrive Intelligent AWD",
    fuelType: "Mild Hybrid Gasoline",
    mileage: "0 km (New)",
    color: "Sapphire Black Metallic",
    videoUrl: "/assets/videos/BMW 760i xDrive . Sapphire Black Metallic.mp4",
    shortDescription: "A futuristic executive flagship featuring 8K theater screens and effortless V8 punch.",
    longDescription: "The BMW 760i xDrive merges progressive luxury design with revolutionary technology. Highlighted by the rear 31-inch 8K BMW Theater Screen, Iconic Glow crystal headlights, active roll comfort control, and Executive Lounge rear seating, it provides an unparalleled ambient journey for modern visionary leaders.",
    featured: false,
    specs: [
      { label: "Horsepower", value: "536 HP @ 5,500 RPM" },
      { label: "0–100 km/h", value: "4.2 seconds" },
      { label: "Top Speed", value: "250 km/h" },
      { label: "Engine", value: "4.4L V8 Twin-Turbo" },
      { label: "Finish", value: "Sapphire Black Metallic" },
      { label: "Drive", value: "xDrive All-Wheel Drive" }
    ]
  },
  {
    id: "range-rover-sv",
    slug: "range-rover-sv",
    brand: "Land Rover",
    model: "Range Rover SV Bespoke",
    year: 2025,
    category: "Luxury SUV",
    price: 360000000,
    engine: "4.4L Twin-Turbocharged V8",
    horsepower: 606,
    transmission: "8-Speed Automatic",
    drivetrain: "All-Wheel Drive (AWD)",
    fuelType: "Premium Gasoline",
    mileage: "0 km (New)",
    color: "British Racing Green",
    videoUrl: "/assets/videos/Range Rover SV Bespoke.British Racing Green.mp4",
    shortDescription: "Peerless luxury and command, tailored with ceramic controls and sustainable finishes.",
    longDescription: "The Range Rover SV Bespoke edition represents the ultimate expression of Land Rover craftsmanship. Featuring 24-way heated and cooled massage seats with executive class comfort, an integrated refrigerator, white ceramic controls, and all-wheel steering, it navigates city avenues and rugged landscapes with serene poise.",
    featured: true,
    specs: [
      { label: "Horsepower", value: "606 HP @ 6,000 RPM" },
      { label: "0–100 km/h", value: "4.3 seconds" },
      { label: "Top Speed", value: "261 km/h" },
      { label: "Engine", value: "4.4L V8 Twin-Turbo" },
      { label: "Finish", value: "British Racing Green" },
      { label: "Wading Depth", value: "900 mm" }
    ]
  },
  {
    id: "lamborghini-urus-performante",
    slug: "lamborghini-urus-performante",
    brand: "Lamborghini",
    model: "Urus Performante",
    year: 2025,
    category: "Performance SUV",
    price: 450000000,
    engine: "4.0L Twin-Turbo V8",
    horsepower: 657,
    transmission: "8-Speed Automatic",
    drivetrain: "Permanent All-Wheel Drive",
    fuelType: "Premium Gasoline",
    mileage: "0 km (New)",
    color: "Verde Mantis Green",
    videoUrl: "/assets/videos/Lamborghini Urus Performante . Verde Mantis Red.mp4",
    shortDescription: "Super sports car soul meets the commanding stance and power of a high-performance SUV.",
    longDescription: "Lightweight carbon-fiber elements, lowered steel spring suspension, and a signature Akrapovič titanium exhaust turn the Urus Performante into a visceral driving machine. It rockets from 0 to 100 km/h in just 3.3 seconds while carrying occupants in race-inspired luxury with Alcantara and carbon trim.",
    featured: true,
    specs: [
      { label: "Horsepower", value: "657 HP @ 6,000 RPM" },
      { label: "0–100 km/h", value: "3.3 seconds" },
      { label: "Top Speed", value: "306 km/h" },
      { label: "Engine", value: "4.0L V8 Twin-Turbo" },
      { label: "Finish", value: "Verde Mantis Green" },
      { label: "Torque", value: "850 Nm" }
    ]
  },
  {
    id: "bentley-continental-gt-speed",
    slug: "bentley-continental-gt-speed",
    brand: "Bentley",
    model: "Continental GT Speed",
    year: 2025,
    category: "Grand Tourer",
    price: 520000000,
    engine: "4.0L Ultra-Performance Hybrid V8",
    horsepower: 771,
    transmission: "8-Speed Dual-Clutch",
    drivetrain: "Active All-Wheel Drive",
    fuelType: "Plug-in Hybrid",
    mileage: "0 km (New)",
    color: "Midnight Blue Metallic",
    videoUrl: "/assets/videos/Bentley Continental GT Speed.Midnight Blue Metallic.mp4",
    shortDescription: "The definitive luxury grand tourer re-engineered with 771 HP plug-in hybrid power.",
    longDescription: "Handcrafted in Crewe, England, the Bentley Continental GT Speed pairs an incredible 771 horsepower hybrid V8 powertrain with hand-stitched leather quilting and a three-sided rotating dashboard display. It delivers effortless cross-continental cruising with supreme dynamic agility and all-wheel steering.",
    featured: true,
    specs: [
      { label: "Horsepower", value: "771 HP Combined" },
      { label: "0–100 km/h", value: "3.2 seconds" },
      { label: "Top Speed", value: "335 km/h" },
      { label: "Engine", value: "4.0L V8 Ultra-Hybrid" },
      { label: "Finish", value: "Midnight Blue Metallic" },
      { label: "Craftsmanship", value: "Handcrafted Crewe Interior" }
    ]
  },
  {
    id: "rolls-royce-spectre",
    slug: "rolls-royce-spectre",
    brand: "Rolls-Royce",
    model: "Spectre",
    year: 2025,
    category: "Ultra-Luxury EV",
    price: 780000000,
    engine: "Dual Permanent Magnet Synchronous Motors",
    horsepower: 577,
    transmission: "Single-Speed Automatic",
    drivetrain: "All-Wheel Drive (AWD)",
    fuelType: "100% Electric",
    mileage: "0 km (New)",
    color: "Silver Mist Metallic",
    videoUrl: "/assets/videos/Rolls-Royce Spectre. Silver Mist Metallic.mp4",
    shortDescription: "The world's first ultra-luxury electric super coupe. Whisper quiet, instantly powerful.",
    longDescription: "The Rolls-Royce Spectre marks the dawn of a bold new electric era. Featuring illuminated Pantheon grille vanes, Starlight doors with 4,796 soft LEDs, and a Planar suspension system that decouples anti-roll bars on straight roads, it offers the world-renowned 'magic carpet ride' in complete electric silence.",
    featured: true,
    specs: [
      { label: "Horsepower", value: "577 HP" },
      { label: "0–100 km/h", value: "4.5 seconds" },
      { label: "Electric Range", value: "530 km (WLTP)" },
      { label: "Finish", value: "Silver Mist Metallic" },
      { label: "Starlight LED", value: "4,796 Illuminated Points" },
      { label: "Torque", value: "900 Nm Instant" }
    ]
  },
  {
    id: "ferrari-296-gtb",
    slug: "ferrari-296-gtb",
    brand: "Ferrari",
    model: "296 GTB Assetto Fiorano",
    year: 2025,
    category: "Exotic / Supercar",
    price: 580000000,
    engine: "3.0L 120° V6 Twin-Turbo + Electric Motor",
    horsepower: 819,
    transmission: "8-Speed F1 Dual-Clutch",
    drivetrain: "Rear-Wheel Drive (RWD)",
    fuelType: "Plug-in Hybrid",
    mileage: "0 km (New)",
    color: "Rosso Corsa Red",
    videoUrl: "/assets/videos/Ferrari 296 GTB Rosso Corsa Red.mp4",
    shortDescription: "A revolutionary 819 HP hybrid mid-rear engine architecture defining pure driver emotion.",
    longDescription: "The Ferrari 296 GTB redefines pure driving pleasure. Combining a high-revving 120° V6 turbo engine with an electric motor derived from Formula 1 experience, it spins up to 8,500 RPM while providing instant electric response. The optional Assetto Fiorano package adds GT-racing shock absorbers and carbon aerodynamic enhancements.",
    featured: true,
    specs: [
      { label: "Horsepower", value: "819 HP Combined" },
      { label: "0–100 km/h", value: "2.9 seconds" },
      { label: "Top Speed", value: "330 km/h" },
      { label: "Engine", value: "3.0L 120° V6 Hybrid" },
      { label: "Finish", value: "Rosso Corsa Red" },
      { label: "Package", value: "Assetto Fiorano Aerodynamics" }
    ]
  },
  {
    id: "tesla-cybertruck",
    slug: "tesla-cybertruck",
    brand: "Tesla",
    model: "Cybertruck Cyberbeast",
    year: 2025,
    category: "Ultra-Luxury EV Truck",
    price: 290000000,
    engine: "Tri-Motor All-Wheel Drive",
    horsepower: 845,
    transmission: "Direct Drive Single-Speed",
    drivetrain: "Cyberbeast Tri-Motor AWD",
    fuelType: "100% Electric",
    mileage: "0 km (New)",
    color: "Brushed Stainless Steel",
    videoUrl: "/assets/videos/Tesla Cybertruck Brushed Stainless Steel.mp4",
    shortDescription: "Bulletproof exoskeleton design meets extreme electric quad performance.",
    longDescription: "The Tesla Cybertruck Cyberbeast redefines automotive geometry and utility. Constructed with an ultra-hard 30X cold-rolled stainless-steel structural skin, armor glass, steer-by-wire agility, adaptive air suspension, and 845 dual/tri-motor horsepower, it delivers sports-car acceleration with military-grade ruggedness.",
    featured: true,
    specs: [
      { label: "Horsepower", value: "845 HP (Beast Mode)" },
      { label: "0–100 km/h", value: "2.7 seconds" },
      { label: "Towing Capacity", value: "4,990 kg" },
      { label: "Electric Range", value: "515 km" },
      { label: "Finish", value: "Brushed Stainless Steel" },
      { label: "Exoskeleton", value: "Ultra-Hard 30X Stainless Steel" }
    ]
  }
];

export function getAllVehicles(): Vehicle[] {
  return vehicles;
}

export function getFeaturedVehicles(): Vehicle[] {
  return vehicles.filter((v) => v.featured);
}

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return vehicles.find((v) => v.slug === slug || v.id === slug);
}

export function getVehicleById(id: string): Vehicle | undefined {
  return vehicles.find((v) => v.id === id || v.slug === id);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);
}
