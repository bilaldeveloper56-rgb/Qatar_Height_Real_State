/**
 * Qatar Heights - Curated Realistic Demo Dataset
 * 
 * NOTICE:
 * This dataset contains concept demonstration data for the "Qatar Heights" apartment project in Danish Abad, Peshawar.
 * All units, floor plans, status values, and amenities are demo records (isDemo: true) for portfolio demonstration.
 */

const seedApartments = [
  {
    _id: "apt-101",
    id: "apt-101",
    title: "Demo Unit A-101 (Studio Executive Suite)",
    type: "Studio",
    bedrooms: 0,
    bathrooms: 1,
    area: "To be confirmed (Approx. 450 - 550 sq.ft)",
    floor: 1,
    status: "Available",
    priceNote: "Price: Contact for current information",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"
    ],
    features: [
      "Open-concept living space",
      "Modern kitchenette nook",
      "Contemporary bathroom fixtures",
      "Large double-glazed soundproof window",
      "High-speed elevator access",
      "Intercom facility"
    ],
    description: "A compact, thoughtfully arranged studio apartment concept situated on the 1st floor. Designed for contemporary urban living with smart space utilization, ambient natural lighting, and premium fixtures.",
    isDemo: true,
    createdAt: new Date("2026-01-10T10:00:00Z"),
    updatedAt: new Date("2026-01-10T10:00:00Z")
  },
  {
    _id: "apt-102",
    id: "apt-102",
    title: "Demo Unit A-102 (1 Bedroom Urban Residence)",
    type: "1 Bedroom",
    bedrooms: 1,
    bathrooms: 1,
    area: "To be confirmed (Approx. 750 - 850 sq.ft)",
    floor: 1,
    status: "Available",
    priceNote: "Price: Contact for current information",
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502005229762-ee1b2b81e775?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200&auto=format&fit=crop"
    ],
    features: [
      "Dedicated master bedroom with wardrobe niche",
      "Spacious open lounge & dining area",
      "Private balcony access",
      "Designer kitchen space",
      "Premium porcelain tile flooring",
      "24/7 power backup provision"
    ],
    description: "An elegant 1-bedroom apartment layout providing a harmonious balance of privacy and entertaining space. Features a distinct living lounge, well-proportioned bedroom, and private balcony.",
    isDemo: true,
    createdAt: new Date("2026-01-12T11:30:00Z"),
    updatedAt: new Date("2026-01-12T11:30:00Z")
  },
  {
    _id: "apt-201",
    id: "apt-201",
    title: "Demo Unit B-201 (2 Bedroom Premier Corner)",
    type: "2 Bedroom",
    bedrooms: 2,
    bathrooms: 2,
    area: "To be confirmed (Approx. 1,150 - 1,300 sq.ft)",
    floor: 2,
    status: "Available",
    priceNote: "Price: Contact for current information",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600573472591-ee6c563aaec9?q=80&w=1200&auto=format&fit=crop"
    ],
    features: [
      "Corner layout with dual-side natural ventilation",
      "Master bedroom with attached luxury bath",
      "Secondary bedroom with adjacent guest bathroom",
      "Separate utility/laundry area",
      "Spacious covered balcony with Danish Abad views",
      "Dedicated covered parking slot allocation"
    ],
    description: "A highly sought-after 2-bedroom corner suite concept on the 2nd floor. Boasting expansive natural light, two full bathrooms, generous living quarters, and a dedicated balcony.",
    isDemo: true,
    createdAt: new Date("2026-01-15T09:15:00Z"),
    updatedAt: new Date("2026-01-15T09:15:00Z")
  },
  {
    _id: "apt-203",
    id: "apt-203",
    title: "Demo Unit B-203 (2 Bedroom Standard Residence)",
    type: "2 Bedroom",
    bedrooms: 2,
    bathrooms: 2,
    area: "To be confirmed (Approx. 1,100 - 1,220 sq.ft)",
    floor: 2,
    status: "Reserved",
    priceNote: "Price: Contact for current information",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop"
    ],
    features: [
      "Two spacious bedrooms with built-in storage spaces",
      "Cozy family sitting lounge",
      "Modern closed kitchen plan",
      "High ceilings and energy-efficient lighting plan",
      "CCTV-monitored corridor access"
    ],
    description: "Designed for small families and professionals, this 2-bedroom layout offers optimized spatial flow, two bathrooms, and seamless access to central elevator lobbies.",
    isDemo: true,
    createdAt: new Date("2026-01-18T14:20:00Z"),
    updatedAt: new Date("2026-01-20T16:00:00Z")
  },
  {
    _id: "apt-301",
    id: "apt-301",
    title: "Demo Unit C-301 (3 Bedroom Royal Family Suite)",
    type: "3 Bedroom",
    bedrooms: 3,
    bathrooms: 3,
    area: "To be confirmed (Approx. 1,650 - 1,850 sq.ft)",
    floor: 3,
    status: "Available",
    priceNote: "Price: Contact for current information",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop"
    ],
    features: [
      "3 expansive bedrooms with ensuite bathrooms",
      "Grand formal drawing & family lounge",
      "Gourmet kitchen with pantry zone",
      "Dual balconies offering panoramic vistas",
      "Dedicated domestic staff washroom nook",
      "Multi-split AC pre-wiring infrastructure"
    ],
    description: "A prestigious 3-bedroom family apartment concept featuring expansive living areas, premium sanitary fittings, multi-balcony layouts, and unmatched privacy on the 3rd floor.",
    isDemo: true,
    createdAt: new Date("2026-01-22T08:45:00Z"),
    updatedAt: new Date("2026-01-22T08:45:00Z")
  },
  {
    _id: "apt-401",
    id: "apt-401",
    title: "Demo Unit D-401 (3 Bedroom Penthouse Suite)",
    type: "3 Bedroom",
    bedrooms: 3,
    bathrooms: 3,
    area: "To be confirmed (Approx. 1,900 - 2,100 sq.ft)",
    floor: 4,
    status: "Sold",
    priceNote: "Price: Contact for current information",
    images: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1200&auto=format&fit=crop"
    ],
    features: [
      "Top-floor vantage with elevated Peshawar horizon views",
      "Master suite with walk-in closet space & private terrace",
      "Designer architectural ceiling details",
      "Direct private keycard elevator access",
      "Two dedicated underground parking bays"
    ],
    description: "A luxury penthouse-level 3-bedroom residence demonstrating elevated living standards with expansive terraces, premium finishes, and maximum privacy.",
    isDemo: true,
    createdAt: new Date("2026-01-25T13:00:00Z"),
    updatedAt: new Date("2026-02-01T10:00:00Z")
  }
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
    altText: "Concept modern exterior facade of Qatar Heights in Danish Abad",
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
    title: "Danish Abad, Peshawar Neighborhood Setting",
    category: "Location",
    image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=1200&auto=format&fit=crop",
    altText: "Urban perspective of Danish Abad and University Town surroundings in Peshawar",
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
    message: "Looking for family accommodation near Danish Abad / University Town corridor. Please notify when booking opens.",
    status: "Contacted",
    isDemo: true,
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
    createdAt: new Date("2026-02-17T11:45:00Z"),
    updatedAt: new Date("2026-02-17T16:30:00Z")
  }
];

module.exports = {
  seedApartments,
  seedAmenities,
  seedGallery,
  seedEnquiries
};
