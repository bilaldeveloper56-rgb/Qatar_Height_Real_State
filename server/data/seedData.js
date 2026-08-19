/**
 * ZamunG Kor Real Estate & Builders — Demo Dataset
 * 
 * NOTICE:
 * This dataset contains concept demonstration data for ZamunG Kor.
 * All units, floor plans, status values, and amenities are demo records (isDemo: true) for portfolio demonstration.
 */

const seedApartments = [
  {
    _id: "apt-101",
    id: "apt-101",
    title: "Demo Property — 2 Bedroom Apartment (Ground Floor)",
    type: "2 Bedroom",
    bedrooms: 2,
    bathrooms: 2,
    area: "To be confirmed",
    floor: 0,
    status: "Available",
    priceNote: "Price: Contact for current information",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop"
    ],
    features: ["Open-concept living space"],
    description: "A compact, thoughtfully arranged 2 bedroom apartment.",
    isDemo: true,
    purpose: "Buy",
    propertyType: "Apartment",
    location: { area: "Model Town", city: "Peshawar" },
    slug: "demo-2-bed-apt-ground",
    featured: true,
    createdAt: new Date("2026-01-10T10:00:00Z"),
    updatedAt: new Date("2026-01-10T10:00:00Z")
  },
  {
    _id: "apt-102",
    id: "apt-102",
    title: "Demo Property — 3 Bedroom House (Model Town)",
    type: "3 Bedroom",
    bedrooms: 3,
    bathrooms: 3,
    area: "To be confirmed",
    floor: 0,
    status: "Reserved",
    priceNote: "Price: Contact for current information",
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200&auto=format&fit=crop"
    ],
    features: ["Dedicated master bedroom"],
    description: "An elegant 3-bedroom house layout.",
    isDemo: true,
    purpose: "Rent",
    propertyType: "House",
    location: { area: "Model Town", city: "Peshawar" },
    slug: "demo-3-bed-house-model-town",
    featured: false,
    createdAt: new Date("2026-01-12T11:30:00Z"),
    updatedAt: new Date("2026-01-12T11:30:00Z")
  },
  {
    _id: "apt-201",
    id: "apt-201",
    title: "Demo Property — 5 Marla Plot (DHA)",
    type: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    area: "5 Marla",
    floor: 0,
    status: "Sold",
    priceNote: "Price: Contact for current information",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
    ],
    features: ["Corner plot"],
    description: "A highly sought-after 5 Marla plot.",
    isDemo: true,
    purpose: "Buy",
    propertyType: "Plot",
    location: { area: "DHA", city: "Peshawar" },
    slug: "demo-5-marla-plot-dha",
    featured: true,
    createdAt: new Date("2026-01-15T09:15:00Z"),
    updatedAt: new Date("2026-01-15T09:15:00Z")
  },
  {
    _id: "apt-203",
    id: "apt-203",
    title: "Demo Property — Commercial Shop (Main Boulevard)",
    type: "Shop",
    bedrooms: 0,
    bathrooms: 1,
    area: "To be confirmed",
    floor: 1,
    status: "Rented",
    priceNote: "Price: Contact for current information",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop"
    ],
    features: ["High footfall area"],
    description: "Commercial shop on main boulevard.",
    isDemo: true,
    purpose: "Rent",
    propertyType: "Shop",
    location: { area: "Main Boulevard", city: "Peshawar" },
    slug: "demo-commercial-shop-main",
    featured: false,
    createdAt: new Date("2026-01-18T14:20:00Z"),
    updatedAt: new Date("2026-01-20T16:00:00Z")
  },
  {
    _id: "apt-301",
    id: "apt-301",
    title: "Demo Property — Executive Office (Business Bay)",
    type: "Office",
    bedrooms: 0,
    bathrooms: 2,
    area: "To be confirmed",
    floor: 3,
    status: "Available",
    priceNote: "Price: Contact for current information",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop"
    ],
    features: ["Fully furnished"],
    description: "A prestigious office space.",
    isDemo: true,
    purpose: "Rent",
    propertyType: "Office",
    location: { area: "Business Bay", city: "Peshawar" },
    slug: "demo-executive-office",
    featured: true,
    createdAt: new Date("2026-01-22T08:45:00Z"),
    updatedAt: new Date("2026-01-22T08:45:00Z")
  },
  {
    _id: "apt-401",
    id: "apt-401",
    title: "Demo Property — 10 Marla House (Hayatabad)",
    type: "3 Bedroom",
    bedrooms: 4,
    bathrooms: 4,
    area: "10 Marla",
    floor: 0,
    status: "Draft",
    priceNote: "Price: Contact for current information",
    images: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=1200&auto=format&fit=crop"
    ],
    features: ["Lush green lawn"],
    description: "A luxury 10 Marla house.",
    isDemo: true,
    purpose: "Buy",
    propertyType: "House",
    location: { area: "Hayatabad", city: "Peshawar" },
    slug: "demo-10-marla-house",
    featured: false,
    createdAt: new Date("2026-01-25T13:00:00Z"),
    updatedAt: new Date("2026-02-01T10:00:00Z")
  }
];

const seedAgents = [
  {
    _id: "agent-1",
    id: "agent-1",
    name: "Demo Agent A",
    title: "Property Consultant (Demo)",
    phone: null,
    email: null,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    specialization: "Residential Properties",
    isDemo: true,
    active: true,
    createdAt: new Date()
  },
  {
    _id: "agent-2",
    id: "agent-2",
    name: "Demo Agent B",
    title: "Property Consultant (Demo)",
    phone: null,
    email: null,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    specialization: "Commercial Properties",
    isDemo: true,
    active: true,
    createdAt: new Date()
  },
  {
    _id: "agent-3",
    id: "agent-3",
    name: "Demo Agent C",
    title: "Property Consultant (Demo)",
    phone: null,
    email: null,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    specialization: "Investment Consulting",
    isDemo: true,
    active: true,
    createdAt: new Date()
  }
];

const seedProjects = [
  {
    _id: "proj-1",
    id: "proj-1",
    name: "Demo Project — Green View Residencia",
    type: "Residential",
    location: { area: "Model Town", city: "Peshawar" },
    status: "Upcoming",
    description: "Demo description for an upcoming residential project.",
    images: ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop"],
    units: "To be confirmed",
    completionDate: "To be confirmed",
    isDemo: true,
    createdAt: new Date()
  },
  {
    _id: "proj-2",
    id: "proj-2",
    name: "Demo Project — Horizon Commercial Center",
    type: "Commercial",
    location: { area: "Main Boulevard", city: "Peshawar" },
    status: "Under Construction",
    description: "Demo description for a commercial building.",
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"],
    units: "To be confirmed",
    completionDate: "To be confirmed",
    isDemo: true,
    createdAt: new Date()
  },
  {
    _id: "proj-3",
    id: "proj-3",
    name: "Demo Project — ZamunG Villas",
    type: "Residential",
    location: { area: "Hayatabad", city: "Peshawar" },
    status: "Completed",
    description: "Demo description for completed villas.",
    images: ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop"],
    units: "To be confirmed",
    completionDate: "To be confirmed",
    isDemo: true,
    createdAt: new Date()
  }
];

const seedServices = [
  { id: "srv-1", title: "Property Sales", description: "Demo service description...", icon: "Building2" },
  { id: "srv-2", title: "Rentals", description: "Demo service description...", icon: "Building2" },
  { id: "srv-3", title: "Property Management", description: "Demo service description...", icon: "Building2" },
  { id: "srv-4", title: "Investment Consulting", description: "Demo service description...", icon: "Building2" },
  { id: "srv-5", title: "Legal Assistance", description: "Demo service description...", icon: "Building2" },
  { id: "srv-6", title: "Valuation", description: "Demo service description...", icon: "Building2" }
];

const seedAmenities = [
  {
    _id: "amenity-1",
    id: "amenity-1",
    name: "Dedicated Covered Parking",
    description: "Secure, designated vehicular parking with clean entry and exit management for residents and visiting guests.",
    icon: "Car",
    image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?q=80&w=800&auto=format&fit=crop",
    verificationStatus: "Demo / Subject to Verification",
    isDemo: true
  },
  {
    _id: "amenity-2",
    id: "amenity-2",
    name: "High-Speed Elevators",
    description: "Reliable, modern passenger elevators with standby emergency power backup ensuring swift vertical transit.",
    icon: "ArrowUpCircle",
    image: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=800&auto=format&fit=crop",
    verificationStatus: "Demo / Subject to Verification",
    isDemo: true
  },
  {
    _id: "amenity-3",
    id: "amenity-3",
    name: "24/7 Security & CCTV",
    description: "Round-the-clock trained security personnel, controlled access lobby, and strategic surveillance coverage.",
    icon: "ShieldCheck",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=800&auto=format&fit=crop",
    verificationStatus: "Demo / Subject to Verification",
    isDemo: true
  },
  {
    _id: "amenity-4",
    id: "amenity-4",
    name: "Fitness Area / Gym",
    description: "A dedicated resident wellness space conceptualized for daily cardiovascular and strength training routines.",
    icon: "Dumbbell",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
    verificationStatus: "Demo / Subject to Verification",
    isDemo: true
  },
  {
    _id: "amenity-5",
    id: "amenity-5",
    name: "Dedicated Prayer Area",
    description: "A peaceful, clean, and segregated prayer space provided for the convenience of all residents and guests.",
    icon: "HeartHandshake",
    image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=800&auto=format&fit=crop",
    verificationStatus: "Demo / Subject to Verification",
    isDemo: true
  },
  {
    _id: "amenity-6",
    id: "amenity-6",
    name: "Community Rooftop Space",
    description: "A landscaped shared terrace space designed for resident leisure and calm evening gatherings.",
    icon: "Users",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop",
    verificationStatus: "Demo / Subject to Verification",
    isDemo: true
  }
];

const seedGallery = [
  {
    _id: "gal-1",
    id: "gal-1",
    title: "Modern Architectural Facade Concept",
    category: "Exterior",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop",
    altText: "Concept modern exterior facade of ZamunG Kor",
    isDemo: true
  },
  {
    _id: "gal-2",
    id: "gal-2",
    title: "Grand Entrance Lobby Concept",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    altText: "Modern residential reception lobby concept",
    isDemo: true
  },
  {
    _id: "gal-3",
    id: "gal-3",
    title: "Executive Master Bedroom Suite",
    category: "Apartments",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
    altText: "High-end contemporary apartment master bedroom",
    isDemo: true
  },
  {
    _id: "gal-4",
    id: "gal-4",
    title: "Open Plan Living & Dining Lounge",
    category: "Apartments",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop",
    altText: "Spacious sunlit living and dining room concept",
    isDemo: true
  },
  {
    _id: "gal-5",
    id: "gal-5",
    title: "Designer Bathroom Fixtures",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200&auto=format&fit=crop",
    altText: "Luxury porcelain tile bathroom layout",
    isDemo: true
  },
  {
    _id: "gal-6",
    id: "gal-6",
    title: "Resident Wellness & Fitness Zone",
    category: "Amenities",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
    altText: "Dedicated fitness and cardio area concept",
    isDemo: true
  },
  {
    _id: "gal-7",
    id: "gal-7",
    title: "Neighborhood Setting",
    category: "Location",
    image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=1200&auto=format&fit=crop",
    altText: "Urban perspective of surroundings",
    isDemo: true
  },
  {
    _id: "gal-8",
    id: "gal-8",
    title: "Evening Illumination Architecture Concept",
    category: "Exterior",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
    altText: "Architectural exterior elevation at dusk",
    isDemo: true
  }
];

const seedEnquiries = [
  {
    _id: "enq-101",
    id: "enq-101",
    name: "Demo Lead — Tariq Khan",
    phone: "+92 300 0000001 (Demo)",
    email: "tariq.demo@example.com",
    apartmentType: "2 Bedroom",
    apartmentId: "apt-201",
    message: "Interested in receiving the official brochure and floor plans for a 2-bedroom unit when available.",
    status: "New",
    isDemo: true,
    preferredContact: "Email",
    createdAt: new Date("2026-02-14T09:30:00Z"),
    updatedAt: new Date("2026-02-14T09:30:00Z")
  },
  {
    _id: "enq-102",
    id: "enq-102",
    name: "Demo Lead — Dr. Ayesha Siddiqui",
    phone: "+92 321 0000002 (Demo)",
    email: "ayesha.demo@example.com",
    apartmentType: "3 Bedroom",
    apartmentId: "apt-301",
    message: "Looking for family accommodation. Please notify when booking opens.",
    status: "Contacted",
    isDemo: true,
    preferredContact: "Email",
    createdAt: new Date("2026-02-15T14:15:00Z"),
    updatedAt: new Date("2026-02-16T10:00:00Z")
  },
  {
    _id: "enq-103",
    id: "enq-103",
    name: "Demo Lead — Usman Afridi",
    phone: "+92 333 0000003 (Demo)",
    email: "usman.demo@example.com",
    apartmentType: "1 Bedroom",
    apartmentId: "apt-102",
    message: "Requesting schedule for potential site visit and details regarding covered parking provisions.",
    status: "Follow-up",
    isDemo: true,
    preferredContact: "Email",
    createdAt: new Date("2026-02-17T11:45:00Z"),
    updatedAt: new Date("2026-02-17T16:30:00Z")
  }
];

module.exports = {
  seedApartments,
  seedAgents,
  seedProjects,
  seedServices,
  seedAmenities,
  seedGallery,
  seedEnquiries
};
