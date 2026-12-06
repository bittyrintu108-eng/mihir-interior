import { IMAGES } from './siteConfig';

export interface TrustMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ServiceItem {
  slug: string;
  route: string;
  title: string;
  shortTitle: string;
  category: 'Core Service' | 'Room Design' | 'Kitchen Layout' | 'Wardrobe System';
  summary: string;
  heroDescription: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  startingPrice: string;
  timeline: string;
  materials: string[];
  faqs: { question: string; answer: string }[];
}

export interface ProjectItem {
  slug: string;
  name: string;
  locality: string;
  localitySlug: string;
  propertyType: string;
  areaSqFt: number;
  budgetRange: string;
  duration: string;
  style: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  solution: string;
  materials: string[];
}

export interface PortfolioItem {
  id: string;
  category: 'Full Interior' | 'Kitchen' | 'Bedroom' | 'Living Room';
  styleName: string;
  title: string;
  locality: string;
  area: string;
  finish: string;
  lighting: string;
  specifications: string[];
  detailSummary: string;
  image: string;
  imageAlt: string;
}

export interface LocalityItem {
  slug: string;
  name: string;
  zone: string;
  projectsCompleted: number;
  rating: string;
  landmarks: string;
  typicalHomes: string;
  designFocus: string;
  startingBudget: string;
  image: string;
  highlights: string[];
}

export interface ExperienceCentre {
  id: string;
  name: string;
  shortName: string;
  address: string;
  phone: string;
  hours: string;
  specialties: string[];
  mapEmbedUrl: string;
  directionsUrl: string;
  image: string;
  imageAlt: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  locality: string;
  propertyType: string;
  rating: number;
  date: string;
  quote: string;
  outcome: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  author: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; body: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const TRUST_STRIP_METRICS: TrustMetric[] = [
  {
    id: 'homes',
    value: '450+',
    label: 'Homes Delivered',
    detail: 'Across Greater Kolkata since 2016',
  },
  {
    id: 'experts',
    value: '45+',
    label: 'In-House Experts',
    detail: 'Architects, 3D artists & site leads',
  },
  {
    id: 'warranty',
    value: '10-Year',
    label: 'Warranty',
    detail: 'On modular kitchens & wardrobes',
  },
  {
    id: 'pricing',
    value: 'Zero',
    label: 'Hidden Costs',
    detail: 'Itemized fixed-price BOQ upfront',
  },
  {
    id: 'factory',
    value: 'In-House',
    label: 'Factory QC',
    detail: 'German CNC edge-banding precision',
  },
  {
    id: 'delivery',
    value: '45-Day',
    label: 'On-Time Delivery',
    detail: 'Milestone-backed handover schedule',
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    slug: 'modular-kitchen-design',
    route: '/modular-kitchen-interior-designers-in-kolkata',
    title: 'Modular Kitchens',
    shortTitle: 'Modular Kitchens',
    category: 'Core Service',
    summary:
      'Moisture-resistant BWP marine ply kitchens engineered for Indian cooking, tall pantry storage, and effortless daily cleanup.',
    heroDescription:
      'Designed around Bengali and contemporary Indian cooking workflows with heavy-duty Hettich/Blum hardware, heat-safe tall units, and humid-climate BWP plywood.',
    bullets: [
      'Soft-close Hettich & Blum fittings',
      'Water-resistant IS:710 BWP / BWR plywood',
      'Anti-scratch acrylic, PU & fluted oak finishes',
      'Concealed chimney ducting & corner carousels',
    ],
    image: IMAGES.fb09MintKitchen,
    imageAlt:
      'Mint green and champagne high-gloss L-shaped modular kitchen with lift-up glass cabinets by Mahir Interior',
    startingPrice: '₹1.65 Lakhs',
    timeline: '30–35 Days',
    materials: ['Century/Greenply BWP Marine Ply', 'Quartz & Granite Countertops', 'Hettich Soft-Close Channels'],
    faqs: [
      {
        question: 'Which plywood is best for modular kitchens in Kolkata humidity?',
        answer:
          'We recommend IS:710 Boiling Water Proof (BWP) marine plywood for sink and lower wet carcasses, paired with HDHMR shutters to prevent monsoon swelling.',
      },
      {
        question: 'How long does modular kitchen installation take?',
        answer:
          'Factory precision cutting and edge-banding take 22 days, followed by 7–10 days of on-site installation and quartz countertop fitting.',
      },
    ],
  },
  {
    slug: 'complete-home-interiors',
    route: '/services/complete-home-interiors',
    title: 'Complete Home Interiors',
    shortTitle: 'Complete Home Interiors',
    category: 'Core Service',
    summary:
      'Turnkey design-to-handover execution covering civil alterations, false ceiling, electricals, custom woodwork, and soft furnishings.',
    heroDescription:
      'End-to-end residential interior architecture for 2 BHK, 3 BHK, 4 BHK apartments and independent Kolkata villas with one accountable design team.',
    bullets: [
      'Photorealistic 3D visualisation before execution',
      'Ergonomic space planning & Vaastu alignment',
      'Custom floor-to-ceiling storage units',
      'Layered ambient, task & cove lighting design',
    ],
    image: IMAGES.fb05PanoramicHall,
    imageAlt:
      'Panoramic luxury home interior hall in Kolkata featuring fluted timber cladding and backlit marble TV wall',
    startingPrice: '₹3.50 Lakhs',
    timeline: '45–60 Days',
    materials: ['BWR & BWP Plywood', 'Burma Teak Veneers', 'Saint-Gobain Gypsum Ceilings', 'Asian Paints Royale'],
    faqs: [
      {
        question: 'Does Complete Home Interiors include electrical and false ceiling work?',
        answer:
          'Yes. Our turnkey package covers false ceiling, recessed lighting wiring, painting, modular woodwork, and civil tiling or wall paneling.',
      },
      {
        question: 'Do I get to approve 3D views before factory production starts?',
        answer:
          'Absolutely. Every room is rendered in true-to-material 3D visuals and signed off alongside your itemized BOQ before manufacturing.',
      },
    ],
  },
  {
    slug: 'bedroom-design',
    route: '/services/bedroom-design',
    title: 'Bedroom Design',
    shortTitle: 'Bedroom Design',
    category: 'Core Service',
    summary:
      'Calm, clutter-free sanctuaries combining cane and walnut textures, ergonomic wardrobes, and integrated study corners.',
    heroDescription:
      'Tailored master bedrooms, parents rooms, and kids bedrooms featuring acoustic serenity, loft storage, and warm dimmable lighting.',
    bullets: [
      'Walk-in & sliding wardrobes with fluted glass',
      'Integrated study tables & floating vanity units',
      'Hydraulic storage beds & cushioned headboards',
      'Layered warm cove & bedside reading lamps',
    ],
    image: IMAGES.fb02WalnutBedroom,
    imageAlt:
      'Master bedroom design in Kolkata with walnut sliding wardrobe, brick accent cove ceiling, and upholstered bed',
    startingPrice: '₹1.25 Lakhs',
    timeline: '25–30 Days',
    materials: ['Natural Walnut Veneer', 'Woven Rattan Cane', 'Tinted Toughened Glass', 'Soft-Close Sliding Tracks'],
    faqs: [
      {
        question: 'Should I pick a sliding or swing wardrobe for a compact Kolkata flat?',
        answer:
          'For bedrooms under 110 sq ft where bed clearance is tight, sliding wardrobes save 2 feet of door-swing space without sacrificing internal depth.',
      },
      {
        question: 'Can you integrate a work-from-home desk inside the bedroom?',
        answer:
          'Yes, we frequently design seamless wardrobe-extension desks with concealed laptop cable channels and overhead bookshelves.',
      },
    ],
  },
  {
    slug: 'living-room-design',
    route: '/services/living-room-design',
    title: 'Living Room Design',
    shortTitle: 'Living Room Design',
    category: 'Core Service',
    summary:
      'Inviting family gathering spaces balancing traditional Bengali warmth, cross-ventilation, and concealed daily storage.',
    heroDescription:
      'From formal drawing rooms in Ballygunge to open-plan living-dining lounges in New Town, crafted for conversation and effortless hosting.',
    bullets: [
      'Bespoke TV feature walls & display shelving',
      'Optimized seating layouts for natural breeze',
      'Concealed shoe, bar & linen storage units',
      'Brass chandelier & cove ambient lighting',
    ],
    image: IMAGES.fb11BlushLiving,
    imageAlt:
      'Modern living room interior in Kolkata with fluted walnut TV wall, cream sectional sofa, and crystal chandelier',
    startingPrice: '₹1.10 Lakhs',
    timeline: '25–30 Days',
    materials: ['Teakwood Louvers', 'Handloom Cotton Upholstery', 'Italian Marble / Vitrified Slabs', 'Antique Brass Hardware'],
    faqs: [
      {
        question: 'How do you make narrow Kolkata living-cum-dining rooms feel spacious?',
        answer:
          'We use floating consoles, low-profile seating, continuous flooring, and vertical wooden slats instead of solid masonry partitions.',
      },
    ],
  },
  {
    slug: 'tv-unit-design',
    route: '/services/tv-unit-design',
    title: 'TV Unit Design',
    shortTitle: 'TV Unit Design',
    category: 'Room Design',
    summary:
      'Architectural entertainment walls with clean wire concealment, backlit stone textures, and sleek floating drawers.',
    heroDescription:
      'Custom media walls engineered to hide set-top boxes, routers, and soundbars while anchoring your living room visually.',
    bullets: [
      'Floating lower consoles for easy mopping',
      'Backlit marble, fluted wood & louver panels',
      'Hidden cable conduits & ventilated router bays',
      'Push-to-open drawers for remotes & media',
    ],
    image: IMAGES.fb03CurvedLiving,
    imageAlt:
      'Curved dark walnut feature wall and backlit circular TV lounge in Kolkata',
    startingPrice: '₹38,000',
    timeline: '15–20 Days',
    materials: ['Fluted MDF Charcoal Panels', 'Matte Laminates', 'Warm 3000K LED Profiles'],
    faqs: [
      {
        question: 'How do you manage messy TV and Wi-Fi cables?',
        answer:
          'Every Mahir Interior TV unit includes an internal hollow duct behind the paneling with accessible service hatches for future upgrades.',
      },
    ],
  },
  {
    slug: 'pooja-unit-design',
    route: '/services/pooja-unit-design',
    title: 'Pooja Unit Design',
    shortTitle: 'Pooja Unit Design',
    category: 'Room Design',
    summary:
      'Sacred, serene mandir corners with backlit CNC jaali panels, concealed diya drawers, and traditional brass bell accents.',
    heroDescription:
      'Whether a dedicated prayer room or a wall-mounted mandir near the dining area, crafted with Vaastu sensitivity and fire-safe stone ledges.',
    bullets: [
      'Custom CNC-cut wooden & Corian jaali screens',
      'Wall-mounted or floor-standing mandir units',
      'Warm backlit ambient aura & spotlighting',
      'Pull-out brass thali trays & incense storage',
    ],
    image: IMAGES.poojaDining,
    imageAlt:
      'Backlit wooden CNC jaali wall-mounted pooja mandir beside a modern Kolkata dining area',
    startingPrice: '₹32,000',
    timeline: '15–18 Days',
    materials: ['Seasoned Teak Veneer', 'Backlit Corian', 'Quartz Diya Ledge', 'Solid Brass Bells'],
    faqs: [
      {
        question: 'Are pooja unit surfaces safe for daily diya lighting?',
        answer:
          'Yes, we line the diya shelf with heat-resistant quartz or granite and provide proper upward clearance before any timber trim.',
      },
    ],
  },
  {
    slug: 'dining-area',
    route: '/services/dining-area',
    title: 'Dining Area',
    shortTitle: 'Dining Area',
    category: 'Room Design',
    summary:
      'Space-efficient dining layouts anchored by backlit crockery units, fluted glass shutters, and warm pendant illumination.',
    heroDescription:
      'Built for memorable Sunday family lunches with smart crockery storage, durable stone tabletops, and effortless circulation.',
    bullets: [
      'Space-efficient 4, 6 & 8-seater layouts',
      'Fluted-glass crockery & bar storage cabinets',
      'Warm pendant chandeliers & wall wash lights',
      'Easy-clean stone, veneer & upholstered seating',
    ],
    image: IMAGES.poojaDining,
    imageAlt:
      'Six-seater marble dining room with backlit fluted glass crockery cabinet in Kolkata',
    startingPrice: '₹65,000',
    timeline: '20–25 Days',
    materials: ['Vitro Marble Tops', 'Fluted Tinted Glass', 'Solid Teak Dining Chairs'],
    faqs: [
      {
        question: 'How much clearance is needed around a dining table?',
        answer:
          'We maintain a minimum of 36 inches from the table edge to walls or crockery units so chairs slide back comfortably.',
      },
    ],
  },
];

// Full list of 19 service links from the Service Links Grid
export const EXTENDED_SERVICES: ServiceItem[] = [
  ...CORE_SERVICES,
  {
    slug: 'apartment-interior-design',
    route: '/services/apartment-interior-design',
    title: 'Apartment Interior Design',
    shortTitle: 'Apartment',
    category: 'Core Service',
    summary: 'Smart space-maximizing interiors crafted for 2 BHK, 3 BHK & 4 BHK high-rise apartments across Kolkata.',
    heroDescription: 'Complete turnkey interiors tailored to builder-grade flats in New Town, Rajarhat, Kasba, and EM Bypass townships.',
    bullets: ['Full floor-plan optimization', 'Loft & concealed utility storage', 'False ceiling & modular kitchen', '45-day assured handover'],
    image: IMAGES.heroLiving,
    imageAlt: 'Modern Kolkata apartment interior living and balcony view',
    startingPrice: '₹3.50 Lakhs',
    timeline: '45 Days',
    materials: ['BWR/BWP Plywood', 'Low-VOC Washable Paints', 'Hettich Hardware'],
    faqs: [{ question: 'Do you coordinate with housing society rules?', answer: 'Yes, our site supervisor handles all society work permits, material lift timings, and noise regulations.' }],
  },
  {
    slug: 'villa-interior-design',
    route: '/services/villa-interior-design',
    title: 'Villa & Bungalow Interior Design',
    shortTitle: 'Villa',
    category: 'Core Service',
    summary: 'Bespoke multi-level interior architecture for heritage bungalows and independent villas in South Kolkata & Salt Lake.',
    heroDescription: 'Grand staircases, double-height living spaces, courtyard terraces, and custom hardwood millwork designed with timeless restraint.',
    bullets: ['Staircase, foyer & double-height styling', 'Custom Burma teak & brass detailing', 'Home office & entertainment lounge', 'Dedicated senior project architect'],
    image: IMAGES.ballygungeFoyer,
    imageAlt: 'Heritage Kolkata villa foyer with terrazzo flooring and carved teak console',
    startingPrice: '₹12.00 Lakhs',
    timeline: '75–90 Days',
    materials: ['Italian Marble', 'Burma Teakwood', 'Handcrafted Brass Hardware'],
    faqs: [{ question: 'Can you renovate old South & North Kolkata ancestral homes?', answer: 'Yes, we specialize in sensitive structural restoration alongside modern damp-proofing and concealed MEP upgrades.' }],
  },
  {
    slug: 'master-bedroom-design',
    route: '/services/master-bedroom-design',
    title: 'Master Bedroom Design',
    shortTitle: 'Master Bedroom',
    category: 'Room Design',
    summary: 'Plush master suites featuring acoustic wall paneling, king storage beds, walk-in closets, and balcony integration.',
    heroDescription: 'Restorative bedrooms designed around natural light, breathable linen textures, and calm clutter-free circulation.',
    bullets: ['King hydraulic bed & tufted headboard', 'Floor-to-ceiling wardrobe with dresser', 'Layered cove & pendant bedside lights', 'Private balcony reading nook'],
    image: IMAGES.masterBedroom,
    imageAlt: 'Master bedroom suite with cane headboard and walnut wall paneling',
    startingPrice: '₹1.45 Lakhs',
    timeline: '25 Days',
    materials: ['Walnut Veneer', 'Rattan Cane', 'Tinted Glass'],
    faqs: [{ question: 'What is the ideal wardrobe height?', answer: 'We build floor-to-ceiling wardrobes with integrated upper lofts so zero dust accumulates on top.' }],
  },
  {
    slug: 'kids-room-design',
    route: '/services/kids-room-design',
    title: 'Kids Room Design',
    shortTitle: 'Kids Room',
    category: 'Room Design',
    summary: 'Adaptable bedrooms with rounded-edge study units, bunk/trundle beds, and vibrant non-toxic finishes that grow with your child.',
    heroDescription: 'Safe, joyful rooms combining book storage, pin-up study walls, and playful yet timeless colour palettes.',
    bullets: ['Rounded-corner carpenter safety detailing', 'Ergonomic height-ready study desks', 'Under-bed toy & book drawers', 'Zero-VOC anti-bacterial wall paint'],
    image: IMAGES.masterBedroom,
    imageAlt: 'Child-friendly modular bedroom storage and warm study lighting',
    startingPrice: '₹95,000',
    timeline: '22 Days',
    materials: ['Zero-VOC Paints', 'Matte Anti-Fingerprint Laminate', 'Soft-Close Hinges'],
    faqs: [{ question: 'Are materials safe for young children?', answer: 'Yes, we use E0/E1 low-emission boards, rounded edge-banding, and zero-VOC washable paints.' }],
  },
  {
    slug: 'parents-room-design',
    route: '/services/parents-room-design',
    title: 'Parents Room Design',
    shortTitle: 'Parents Room',
    category: 'Room Design',
    summary: 'Senior-friendly bedrooms prioritizing ergonomic bed height, anti-glare night lighting, easy-reach wardrobes, and calm colours.',
    heroDescription: 'Thoughtful comfort for elders with soft-grip handles, gentle motion-sensor night lamps, and clutter-free walkways.',
    bullets: ['Ergonomic 18-inch mattress height', 'Two-way bedside light & fan switches', 'Easy-pull wardrobe drawers at waist height', 'Warm soothing heritage tones'],
    image: IMAGES.masterBedroom,
    imageAlt: 'Senior-friendly parents bedroom with serene lighting and accessible bedside storage',
    startingPrice: '₹1.05 Lakhs',
    timeline: '22 Days',
    materials: ['Matte Laminates', 'Brushed Brass D-Handles', 'Anti-Glare Warm LEDs'],
    faqs: [{ question: 'What safety details do you include for parents rooms?', answer: 'Wide 36-inch clear walking paths, glare-free footlights, and rounded furniture corners.' }],
  },
  {
    slug: 'study-room-design',
    route: '/services/study-room-design',
    title: 'Study & Home Office Design',
    shortTitle: 'Study Room',
    category: 'Room Design',
    summary: 'Focused WFH studios with acoustic paneling, dual-monitor desks, concealed printer cabinets, and library shelving.',
    heroDescription: 'Quiet, video-call ready home offices designed for executives, academics, and creatives in Kolkata.',
    bullets: ['Custom ergonomic desk with cable tray', 'Floor-to-ceiling closed & open bookshelves', 'Camera-friendly warm backdrop lighting', 'Compact sofa-cum-bed guest option'],
    image: IMAGES.ballygungeFoyer,
    imageAlt: 'Quiet wood-paneled study and library lounge in Kolkata',
    startingPrice: '₹72,000',
    timeline: '18 Days',
    materials: ['Acoustic Wood Slats', 'Oak Laminate', 'Warm Task Lighting'],
    faqs: [{ question: 'Can a compact 8x8 room work as a study plus guest room?', answer: 'Yes, we pair a slim wall-mounted desk with a sleek daybed or vertical Murphy bed.' }],
  },
  {
    slug: 'guest-bedroom-design',
    route: '/services/guest-bedroom-design',
    title: 'Guest Bedroom Design',
    shortTitle: 'Guest Bedroom',
    category: 'Room Design',
    summary: 'Welcoming multi-purpose guest suites with space-saving foldable beds, compact wardrobes, and luggage benches.',
    heroDescription: 'Dual-purpose rooms that stay open for daily yoga or reading while transforming effortlessly when relatives visit.',
    bullets: ['Space-saving queen or sofa-cum-bed', '2-door loft wardrobe with luggage bay', 'Wall-mounted folding vanity mirror', 'Handloom textiles & brass accents'],
    image: IMAGES.masterBedroom,
    imageAlt: 'Welcoming guest bedroom interior with crisp linens and warm wood accents',
    startingPrice: '₹88,000',
    timeline: '20 Days',
    materials: ['Teak Laminates', 'Handwoven Rugs', 'Soft-Close Hinges'],
    faqs: [{ question: 'Do you offer Murphy wall beds?', answer: 'Yes, we build German-hardware vertical and horizontal wall beds for compact guest rooms.' }],
  },
  {
    slug: 'foyer-design',
    route: '/services/foyer-design',
    title: 'Foyer & Entrance Design',
    shortTitle: 'Foyer',
    category: 'Room Design',
    summary: 'Memorable entryways featuring ventilated shoe benches, fluted partitions, key consoles, and statement mirrors.',
    heroDescription: 'Set a warm first impression while preserving indoor privacy from the apartment corridor.',
    bullets: ['Ventilated seating shoe cabinet', 'Fluted wood or brass privacy jaali', 'Backlit round mirror & console table', 'Key, umbrella & parcel drop zone'],
    image: IMAGES.ballygungeFoyer,
    imageAlt: 'Warm heritage foyer entrance with carved console, brass mirror, and terrazzo flooring',
    startingPrice: '₹42,000',
    timeline: '15 Days',
    materials: ['Carved Teak Veneer', 'Louvered Shutters', 'Brass Mirror Frame'],
    faqs: [{ question: 'How can a foyer create privacy when the main door opens into the living room?', answer: 'A partial wood-and-glass louver partition blocks direct sightlines without blocking daylight.' }],
  },
  {
    slug: 'u-shaped-modular-kitchen',
    route: '/services/u-shaped-modular-kitchen',
    title: 'U-Shaped Modular Kitchen',
    shortTitle: 'U-Shaped Kitchen',
    category: 'Kitchen Layout',
    summary: 'Maximum three-wall counter space and generous corner storage ideal for large families and avid home chefs.',
    heroDescription: 'Wrap-around efficiency separating wet prep, cooking hob, and appliance zones cleanly.',
    bullets: ['3-wall uninterrupted granite/quartz prep', 'LeMans & Magic Corner pull-outs', 'Tall oven & microwave housing tower', 'IS:710 BWP waterproof carcass'],
    image: IMAGES.modularKitchen,
    imageAlt: 'U-shaped modular kitchen with generous counter space and built-in oven',
    startingPrice: '₹2.10 Lakhs',
    timeline: '35 Days',
    materials: ['BWP Marine Ply', 'Acrylic / PU Shutters', 'Kaff / Hettich Corner Units'],
    faqs: [{ question: 'What minimum width is needed for a U-shaped kitchen?', answer: 'At least 8 feet width allows 4 feet of comfortable standing aisle between opposite counters.' }],
  },
  {
    slug: 'l-shaped-modular-kitchen',
    route: '/services/l-shaped-modular-kitchen',
    title: 'L-Shaped Modular Kitchen',
    shortTitle: 'L-Shaped Kitchen',
    category: 'Kitchen Layout',
    summary: 'Kolkata’s most popular ergonomic kitchen layout, leaving floor room for a breakfast nook or utility balcony.',
    heroDescription: 'Classic golden work-triangle connecting sink, stove, and refrigerator with zero wasted steps.',
    bullets: ['Effortless fridge-sink-hob work triangle', 'Corner D-tray carousel optimization', 'Open spice racks & cutlery organizers', 'Easy balcony utility door access'],
    image: IMAGES.modularKitchen,
    imageAlt: 'L-shaped modular kitchen with fluted oak upper cabinets and olive lower drawers',
    startingPrice: '₹1.65 Lakhs',
    timeline: '30 Days',
    materials: ['BWP Plywood', 'Fluted Laminate', 'Quartz Countertop'],
    faqs: [{ question: 'Is L-shaped best for 2 BHK and 3 BHK Kolkata flats?', answer: 'Yes, it suits open kitchen-dining plans and leaves ample movement room.' }],
  },
  {
    slug: 'parallel-modular-kitchen',
    route: '/services/parallel-modular-kitchen',
    title: 'Parallel Modular Kitchen',
    shortTitle: 'Parallel Kitchen',
    category: 'Kitchen Layout',
    summary: 'Two facing galley counters designed for narrow Kolkata apartment kitchens with high workflow speed.',
    heroDescription: 'Separates wet washing and chopping on one wall from heavy Indian tadka cooking on the opposite counter.',
    bullets: ['Dedicated wet & dry counter walls', 'Zero awkward corner dead-spaces', 'Overhead loft cabinets up to ceiling', 'Heavy-duty tandem drawer channels'],
    image: IMAGES.modularKitchen,
    imageAlt: 'Sleek parallel galley modular kitchen with deep tandem drawers',
    startingPrice: '₹1.75 Lakhs',
    timeline: '30 Days',
    materials: ['BWP Marine Ply', 'Anti-Scratch Matte Laminate', 'Gola Profile Handles'],
    faqs: [{ question: 'How wide should the walkway be in a parallel kitchen?', answer: 'Ideally 3.5 to 4 feet so two people can pass and lower drawers open completely.' }],
  },
  {
    slug: 'island-modular-kitchen',
    route: '/services/island-modular-kitchen',
    title: 'Island Modular Kitchen',
    shortTitle: 'Island Kitchen',
    category: 'Kitchen Layout',
    summary: 'Statement central island counter combining prep workspace, casual breakfast seating, and social entertaining.',
    heroDescription: 'Built for spacious 4 BHK apartments and villas where cooking seamlessly blends with family conversation.',
    bullets: ['Central waterfall quartz island', 'Under-counter wine or crockery storage', 'Rattan bar stools & pendant lights', 'Concealed pop-up power sockets'],
    image: IMAGES.modularKitchen,
    imageAlt: 'Modern island kitchen with warm wooden overhang and cane bar stools',
    startingPrice: '₹2.85 Lakhs',
    timeline: '38 Days',
    materials: ['Italian Quartz Waterfall', 'Fluted Teak Veneer', 'Blum Legrabox'],
    faqs: [{ question: 'How large does my kitchen need to be for an island?', answer: 'We recommend at least 12x12 feet open area to maintain 3.5 feet clearance around the island.' }],
  },
  {
    slug: 'straight-modular-kitchen',
    route: '/services/straight-modular-kitchen',
    title: 'Straight Modular Kitchen',
    shortTitle: 'Straight Kitchen',
    category: 'Kitchen Layout',
    summary: 'Linear single-wall kitchen tailored for studio apartments, 1 BHKs, and compact urban flats.',
    heroDescription: 'Clean architectural minimalism packing a hob, sink, tall fridge niche, and deep drawers along one wall.',
    bullets: ['Compact single-wall footprint', 'Full-height overhead storage units', 'Integrated built-in microwave bay', 'Quick 25-day installation'],
    image: IMAGES.modularKitchen,
    imageAlt: 'Compact straight-line modular kitchen with under-cabinet lighting',
    startingPrice: '₹1.35 Lakhs',
    timeline: '25 Days',
    materials: ['BWP Plywood', 'High-Gloss / Matte Laminate', 'Black Galaxy Granite'],
    faqs: [{ question: 'Can a straight kitchen accommodate a dishwasher?', answer: 'Yes, if the wall span is 10 feet or more, we can reserve a 24-inch dishwasher bay next to the sink.' }],
  },
  {
    slug: 'walk-in-wardrobe',
    route: '/services/walk-in-wardrobe',
    title: 'Walk-In Wardrobe',
    shortTitle: 'Walk-in Wardrobe',
    category: 'Wardrobe System',
    summary: 'Boutique dressing rooms with glass-front accessory islands, sensor LED hanging rails, and saree organizers.',
    heroDescription: 'Organized luxury featuring velvet jewelry trays, pull-out trouser racks, and full-length dressing mirrors.',
    bullets: ['Motion-activated warm wardrobe LEDs', 'Dedicated Banarasi & silk saree drawers', 'Central accessory & watch island', 'Fluted glass dust-free shutters'],
    image: IMAGES.masterBedroom,
    imageAlt: 'Tinted glass walk-in wardrobe with brass trims and warm interior lighting',
    startingPrice: '₹1.60 Lakhs',
    timeline: '28 Days',
    materials: ['BWR Plywood', 'Aluminium Glass Profiles', 'Warm Sensor LED Strips'],
    faqs: [{ question: 'Do glass shutters require extra maintenance in Kolkata dust?', answer: 'Our fluted and smoked glass profiles feature airtight brush seals that keep seasonal dust out.' }],
  },
  {
    slug: 'sliding-wardrobe',
    route: '/services/sliding-wardrobe',
    title: 'Sliding Wardrobe',
    shortTitle: 'Sliding Wardrobe',
    category: 'Wardrobe System',
    summary: 'Space-saving floor-to-ceiling sliding closets with silent German rollers and integrated dresser mirrors.',
    heroDescription: 'Zero door-swing clearance required—engineered for modern Kolkata master and guest bedrooms.',
    bullets: ['Heavy-duty Hettich TopLine tracks', 'Anti-jump silent soft-close dampers', 'Laminate, cane, or tinted glass finishes', 'Integrated overhead loft storage'],
    image: IMAGES.masterBedroom,
    imageAlt: 'Floor-to-ceiling dark tinted sliding wardrobe in a modern Kolkata bedroom',
    startingPrice: '₹78,000',
    timeline: '20 Days',
    materials: ['BWR Grade Ply', 'Hettich Sliding Hardware', 'Acrylic / Veneer Panels'],
    faqs: [{ question: 'Do sliding doors derail over time?', answer: 'We use concealed aluminum top-hung German tracks rated up to 80 kg per shutter with a 10-year hardware warranty.' }],
  },
  {
    slug: 'swing-wardrobe',
    route: '/services/swing-wardrobe',
    title: 'Swing Wardrobe',
    shortTitle: 'Swing Wardrobe',
    category: 'Wardrobe System',
    summary: 'Classic hinged-door wardrobes allowing 100% simultaneous interior visibility and back-of-door mirror/hook storage.',
    heroDescription: 'Timeless craftsmanship with sturdy brass handles, full-width hanging zones, and lockable locker drawers.',
    bullets: ['Full-access 110° soft-close hinges', 'Built-in digital safe & locker drawer', 'Custom brass & leather pull handles', 'Separate loft shutters for seasonal quilts'],
    image: IMAGES.masterBedroom,
    imageAlt: 'Bespoke hinged swing wardrobe with warm laminate and brass handles',
    startingPrice: '₹68,000',
    timeline: '18 Days',
    materials: ['Century BWR Plywood', 'Soft-Close Hinges', 'Matte Suede Laminate'],
    faqs: [{ question: 'Why choose a swing wardrobe over sliding?', answer: 'Swing doors seal tighter against humidity, cost ~15% less, and let you open all sections at once.' }],
  },
];

export const ALL_SERVICES_MAP: Record<string, ServiceItem> = Object.fromEntries(
  EXTENDED_SERVICES.map((s) => [s.slug, s])
);

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    slug: 'salt-lake-fluted-marble-living',
    name: 'Salt Lake Fluted Marble Residence',
    locality: 'Salt Lake',
    localitySlug: 'salt-lake',
    propertyType: '3 BHK Apartment',
    areaSqFt: 1640,
    budgetRange: '₹11.8 Lakhs',
    duration: '48 Days',
    style: 'Blush & Fluted Walnut',
    image: IMAGES.fb11BlushLiving,
    imageAlt: 'Salt Lake 3 BHK living room with fluted walnut TV wall, blush console, and brass chandelier',
    summary: 'An airy 3 BHK apartment pairing vertical walnut fluting, backlit veined marble TV paneling, and a soft blush-and-cream sectional lounge.',
    challenge: 'The open living-balcony axis lacked visual focal structure and concealed media storage.',
    solution: 'Built a full-height backlit marble TV monument flanked by fluted walnut columns and floating blush-rose drawers.',
    materials: ['Fluted Walnut Veneer', 'Veined Carrara Laminate', 'BWP Plywood', 'Brass Crystal Chandelier'],
  },
  {
    slug: 'rajarhat-mint-acrylic-kitchen',
    name: 'Chinar Park Mint Kitchen Suite',
    locality: 'Rajarhat',
    localitySlug: 'rajarhat',
    propertyType: '3 BHK Flat',
    areaSqFt: 1420,
    budgetRange: '₹9.4 Lakhs',
    duration: '44 Days',
    style: 'High-Gloss Contemporary',
    image: IMAGES.fb09MintKitchen,
    imageAlt: 'Rajarhat L-shaped mint green and champagne acrylic modular kitchen with wave ceiling',
    summary: 'A bright L-shaped acrylic modular kitchen with hydraulic lift-up frosted glass wall cabinets, Black Galaxy granite, and wave POP ceiling.',
    challenge: 'Limited natural ventilation in an enclosed corner kitchen needed bright reflective surfaces and overhead lofts.',
    solution: 'Installed high-gloss mint and champagne acrylic shutters, mosaic stone dado, and continuous ceiling lofts.',
    materials: ['IS:710 BWP Marine Ply', 'High-Gloss Acrylic', 'Black Galaxy Granite', 'Hydraulic Lift Hinges'],
  },
  {
    slug: 'garia-walnut-brick-bedroom',
    name: 'Garia Walnut & Brick Suite',
    locality: 'Garia',
    localitySlug: 'garia',
    propertyType: '2 BHK Apartment',
    areaSqFt: 1080,
    budgetRange: '₹6.4 Lakhs',
    duration: '42 Days',
    style: 'Warm Sliding Storage',
    image: IMAGES.fb02WalnutBedroom,
    imageAlt: 'Garia master bedroom with two-tone walnut sliding wardrobe and brick-clad arched ceiling',
    summary: 'Space-smart master suite combining a floor-to-ceiling walnut sliding wardrobe, upper lofts, and terracotta brick cove ceiling.',
    challenge: 'Tight bedroom clearance left no space for hinged closet shutters or an exposed AC unit.',
    solution: 'Engineered a flush top-hung sliding wardrobe with integrated loft cabinets and recessed split-AC soffit.',
    materials: ['Walnut & Cream Laminate', 'Hettich Sliding Tracks', 'Terracotta Brick Cladding', 'Gypsum POP Ceiling'],
  },
  {
    slug: 'kasba-curved-walnut-lounge',
    name: 'Kasba Sculpted Wave Hall',
    locality: 'Kasba',
    localitySlug: 'kasba',
    propertyType: '4 BHK Flat',
    areaSqFt: 2150,
    budgetRange: '₹15.6 Lakhs',
    duration: '55 Days',
    style: 'Architectural Curves',
    image: IMAGES.fb03CurvedLiving,
    imageAlt: 'Kasba living hall with sculpted curved walnut wall molding and Roman blinds',
    summary: 'Statement living room featuring sweeping dark walnut wave trim, backlit circular wall motifs, and three coordinated Roman window bays.',
    challenge: 'Three asymmetric windows along a 24-foot main wall made standard curtain layouts look fragmented.',
    solution: 'Unified all three bays inside a continuous curved timber-and-mosaic feature wall with recessed cove lighting.',
    materials: ['Curved Walnut Trim', 'Geometric Mosaic Tile', 'Textured Roman Blinds', 'Dual-Tone LED Coves'],
  },
  {
    slug: 'new-town-arched-wardrobe-suite',
    name: 'New Town Arched Wardrobe Home',
    locality: 'New Town',
    localitySlug: 'new-town',
    propertyType: '3 BHK Duplex',
    areaSqFt: 1780,
    budgetRange: '₹12.5 Lakhs',
    duration: '50 Days',
    style: 'Modern Arch Joinery',
    image: IMAGES.fb04ArchWardrobe,
    imageAlt: 'New Town bedroom featuring smoked grey oak and white arched swing wardrobe and matching door',
    summary: 'Full bedroom elevation blending a 4-door smoked-oak and white arched swing wardrobe seamlessly with a matching flush room door.',
    challenge: 'The entrance door broke up the main wardrobe wall, creating an awkward visual seam.',
    solution: 'Clad the flush door in identical grey-oak and white arch inlays with horizontal teak bands for one continuous elevation.',
    materials: ['Smoked Grey Oak Laminate', 'Gloss White Arch Inlays', 'Matte Black Bar Handles', 'BWR Plywood'],
  },
  {
    slug: 'ballygunge-velvet-marble-suite',
    name: 'Ballygunge Velvet & Marble Suite',
    locality: 'Ballygunge',
    localitySlug: 'ballygunge',
    propertyType: '4 BHK Luxury Flat',
    areaSqFt: 2480,
    budgetRange: '₹19.8 Lakhs',
    duration: '62 Days',
    style: 'Bespoke Statement Luxury',
    image: IMAGES.fb07BurgundySuite,
    imageAlt: 'Ballygunge luxury bedroom with burgundy velvet and veined marble backlit feature wall',
    summary: 'Opulent master suite showcasing concentric backlit velvet-and-marble wall framing, starlight POP ceiling, and full-wall glossy wardrobes.',
    challenge: 'Homeowners wanted a dramatic statement bedroom with generous closet storage and a dedicated vanity zone.',
    solution: 'Built a full-height champagne glossy wardrobe along the left wall and an LED halo floating vanity opposite.',
    materials: ['Burgundy Velvet Paneling', 'Veined Marble Laminate', 'High-Gloss Acrylic', 'Starlight POP Ceiling'],
  },
];

export const HERO_SHOWCASE_IMAGES = [
  {
    id: 'h1',
    title: 'Marble TV Wall & Sectional Lounge',
    category: 'Living Room',
    finish: 'Fluted Walnut & Veined Marble',
    image: IMAGES.fb11BlushLiving,
    alt: 'Modern living room with fluted walnut TV wall, cream sectional sofa, and brass crystal chandelier',
  },
  {
    id: 'h2',
    title: 'Panoramic Multi-Zone Luxury Hall',
    category: 'Full Interior',
    finish: 'Fluted Timber & Backlit Marble',
    image: IMAGES.fb05PanoramicHall,
    alt: 'Panoramic luxury interior hall with geometric false ceilings, backlit TV wall, and louvered arch doors',
  },
  {
    id: 'h3',
    title: 'Mint & Champagne Modular Kitchen',
    category: 'Kitchen',
    finish: 'High-Gloss Acrylic & Black Galaxy Granite',
    image: IMAGES.fb09MintKitchen,
    alt: 'Mint green and champagne high-gloss L-shaped modular kitchen with lift-up glass cabinets',
  },
  {
    id: 'h4',
    title: 'Sculpted Walnut Wave Feature Lounge',
    category: 'Living Room',
    finish: 'Curved Walnut Trim & Mosaic Inlay',
    image: IMAGES.fb03CurvedLiving,
    alt: 'Curved walnut feature wall with backlit circular motifs and three Roman-blind windows',
  },
  {
    id: 'h5',
    title: 'Walnut Sliding Wardrobe Master Suite',
    category: 'Bedroom',
    finish: 'Walnut Veneer & Terracotta Brick Cove',
    image: IMAGES.fb02WalnutBedroom,
    alt: 'Master bedroom with walnut sliding wardrobe, upper loft storage, and arched POP ceiling',
  },
  {
    id: 'h6',
    title: 'Grey Oak Arched Swing Wardrobe',
    category: 'Bedroom',
    finish: 'Smoked Oak & White Arch Inlays',
    image: IMAGES.fb04ArchWardrobe,
    alt: 'Floor-to-ceiling grey oak and white arched swing wardrobe integrated with matching flush door',
  },
  {
    id: 'h7',
    title: 'Burgundy Velvet & Marble Master Suite',
    category: 'Bedroom',
    finish: 'Velvet, Veined Marble & Gloss Wardrobe',
    image: IMAGES.fb07BurgundySuite,
    alt: 'Luxury bedroom with burgundy velvet and white marble backlit wall, glossy wardrobe, and LED mirror',
  },
  {
    id: 'h8',
    title: 'Fluted Wood & Starlight Canopy Bedroom',
    category: 'Bedroom',
    finish: 'Walnut Ring Ceiling & Filigree Pendants',
    image: IMAGES.fb08WoodCanopyBedroom,
    alt: 'Timber-paneled bedroom with circular walnut POP ceiling, blue dome, and filigree pendant lamps',
  },
  {
    id: 'h9',
    title: 'Amber Motif Wardrobe & 3D Lattice Suite',
    category: 'Bedroom',
    finish: 'CNC Motif Laminate & Honeycomb Wall',
    image: IMAGES.fb10AmberWardrobe,
    alt: 'Amber floral motif wardrobe bedroom with 3D backlit honeycomb sofa wall and slatted timber window',
  },
  {
    id: 'h10',
    title: 'Golden-Cove Geometric POP Ceiling',
    category: 'False Ceiling',
    finish: 'Gypsum POP & Teak Diamond Hub',
    image: IMAGES.fb06YellowCeiling,
    alt: 'Asymmetrical curved gypsum false ceiling with warm yellow LED coves and teakwood medallion',
  },
  {
    id: 'h11',
    title: 'Dual-Tone Tray Ceiling & Wall Niche',
    category: 'False Ceiling',
    finish: 'Sculpted POP & Dual LED Cove',
    image: IMAGES.fb01CeilingHeart,
    alt: 'Multi-tier POP false ceiling with backlit central heart recess, blue cove lighting, and wall alcove',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    category: 'Full Interior',
    styleName: 'Panoramic Luxury Hall',
    title: 'Multi-Zone Entertainment Hall & Foyer',
    locality: 'New Town, Action Area II',
    area: '2,150 sq ft',
    finish: 'Fluted Walnut Slats & Veined Marble',
    lighting: 'Multi-ring POP cove + crystal chandeliers + backlit TV niches',
    specifications: [
      'Oval backlit marble TV wall with floating white console',
      'Circular backlit media alcove framed by vertical timber slats',
      'Arched louvered double entrance doors with brass pulls',
      'Coordinated floor-to-ceiling striped & sheer drapery',
    ],
    detailSummary:
      'Panoramic hall unifying formal seating, dual entertainment zones, and arched louvered entry doors beneath sculpted geometric false ceilings.',
    image: IMAGES.fb05PanoramicHall,
    imageAlt: 'Panoramic luxury living hall with fluted wood slats, backlit marble TV wall, and layered geometric ceilings',
  },
  {
    id: 'p2',
    category: 'Living Room',
    styleName: 'Blush Rose & Fluted Wood',
    title: 'Marble TV Wall & Sectional Lounge',
    locality: 'Salt Lake, Sector III',
    area: '380 sq ft living',
    finish: 'Veined Carrara Laminate, Walnut Flutes & Blush Matte',
    lighting: 'Hexagonal brass-crystal chandelier + backlit marble & shelf LEDs',
    specifications: [
      'Backlit veined marble TV wall flanked by vertical walnut fluted columns',
      'Floating blush-rose & crisp white media drawer console',
      'L-shaped cream sectional paired with brass-trim marble coffee table',
      'Gold-framed floral artwork triptych with dedicated picture spotlights',
    ],
    detailSummary:
      'Contemporary apartment living room balancing warm walnut fluting, blush-rose cabinetry accents, and backlit stone shelving.',
    image: IMAGES.fb11BlushLiving,
    imageAlt: 'Modern living room with fluted walnut TV wall, blush pink floating console, sectional sofa, and brass chandelier',
  },
  {
    id: 'p3',
    category: 'Living Room',
    styleName: 'Curved Architectural Wall',
    title: 'Sculpted Walnut Wave Lounge & Bay Windows',
    locality: 'Kasba, EM Bypass',
    area: '410 sq ft living',
    finish: 'Curved Walnut Trim, Mosaic Inlay & Textured Cream Plaster',
    lighting: 'Dual-tone circular POP ceiling + concealed backlit wave profile',
    specifications: [
      'Continuous sweeping dark walnut wave molding framing three window bays',
      'Backlit circular timber ring & geometric mosaic wall accent',
      'Three coordinated textured Roman window blinds for daylight control',
      'Multi-tier circular POP ceiling with warm and cool ambient LED coves',
    ],
    detailSummary:
      'Architectural feature-wall lounge uniting sweeping curved woodwork, patterned mosaic inlays, and layered circular ceiling lighting.',
    image: IMAGES.fb03CurvedLiving,
    imageAlt: 'Curved dark wood feature wall with backlit circular motif, mosaic inlay, and three Roman-blind windows',
  },
  {
    id: 'p4',
    category: 'Living Room',
    styleName: 'Geometric False Ceiling',
    title: 'Asymmetrical Golden-Cove POP Ceiling',
    locality: 'Behala, Parnasree',
    area: '220 sq ft hall',
    finish: 'Matte Gypsum POP & Burma Teak Ceiling Hub',
    lighting: 'Warm 3000K golden LED channels + perimeter pin-spot downlights',
    specifications: [
      'Precision-routed curved asymmetrical gypsum recesses',
      'Diagonal solid Burma teak diamond centerpiece for ceiling fan mount',
      'Concealed indirect warm-yellow strip profiles with zero visible diodes',
      'Balanced 10-point perimeter recessed downlights for even room spread',
    ],
    detailSummary:
      'Clean contemporary false ceiling design pairing flowing curved golden cove illumination with a warm teak diamond hub.',
    image: IMAGES.fb06YellowCeiling,
    imageAlt: 'Geometric gypsum false ceiling with warm yellow curved LED coves and diagonal teakwood fan hub',
  },
  {
    id: 'p5',
    category: 'Kitchen',
    styleName: 'High-Gloss L-Shaped',
    title: 'Mint & Champagne Acrylic Modular Kitchen',
    locality: 'Rajarhat, Chinar Park',
    area: '140 sq ft kitchen',
    finish: 'Mint Green & Champagne Acrylic + Black Galaxy Granite',
    lighting: 'Undulating wave warm-cove POP ceiling + recessed panel lights',
    specifications: [
      'IS:710 BWP marine plywood carcass with high-gloss acrylic shutters',
      'Dual-tier hydraulic lift-up frosted glass wall cabinets',
      'Black Galaxy granite countertop with stone-brick mosaic backsplash',
      'Matching geometric mint-and-sand flush kitchen door & overhead lofts',
    ],
    detailSummary:
      'Vibrant L-shaped modular kitchen engineered with lift-up glass cabinets, deep cutlery drawers, and an undulating wave false ceiling.',
    image: IMAGES.fb09MintKitchen,
    imageAlt: 'Mint green and champagne high-gloss L-shaped modular kitchen with lift-up glass cabinets and wave ceiling',
  },
  {
    id: 'p6',
    category: 'Kitchen',
    styleName: 'Fluted Oak & Olive',
    title: 'Olive Matte & Quartz Island Kitchen',
    locality: 'New Town, Action Area I',
    area: '155 sq ft kitchen',
    finish: 'Matte Olive Laminate, Fluted Oak & Veined Quartz',
    lighting: 'Warm under-cabinet LED strips + fluted glass pendant',
    specifications: [
      'IS:710 BWP waterproof lower units with Hettich soft-close drawers',
      'Tall built-in oven & microwave pantry column in fluted oak',
      'Veined white quartz countertop & seamless full-height backsplash',
      'Breakfast peninsula with woven cane bar stools',
    ],
    detailSummary:
      'Sunlit Indian modular kitchen combining matte olive base cabinets, fluted timber upper shutters, and built-in tall appliances.',
    image: IMAGES.modularKitchen,
    imageAlt: 'Bespoke olive and fluted oak modular kitchen with quartz counter in New Town Kolkata',
  },
  {
    id: 'p7',
    category: 'Bedroom',
    styleName: 'Master Sliding Wardrobe',
    title: 'Walnut & Brick-Accent Master Suite',
    locality: 'Garia, EM Bypass Extension',
    area: '185 sq ft bedroom',
    finish: 'Walnut Veneer, Cream Suede & Terracotta Brick Cladding',
    lighting: 'Arched warm POP cove ceiling + concealed split-AC soffit lighting',
    specifications: [
      'Floor-to-ceiling 2-door walnut & cream sliding wardrobe with overhead lofts',
      'Terracotta brick-textured ceiling & window-frame feature border',
      'Vertical paneled cream-and-walnut headboard with dual nightstands',
      'Integrated recessed split-AC housing and neutral Roman window shade',
    ],
    detailSummary:
      'Space-efficient master bedroom combining a two-tone walnut sliding wardrobe, upper loft storage, and warm brick-clad ceiling cove.',
    image: IMAGES.fb02WalnutBedroom,
    imageAlt: 'Master bedroom with walnut sliding wardrobe, arched POP ceiling, terracotta brick detail, and paneled headboard',
  },
  {
    id: 'p8',
    category: 'Bedroom',
    styleName: 'Arched Swing Wardrobe',
    title: 'Grey Oak & Arched-Inlay Swing Wardrobe',
    locality: 'Salt Lake, Sector V',
    area: '160 sq ft bedroom',
    finish: 'Smoked Grey Oak, Gloss White Arch & Teak Bands',
    lighting: 'Organic freeform warm-cove POP ceiling + spot washlights',
    specifications: [
      '4-door full-height swing wardrobe with matching 4-door upper lofts',
      'Seamless matching flush bedroom door with continuous arch & teak bands',
      'Matte-black extended vertical bar handles for effortless grip',
      'Coordinated grey arched wall silhouette accents & framed calligraphy art',
    ],
    detailSummary:
      'Architectural wardrobe wall integrating the bedroom door seamlessly into a smoked-oak and white arched laminate elevation.',
    image: IMAGES.fb04ArchWardrobe,
    imageAlt: 'Floor-to-ceiling grey oak and white arched swing wardrobe integrated with matching flush bedroom door',
  },
  {
    id: 'p9',
    category: 'Bedroom',
    styleName: 'Luxury Statement Suite',
    title: 'Burgundy Velvet & Marble-Inlay Suite',
    locality: 'Ballygunge, South Kolkata',
    area: '250 sq ft suite',
    finish: 'Burgundy Velvet, Veined Marble & Glossy Champagne Wardrobe',
    lighting: 'Concentric backlit heart wall + starlight dual-tone ceiling + vanity halo',
    specifications: [
      'Layered concentric backlit heart wall framing in velvet and veined marble',
      'Burgundy perimeter tray ceiling with pink/cyan indirect cove & pin-lights',
      'Full-wall glossy lofted wardrobe on left + floating round LED vanity on right',
      'Dual geometric backlit bedside frame lamps flanking upholstered bed',
    ],
    detailSummary:
      'Bespoke luxury master suite with dramatic backlit velvet-and-marble wall paneling, full-wall glossy wardrobes, and halo dressing mirror.',
    image: IMAGES.fb07BurgundySuite,
    imageAlt: 'Burgundy velvet and white marble backlit feature wall bedroom with glossy wardrobe and LED vanity mirror',
  },
  {
    id: 'p10',
    category: 'Bedroom',
    styleName: 'Timber Canopy Bedroom',
    title: 'Fluted Wood & Starlight Canopy Bedroom',
    locality: 'Howrah, Shibpur',
    area: '150 sq ft bedroom',
    finish: 'Dark Walnut Ring, Fluted Wood Pillars & Charcoal Tufted Leather',
    lighting: 'Blue starlight dome + hanging filigree pendants + curved wall sconces',
    specifications: [
      'Dual-ring walnut & gypsum false ceiling with backlit central dome',
      'Vertical fluted timber headboard pillars with curved flame wall sconces',
      'Tufted charcoal upholstered headboard & twin filigree bedside pendants',
      'Twin floating timber display shelves on adjacent accent wall',
    ],
    detailSummary:
      'Warm timber-clad bedroom anchored by fluted wood pillars, hanging brass filigree pendants, and a circular walnut ceiling canopy.',
    image: IMAGES.fb08WoodCanopyBedroom,
    imageAlt: 'Wood-paneled bedroom with circular walnut POP ceiling, blue central dome, filigree pendant lights, and tufted bed',
  },
  {
    id: 'p11',
    category: 'Bedroom',
    styleName: 'Amber Motif & 3D Lattice',
    title: 'Floral-Motif Loft Wardrobe & Lounge Suite',
    locality: 'New Town, Action Area III',
    area: '210 sq ft suite',
    finish: 'Burnt Amber & Cream CNC Motif Laminate + Timber Slats',
    lighting: 'Wood-beam ceiling coves + backlit 3D honeycomb sofa wall',
    specifications: [
      'Full-height 4-door wardrobe + 4-door loft with custom radial floral motif',
      'Backlit 3D geometric lattice wall panel behind compact 2-seater lounge sofa',
      'Horizontal slatted wood window wall treatment with pleated Roman shade',
      'Multi-zone ceiling combining recessed wood beams and a classic chandelier',
    ],
    detailSummary:
      'Multi-functional bedroom-cum-lounge featuring custom amber motif wardrobes, 3D backlit honeycomb wall art, and slatted timber cladding.',
    image: IMAGES.fb10AmberWardrobe,
    imageAlt: 'Amber and cream floral motif wardrobe bedroom with 3D backlit honeycomb wall, sofa corner, and wood-beam ceiling',
  },
  {
    id: 'p12',
    category: 'Bedroom',
    styleName: 'Sculpted POP Ceiling',
    title: 'Dual-Tone Tray Ceiling & Illuminated Alcove',
    locality: 'Rajarhat, Newtown Link',
    area: '130 sq ft room',
    finish: 'Matte Gypsum POP & Satin Wall Emulsion',
    lighting: 'Backlit central pink heart recess + cool blue perimeter cove + spot LEDs',
    specifications: [
      'Multi-tiered dropped gypsum tray ceiling with crisp stepped edges',
      'Central recessed motif glow housing a matte-black 3-blade ceiling fan',
      'Continuous cool-blue perimeter cove wrapping down onto the feature wall',
      'Illuminated recessed rectangular wall niche ready for artwork or mandir',
    ],
    detailSummary:
      'Custom POP ceiling and architectural wall-niche installation engineered with dual-colour indirect LED channels.',
    image: IMAGES.fb01CeilingHeart,
    imageAlt: 'Multi-tier POP false ceiling with backlit central heart recess, blue perimeter cove lighting, and recessed wall niche',
  },
  {
    id: 'p13',
    category: 'Full Interior',
    styleName: 'Luxury Heritage',
    title: 'Ballygunge Arched Foyer & Lounge',
    locality: 'Ballygunge, Kolkata',
    area: '2,680 sq ft',
    finish: 'Terrazzo Inlay & Carved Burma Teak',
    lighting: 'Hammered brass table lamp + natural arched daylight',
    specifications: [
      'Restored arched timber windows with wooden louvered shutters',
      'Polished inlay terrazzo flooring paired with hand-carved teak console',
      'Kantha-stitched cushions on woven rattan armchair',
      'Breathable textured lime-wash walls resistant to coastal humidity',
    ],
    detailSummary:
      'Respectful Ballygunge heritage renovation uniting terrazzo floors, hand-carved Burma teak, and sunlit rattan lounge seating.',
    image: IMAGES.ballygungeFoyer,
    imageAlt: 'Luxury heritage foyer with terrazzo floor and brass lamp in Ballygunge',
  },
  {
    id: 'p14',
    category: 'Full Interior',
    styleName: 'Dining & Pooja Mandir',
    title: 'Backlit CNC Jaali Mandir & Dining Suite',
    locality: 'Behala, South Kolkata',
    area: '290 sq ft dining',
    finish: 'Teak CNC Jaali, Fluted Glass & Grey Marble',
    lighting: 'Warm 2700K backlit mandir jaali + brass sputnik chandelier',
    specifications: [
      'Wall-mounted teakwood pooja unit with backlit CNC lattice screen',
      'Concealed diya drawer & quartz heat-safe prayer shelf',
      '4-door fluted-glass backlit crockery cabinet along dining wall',
      '6-seater veined grey marble dining table with solid teak chairs',
    ],
    detailSummary:
      'Warm Indian dining room anchored by a floating CNC jaali pooja mandir and illuminated fluted-glass crockery storage.',
    image: IMAGES.poojaDining,
    imageAlt: 'Dining and backlit pooja unit living zone in Kolkata',
  },
];

export const KOLKATA_LOCALITIES: LocalityItem[] = [
  {
    slug: 'salt-lake',
    name: 'Salt Lake',
    zone: 'East Kolkata (Bidhannagar)',
    projectsCompleted: 94,
    rating: '4.9',
    landmarks: 'City Centre I, Sector I–V, Karunamoyee',
    typicalHomes: 'Independent Kothi Houses & 3–4 BHK Co-operative Flats',
    designFocus: 'Moisture-proofing older ground floors, modular wardrobes, and sunny veranda lounges.',
    startingBudget: '₹4.2 Lakhs',
    image: IMAGES.masterBedroom,
    highlights: [
      'Dedicated team 10 minutes from Sector V Experience Centre',
      'Expertise in independent house renovations & vertical extensions',
      'Termite-shielded BWP marine plywood standard on all ground floors',
    ],
  },
  {
    slug: 'new-town',
    name: 'New Town',
    zone: 'Northeast Growth Corridor',
    projectsCompleted: 112,
    rating: '4.9',
    landmarks: 'Action Area I, II & III, Eco Park, DLF & Tata Avenida',
    typicalHomes: 'Modern 2 BHK, 3 BHK & 4 BHK Gated High-Rises',
    designFocus: 'Sleek modular kitchens, acoustic balcony sliders, and space-smart home offices.',
    startingBudget: '₹3.6 Lakhs',
    image: IMAGES.modularKitchen,
    highlights: [
      'Pre-mapped floor plans for 35+ New Town residential townships',
      'Hassle-free society work-permit and service lift coordination',
      '45-day guaranteed turnkey delivery before Griha Pravesh',
    ],
  },
  {
    slug: 'rajarhat',
    name: 'Rajarhat',
    zone: 'Northeast Kolkata',
    projectsCompleted: 68,
    rating: '4.8',
    landmarks: 'Chinar Park, City Centre II, Vedic Village Belt',
    typicalHomes: 'Compact 2–3 BHK Apartments & Weekend Villas',
    designFocus: 'Value-driven turnkey packages, floor-to-ceiling loft storage, and backlit pooja units.',
    startingBudget: '₹3.5 Lakhs',
    image: IMAGES.poojaDining,
    highlights: [
      'Optimized storage packages for 950–1,350 sq ft flats',
      'Budget-transparent itemized BOQ with zero surprises',
      'Dedicated site engineer inspections thrice a week',
    ],
  },
  {
    slug: 'ballygunge',
    name: 'Ballygunge',
    zone: 'South-Central Kolkata',
    projectsCompleted: 76,
    rating: '5.0',
    landmarks: 'Gariahat, Ballygunge Place, Dover Lane, Loudon Street',
    typicalHomes: 'Heritage Bungalows & Luxury 3–5 BHK Residences',
    designFocus: 'Blending Burma teak heritage woodwork, terrazzo floors, and modern concealed HVAC.',
    startingBudget: '₹8.5 Lakhs',
    image: IMAGES.ballygungeFoyer,
    highlights: [
      'Dedicated South Kolkata consultation & site measurement team',
      'Master craftsmen skilled in traditional cane, brass, and lime plaster',
      'Bespoke Italian marble & heritage restoration specialists',
    ],
  },
  {
    slug: 'kasba',
    name: 'Kasba',
    zone: 'EM Bypass South',
    projectsCompleted: 54,
    rating: '4.9',
    landmarks: 'Acropolis Mall, Ruby Crossing, Urbana & Rajdanga',
    typicalHomes: 'EM Bypass Luxury Towers & Mid-Rise Apartments',
    designFocus: 'Heat-reflective window shutters, cross-ventilated living rooms, and contemporary dining.',
    startingBudget: '₹4.0 Lakhs',
    image: IMAGES.heroLiving,
    highlights: [
      'Extensive portfolio in Urbana, South City & Ruby corridor towers',
      'Anti-glare west-facing balcony louver and curtain solutions',
      'Factory-finished wardrobes installed with minimal site dust',
    ],
  },
  {
    slug: 'behala',
    name: 'Behala',
    zone: 'Southwest Kolkata',
    projectsCompleted: 46,
    rating: '4.8',
    landmarks: 'Parnasree, Behala Chowrasta, Diamond Harbour Road',
    typicalHomes: '2–3 BHK Family Apartments & Independent Houses',
    designFocus: 'Durable family kitchens, senior-friendly parents rooms, and budget-smart full homes.',
    startingBudget: '₹3.5 Lakhs',
    image: IMAGES.poojaDining,
    highlights: [
      'High-durability BWP kitchens designed for joint-family cooking',
      'Smart space planning for narrow corridors and compact bedrooms',
      'Transparent milestone payment schedule with zero hidden fees',
    ],
  },
  {
    slug: 'howrah',
    name: 'Howrah',
    zone: 'West Bank / Shibpur',
    projectsCompleted: 32,
    rating: '4.8',
    landmarks: 'Shibpur, Avani Riverside, Shalimar, Mandirtala',
    typicalHomes: 'Riverside High-Rises & Ancestral Family Homes',
    designFocus: 'River-humidity resistant cabinetry, airy living rooms, and Vaastu-aligned pooja rooms.',
    startingBudget: '₹3.8 Lakhs',
    image: IMAGES.modularKitchen,
    highlights: [
      'Marine-grade BWP plywood to counter Hooghly riverside humidity',
      'Seamless material transport and dedicated site supervision',
      'Custom brass and wood heritage accents for family homes',
    ],
  },
  {
    slug: 'garia',
    name: 'Garia',
    zone: 'South Kolkata Corridor',
    projectsCompleted: 38,
    rating: '4.8',
    landmarks: 'Narendrapur, Kamalgazi, Patuli, EM Bypass Extension',
    typicalHomes: 'New 2 & 3 BHK Gated Complexes along Metro Corridor',
    designFocus: 'First-time homebuyer turnkey packages with modular kitchens and sliding wardrobes.',
    startingBudget: '₹3.5 Lakhs',
    image: IMAGES.masterBedroom,
    highlights: [
      'Value-engineered 2 BHK & 3 BHK packages starting ₹3.5 Lakhs',
      'Fast 40–45 day handover synced with metro-corridor possessions',
      '10-year warranty on all factory-made modular units',
    ],
  },
];

export const EXPERIENCE_CENTRES: ExperienceCentre[] = [
  {
    id: 'mahir-studio',
    name: 'Mahir Interior — Experience Centre & Design Studio',
    shortName: 'Mahir Interior Studio (Bagnan, Howrah)',
    address: "Station Road, near St. Xavier's School, Bagnan, Howrah, West Bengal 711303",
    phone: '+91 6291 575 484',
    hours: 'Mon–Sun: 10:00 AM – 9:00 PM',
    specialties: [
      'Full-scale Modular Kitchen & Wardrobe Displays',
      'BWP Marine Ply, Veneer, Quartz & Hardware Material Library',
      '1-on-1 Floor-Plan Consultation & 3D Walkthrough',
    ],
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Station%20Road%20near%20St%20Xaviers%20School%20Bagnan%20Howrah%20711303&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://share.google/xXWHEadkt5otbOIsP',
    image: IMAGES.experienceCentre,
    imageAlt: 'Mahir Interior Experience Centre and residential design studio',
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    name: 'Anirban & Moumita Chatterjee',
    locality: 'New Town, Action Area II',
    propertyType: '3 BHK Apartment (1,620 sq ft)',
    rating: 5,
    date: 'October 2026',
    quote:
      'Our Action Area II flat had a tight galley kitchen and low natural light in the dining area. Mahir Interior redesigned the partition with fluted oak slats and delivered our entire 3 BHK in 46 days without a single rupee above the signed BOQ.',
    outcome: 'Delivered 2 days ahead of Griha Pravesh',
  },
  {
    id: 'r2',
    name: 'Dr. Subhajit Sen',
    locality: 'Ballygunge Place',
    propertyType: '4 BHK Heritage Flat (2,680 sq ft)',
    rating: 5,
    date: 'September 2026',
    quote:
      'Finding a team in Kolkata that respects old Burma teak doors while installing concealed AC ducting and a modern modular kitchen is rare. Their Ballygunge studio architects understood our family aesthetic on day one.',
    outcome: 'Full restoration + modern kitchen upgrade',
  },
  {
    id: 'r3',
    name: 'Rituparna & Debashis Ghosh',
    locality: 'Salt Lake, Sector II',
    propertyType: '3 BHK Independent Floor',
    rating: 5,
    date: 'August 2026',
    quote:
      'After two monsoon seasons, our previous carpenter-made kitchen had swollen edges. Mahir Interior rebuilt it with IS:710 BWP marine ply and Hettich soft-close channels—still glides effortlessly and looks brand new.',
    outcome: '100% moisture-proof kitchen rebuild',
  },
  {
    id: 'r4',
    name: 'Saurav Banerjee',
    locality: 'Kasba, EM Bypass',
    propertyType: '3 BHK High-Rise',
    rating: 5,
    date: 'July 2026',
    quote:
      'Because we live outside Kolkata, weekly WhatsApp video walkthroughs from our site supervisor kept us completely stress-free. The 3D renders matched the finished living room down to the brass pendant lamps.',
    outcome: 'Managed remotely from Bengaluru',
  },
  {
    id: 'r5',
    name: 'Poulomi & Kaushik Roy',
    locality: 'Behala, Parnasree',
    propertyType: '2 BHK Compact Flat (980 sq ft)',
    rating: 5,
    date: 'June 2026',
    quote:
      'We had a strict budget under ₹6 Lakhs and needed maximum storage for our parents and daughter. Their sliding wardrobes and wall-mounted pooja unit saved so much floor space.',
    outcome: 'Completed within ₹5.8 Lakhs fixed budget',
  },
  {
    id: 'r6',
    name: 'Indrani Mukherjee',
    locality: 'Rajarhat, Chinar Park',
    propertyType: '3 BHK Apartment',
    rating: 5,
    date: 'May 2026',
    quote:
      'From visiting the Salt Lake Experience Centre to touching real veneer and quartz slabs, everything felt transparent. Zero hidden charges and genuine craftsmanship.',
    outcome: '45-day turnkey handover',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'wallpaper-trends-kolkata-humid-homes',
    title: '2026 Wallpaper Trends Built for Kolkata’s Humid Climate',
    category: 'Walls & Finishes',
    readTime: '4 min read',
    publishedDate: 'November 2026',
    author: 'Rhea Sen, Senior Material Stylist',
    excerpt:
      'Discover breathable non-woven vinyls, botanical Bengal motifs, and textured grasscloth alternatives that resist monsoon peeling.',
    image: IMAGES.ballygungeFoyer,
    imageAlt: 'Textured heritage wall finish and artwork in a Kolkata residence',
    sections: [
      {
        heading: 'Why Standard Paper Wallpapers Fail During Kolkata Monsoons',
        body: 'Between June and September, relative humidity in Kolkata routinely exceeds 85%. Traditional cellulose-backed wallpapers trap wall moisture, leading to bubbling seams and corner lift. Always specify non-woven breathable backing or heavy-duty commercial vinyl rated for tropical interiors.',
      },
      {
        heading: 'Botanical & Kantha-Inspired Subtle Prints',
        body: 'Homeowners in Ballygunge and Salt Lake are shifting away from loud geometric prints toward muted terracotta, sage, and warm ochre botanicals that echo Santiniketan textile craft without overwhelming compact living rooms.',
      },
      {
        heading: 'Wall Preparation Checklist Before Installation',
        body: 'Before pasting any accent wall, test moisture levels with a damp meter, apply two coats of anti-fungal damp-block primer, and avoid placing wallpaper directly on exterior west-facing monsoon walls without waterproofing.',
      },
    ],
  },
  {
    slug: 'dining-table-size-guide-kolkata-apartments',
    title: 'The Complete Dining Table Size Guide for Urban Kolkata Flats',
    category: 'Space Planning',
    readTime: '5 min read',
    publishedDate: 'October 2026',
    author: 'Arjun Bose, Lead Interior Architect',
    excerpt:
      'Exact clearances, 4-seater vs 6-seater dimensions, and crockery placement rules so your dining zone never feels cramped.',
    image: IMAGES.poojaDining,
    imageAlt: 'Six-seater marble dining room with fluted crockery cabinet',
    sections: [
      {
        heading: 'The Golden 36-Inch Clearance Rule',
        body: 'No matter how sculptural your dining table is, leave at least 36 inches between the table edge and adjacent walls or crockery units. This allows someone to pull out a chair and another person to walk behind comfortably.',
      },
      {
        heading: 'Choosing Between 4-Seater, 6-Seater & Extendable Tops',
        body: 'For a 9x10 ft dining bay common in New Town 2 BHKs, a 48x32 inch 4-seater or bench-pair layout works best. For 3 BHK flats above 1,400 sq ft, a 66x36 inch 6-seater stone-top table anchors Sunday family meals effortlessly.',
      },
    ],
  },
  {
    slug: 'false-ceiling-pop-lighting-ideas',
    title: 'False Ceiling & POP Ideas That Keep Ceiling Height Airy',
    category: 'Lighting & Ceilings',
    readTime: '4 min read',
    publishedDate: 'October 2026',
    author: 'Subhankar Das, Lighting Specialist',
    excerpt:
      'Perimeter cove ceilings, recessed warm LEDs, and wood-beam accents designed for standard 9.5 ft Kolkata apartment slabs.',
    image: IMAGES.heroLiving,
    imageAlt: 'Warm ceiling wood beams and cove lighting in a Kolkata living room',
    sections: [
      {
        heading: 'Avoid Full-Drop Heavy POP Ceilings',
        body: 'Most modern Kolkata apartments feature a 9.5 to 10-foot slab height. Dropping the entire ceiling by 8 inches makes rooms feel claustrophobic. Instead, use a 4-inch peripheral floating border to house warm 3000K LED strip coves.',
      },
      {
        heading: 'Layering Ceiling Fans With Pendant Lamps',
        body: 'Kolkata weather demands reliable ceiling fans. Keep at least 24 inches of clearance between fan blade tips and recessed spotlights to prevent distracting strobe shadows across your living room walls.',
      },
    ],
  },
  {
    slug: 'monochrome-palettes-warm-wood-kolkata',
    title: 'Soft Monochrome Palettes Paired With Warm Burma Teak',
    category: 'Colour & Mood',
    readTime: '3 min read',
    publishedDate: 'September 2026',
    author: 'Rhea Sen, Senior Material Stylist',
    excerpt:
      'How off-white, charcoal, and warm brass lift natural teakwood without turning your apartment sterile or cold.',
    image: IMAGES.masterBedroom,
    imageAlt: 'Warm walnut and neutral monochrome master bedroom suite',
    sections: [
      {
        heading: 'Why Stark Pure White Feels Harsh in Tropical Sunlight',
        body: 'Kolkata afternoon light carries intense warmth. Pure hospital-white walls can create harsh glare; warm off-whites like ivory, alabaster, and bone calm the eye and harmonize naturally with teak and cane.',
      },
      {
        heading: 'Adding Depth With Charcoal & Antique Brass',
        body: 'Ground neutral rooms using matte charcoal window frames or TV trims alongside brushed brass cabinet pulls and warm 2700K wall sconces.',
      },
    ],
  },
  {
    slug: 'small-bedroom-storage-ideas-kolkata',
    title: '7 Smart Small-Bedroom Ideas for Compact 2 BHK Flats',
    category: 'Compact Living',
    readTime: '5 min read',
    publishedDate: 'August 2026',
    author: 'Arjun Bose, Lead Interior Architect',
    excerpt:
      'Hydraulic beds, sliding mirror wardrobes, and corner study units that unlock 40% more usable floor area.',
    image: IMAGES.masterBedroom,
    imageAlt: 'Space-saving sliding wardrobe and recessed storage bedroom',
    sections: [
      {
        heading: 'Switch to Top-Hung Sliding Wardrobes',
        body: 'In a 10x11 ft bedroom, hinged wardrobe doors eat up precious walking clearance beside the bed. A flush sliding wardrobe with a full-length mirror visually doubles the sense of depth.',
      },
      {
        heading: 'Float Your Nightstands & Vanity',
        body: 'Wall-mounted floating bedside drawers reveal continuous flooring underneath, making compact rooms appear wider and simplifying daily sweeping.',
      },
    ],
  },
  {
    slug: 'bathroom-design-anti-skid-materials',
    title: 'Modern Bathroom Design: Anti-Skid Tiles & Dry-Wet Zoning',
    category: 'Bath & Utility',
    readTime: '4 min read',
    publishedDate: 'August 2026',
    author: 'Ananya Chatterjee, Technical Lead',
    excerpt:
      'Practical waterproofing, glass shower partitions, and floating vanity cabinets engineered for multi-generational homes.',
    image: IMAGES.experienceCentre,
    imageAlt: 'Stone marble and moisture-resistant vanity samples at Mahir Interior studio',
    sections: [
      {
        heading: 'Dry-Wet Separation With Toughened Glass',
        body: 'Installing a frameless 10mm toughened glass partition keeps the WC and vanity zone bone-dry after showers, preventing damp stains on wooden vanity doors.',
      },
      {
        heading: 'HDHMR vs PVC for Under-Sink Vanities',
        body: 'Always insist on marine-grade BWP plywood or high-density PVC boards for bathroom vanities paired with matte R10 anti-skid porcelain tiles.',
      },
    ],
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What interior packages and pricing options do you offer in Kolkata?',
    answer:
      'We offer three transparent tiers—Essential (laminate finishes, BWR/BWP ply), Signature (fluted laminates, acrylic kitchens, soft-close German hardware), and Bespoke Heritage (Burma teak veneers, PU paint, CNC jaali, Italian stone). Every project includes a line-by-line itemized BOQ with zero hidden charges.',
  },
  {
    question: 'What are the best space-saving ideas for small Kolkata flats?',
    answer:
      'For compact 2 BHK apartments in Behala, Rajarhat, or Garia, we recommend top-hung sliding wardrobes, floor-to-ceiling loft cabinets, hydraulic storage beds, wall-mounted floating TV/pooja units, and folding dining-cum-study desks to preserve clear walkways.',
  },
  {
    question: 'Which interior services does Mahir Interior offer?',
    answer:
      'We handle end-to-end residential interiors: modular kitchens (L, U, Parallel, Island, Straight), wardrobes, living and dining rooms, bedrooms, pooja units, false ceilings, electricals, painting, custom furniture, and heritage home restorations across Greater Kolkata.',
  },
  {
    question: 'Do I need to have a design idea ready before contacting you?',
    answer:
      'Not at all. Just share your floor plan (or locality and BHK size) during your free consultation. Our designers walk you through reference styles, material samples, and tailored 3D concepts suited to your lifestyle and budget.',
  },
  {
    question: 'How do I choose the right interior designer near me in Kolkata?',
    answer:
      'Look for an established local experience centre where you can inspect real plywood, laminate, and hardware quality—plus verified Kolkata project completions, fixed-price itemized quotes, an in-house execution team, and a written 10-year modular warranty.',
  },
  {
    question: 'How much does 2 BHK, 3 BHK, or 4 BHK interior design cost in Kolkata?',
    answer:
      'In Kolkata, modular essentials for a 2 BHK start from ₹3.5 Lakhs (full turnkey from ₹5.5 Lakhs). A complete 3 BHK typically ranges from ₹5.2 Lakhs to ₹11.5 Lakhs depending on finishes, while luxury 4 BHK and villa interiors start from ₹7.8 Lakhs upwards.',
  },
];

export const ADVANTAGES_LIST = [
  {
    title: 'Function Meets Finesse',
    description: 'Every inch is measured around real Bengali cooking habits, joint-family hosting, and effortless daily storage.',
  },
  {
    title: 'Customised Around You',
    description: 'No cookie-cutter templates—finishes, ergonomics, and colour palettes are tailored to your family’s routines.',
  },
  {
    title: 'Smart Space Use',
    description: 'Concealed lofts, corner kitchen carousels, and sliding shutters reclaim up to 30% extra usable room area.',
  },
  {
    title: 'Quality That Lasts',
    description: 'IS:710 BWP marine ply, Hettich/Blum hardware, and machine-pressed edge-banding backed by a 10-year warranty.',
  },
  {
    title: 'End-to-End Service',
    description: 'One accountable project team manages 3D design, civil work, carpentry, lighting, painting, and final deep-cleaning.',
  },
  {
    title: 'Adds Value to Your Home',
    description: 'Architectural finishes and certified modular craftsmanship elevate both daily comfort and long-term property resale value.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Recognised Craftsmanship',
    description: 'Trusted by 450+ Kolkata families with a 4.9/5 average client rating across South, East, and North Kolkata.',
  },
  {
    title: 'Expert Local Team',
    description: 'In-house architects and Bengal’s finest woodworkers who understand local building norms and climate.',
  },
  {
    title: 'Factory Quality Assured',
    description: 'German CNC cutting and zero-bubble PUR edge-banding prevent moisture peeling during humid monsoons.',
  },
  {
    title: 'Timely 45-Day Delivery',
    description: 'Milestone-tracked schedules with weekly photo/video reports so your Griha Pravesh stays right on date.',
  },
  {
    title: 'Dedicated Design Studio',
    description: 'Visit our Experience Centre on Station Road, Bagnan seven days a week to inspect real veneers, quartz, and fittings.',
  },
  {
    title: 'Seamless Post-Handover Care',
    description: 'Dedicated after-sales support desk for hinge tuning, warranty service, and future home additions.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Friendly Consultation',
    description: 'Meet our senior designer at home or our studio with your floor plan to align on needs, timeline, and budget.',
  },
  {
    step: '02',
    title: 'Concept Building',
    description: 'Receive space-planned 2D layouts, mood boards, and tactile wood, stone, and fabric selections.',
  },
  {
    step: '03',
    title: '3D Visualisation',
    description: 'Walk through photorealistic room-by-room 3D renders and lock in your exact fixed-price BOQ.',
  },
  {
    step: '04',
    title: 'Installation & Detailing',
    description: 'Precision factory manufacturing followed by supervised site installation, lighting, and custom finishes.',
  },
  {
    step: '05',
    title: 'Final Checks & Handover',
    description: 'A 48-point quality inspection, deep sanitization clean, and key handover with your 10-year warranty certificate.',
  },
];

export const SEO_CONTENT_BLOCKS = [
  {
    heading: 'How Kolkata Interior Designers Solve Local Architectural Challenges',
    body: 'Designing residences in Kolkata requires deep familiarity with the city’s unique climate and building heritage. Long, narrow corridors in older North Kolkata and Ballygunge houses often block daylight; we counter this with fluted glass partitions, reflective warm off-white walls, and recessed cove lighting. Along the Hooghly belt and high-rise corridors in New Town or Kasba, five months of intense monsoon humidity demand IS:710 Boiling Water Proof (BWP) marine plywood and PUR edge-banding so kitchen carcasses never swell. Meanwhile, beloved Kolkata balconies and verandas are transformed with breathable teakwood louvers, weather-resistant rattan seating, and anti-skid terracotta or stone tiles—preserving natural cross-breeze while blocking afternoon glare.',
  },
  {
    heading: 'Planning Your Home Makeover in Kolkata Without Stress',
    body: 'A successful residential renovation starts well before carpentry arrives on site. Begin by auditing how every family member uses each room across weekdays and festive gatherings like Durga Puja or family anniversaries. Once your floor plan is measured digitally, lock down concealed electrical points, split-AC copper piping, and false ceiling heights before ordering modular kitchens or wardrobes. With Mahir Interior, your entire journey is mapped into transparent phases: concept sign-off, 3D visualization, factory fabrication, and supervised site installation. Having a single project lead eliminates the delays and cost escalations common when juggling independent carpenters, electricians, and painters.',
  },
  {
    heading: 'Blending Modern Minimalism With Bengali Cultural Elements',
    body: 'Kolkata homes carry a distinct warmth—bookshelves lined with literature, handwoven textiles, heirloom brass lamps, and serene prayer corners. Rather than erasing heritage in favour of cold showroom minimalism, our designers weave subtle cultural touches into clean contemporary layouts. Think recessed Burma teak niches for Jamini Roy or Bikash Bhattacharjee prints, handcrafted cane headboards paired with sleek matte-finished sliding wardrobes, or backlit CNC wooden jaali pooja mandirs tucked gracefully beside modern stone dining tables. The result feels authentically rooted in Bengal while delivering the effortless functionality of a modern urban home.',
  },
  {
    heading: 'Transforming Compact Apartments Across New Town, Behala & Garia',
    body: 'Modern 2 BHK and 3 BHK flats often balance generous living areas against compact bedrooms and narrow kitchens. Smart interior architecture unlocks hidden cubic footage without crowding floor space. Top-hung sliding wardrobes eliminate door-swing clearance; floor-to-ceiling lofts keep seasonal quilts and suitcases neatly out of sight; and hydraulic storage beds add the equivalent of an extra closet inside every bedroom. In compact living-cum-dining rooms, wall-mounted floating TV consoles and sleek breakfast counters keep sightlines open from entrance foyer to balcony, making 950 sq ft apartments feel noticeably wider and calmer.',
  },
  {
    heading: 'Interior Design Cost Guide for 2 BHK, 3 BHK & 4 BHK Homes in Kolkata',
    body: 'Understanding realistic interior budgets helps you plan confidently. In Kolkata, essential modular interiors (kitchen, wardrobes, TV unit, and foyer) start from ₹3.5 Lakhs for a 2 BHK apartment, while full turnkey execution with false ceiling and painting starts from ₹5.5 Lakhs. For a spacious 3 BHK residence, curated packages start from ₹5.2 Lakhs for modular woodwork and ₹8.5 Lakhs for complete turnkey styling. Larger 4 BHK homes and independent villas—incorporating custom veneer paneling, walk-in closets, and bespoke stone work—typically start from ₹7.8 Lakhs for modular essentials and ₹14.5 Lakhs+ for full architectural execution.',
  },
];
