import { DonationPost } from "../types/donation";

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  role: string;
  contribution: string;
  quote: string;
  avatar: string;
}

export interface GallerySlide {
  id: string;
  title: string;
  region: string;
  caption: string;
  image: string;
}

export interface ReliefCorridor {
  id: string;
  region: string;
  incident: string;
  status: "Active Dispatch" | "Rapid Staging" | "Supply Bridge";
  householdsReached: number;
  leadTimeHours: number;
  priorityItems: string;
}

export interface VolunteerRole {
  id: string;
  title: string;
  unit: string;
  commitment: string;
  summary: string;
}

export const FALLBACK_IMAGE = "/images/relief-fallback.svg";

/**
 * Curated relief photography presets for quick selection when creating new campaigns.
 */
export const CURATED_RELIEF_IMAGES = [
  {
    label: "Food Rations & Grain",
    url: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "Emergency Shelter Tents",
    url: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "Field Medical Triage",
    url: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "Clean Water Distribution",
    url: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "Blankets & Clothing",
    url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "Community Sanitation Kits",
    url: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=80"
  }
];

/**
 * Top 6 static donor testimonials displayed in the home page slider.
 */
export const TOP_DONOR_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Farhana Kabir",
    location: "Dhaka, Bangladesh",
    role: "Monthly Relief Donor",
    contribution: "$1,450 contributed across 4 flood drives",
    quote:
      "Every parcel receipt showed the exact boat manifest and district drop point. Knowing our family contribution reached Sunamganj within 36 hours made all the difference.",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "test-2",
    name: "Dr. Daniel Mensah",
    location: "Accra, Ghana",
    role: "Community Clinic Partner",
    contribution: "$3,200 funded for trauma medical kits",
    quote:
      "HarborAid eliminates guesswork during acute post-cyclone triage. Their medical supply lists match what field nurses actually request on day two.",
    avatar:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "test-3",
    name: "Meera Subramanian",
    location: "Chennai, India",
    role: "Civic Volunteer Lead",
    contribution: "$2,100 raised with neighborhood drive",
    quote:
      "We pooled office funds for gravity water filters after monsoon embankments broke. Watching the category allocation dashboard update in real time kept everyone engaged.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "test-4",
    name: "Tomasz Kowalski",
    location: "Gdansk, Poland",
    role: "Logistics Engineer",
    contribution: "$1,800 funded for solar camp stations",
    quote:
      "Power loss slows down every relief shelter. Funding portable solar arrays through HarborAid gave three coastal clinics steady refrigeration for vaccines.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "test-5",
    name: "Amina Al-Mansoor",
    location: "Amman, Jordan",
    role: "Humanitarian Sponsor",
    contribution: "$2,900 directed to thermal tents",
    quote:
      "Clear categorization and concise campaign briefs make it easy to decide where urgent capital is needed most without wading through marketing noise.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "test-6",
    name: "Kenji Takahashi",
    location: "Sendai, Japan",
    role: "Preparedness Advisor",
    contribution: "$4,000 contributed to hygiene & water packs",
    quote:
      "After an earthquake, clean water and sanitation protect more lives than almost anything else in week one. HarborAid keeps those essentials front and center.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
  }
];

/**
 * Gallery carousel slides documenting transparent relief delivery and fieldwork.
 */
export const HUMANITARIAN_GALLERY: GallerySlide[] = [
  {
    id: "gal-1",
    title: "Riverboat Dry Ration Dispatch",
    region: "Sylhet & Sunamganj Basin",
    caption:
      "Local boat crews loading waterproof 15 kg dry ration sacks at dawn for submerged island villages.",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1400&q=80"
  },
  {
    id: "gal-2",
    title: "Mobile Triage Tent Assembly",
    region: "Cox's Bazar Coastal Corridor",
    caption:
      "Field paramedics setting up wind-braced shelter units and sterile dressing tables six hours after storm landfall.",
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1400&q=80"
  },
  {
    id: "gal-3",
    title: "Gravity Filtration Handover",
    region: "Khulna Delta Communities",
    caption:
      "Clean water engineers testing ceramic candle filtration output alongside local school committee members.",
    image:
      "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1400&q=80"
  },
  {
    id: "gal-4",
    title: "Community Packing Warehouse",
    region: "Chattogram Staging Hub",
    caption:
      "Volunteers auditing dignity kits, blankets, and infant nutrition packs prior to regional truck departure.",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1400&q=80"
  },
  {
    id: "gal-5",
    title: "Solar Micro-Grid Lighting Setup",
    region: "Northern Highland Camps",
    caption:
      "Technicians installing 400W portable solar batteries to keep maternity wards and emergency radios lit overnight.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80"
  }
];

/**
 * Unique Section 1 data: Active Field Corridors and Rapid Response Readiness.
 */
export const RELIEF_CORRIDORS: ReliefCorridor[] = [
  {
    id: "cor-1",
    region: "Northeast River Basin",
    incident: "Flash Monsoon Flooding",
    status: "Active Dispatch",
    householdsReached: 3420,
    leadTimeHours: 18,
    priorityItems: "Dry rations, chlorine tablets, shallow-draft boats"
  },
  {
    id: "cor-2",
    region: "Southern Cyclone Belt",
    incident: "Post-Storm Wind Damage",
    status: "Active Dispatch",
    householdsReached: 2180,
    leadTimeHours: 24,
    priorityItems: "Thermal family tents, solar stations, trauma kits"
  },
  {
    id: "cor-3",
    region: "Eastern Foothill Ridge",
    incident: "Landslide Road Cutoffs",
    status: "Rapid Staging",
    householdsReached: 1290,
    leadTimeHours: 30,
    priorityItems: "Fleece blankets, infant formula, water jerrycans"
  },
  {
    id: "cor-4",
    region: "Western Delta Islands",
    incident: "Salinity Intrusion",
    status: "Supply Bridge",
    householdsReached: 1860,
    leadTimeHours: 22,
    priorityItems: "Gravity water towers, hygiene dignity packs"
  }
];

/**
 * Unique Section 2 data: Volunteer and Supply Dispatch Network roles.
 */
export const VOLUNTEER_ROLES: VolunteerRole[] = [
  {
    id: "vol-1",
    title: "Warehouse Inventory Auditor",
    unit: "Staging Logistics",
    commitment: "Weekend shifts, 4 hours",
    summary:
      "Verify expiry dates on medical kits, seal waterproof food sacks, and log batch barcodes before dispatch."
  },
  {
    id: "vol-2",
    title: "Community Health Liaison",
    unit: "Field Medical Support",
    commitment: "On-call 48-hour roster",
    summary:
      "Coordinate with rural clinic nurses to report urgent shortages of ORS, antibiotics, and maternal supplies."
  },
  {
    id: "vol-3",
    title: "Clean Water Testing Aide",
    unit: "WASH Response",
    commitment: "2 days per deployment",
    summary:
      "Run turbidity and chlorine residual checks at evacuation shelters and train camp volunteers on filter upkeep."
  }
];

/**
 * Client-side fallback seed list used only when the backend API is unreachable.
 */
export const FALLBACK_DONATIONS: DonationPost[] = [
  {
    _id: "don-001",
    title: "Emergency Dry Ration Packs for Coastal Flood Families",
    category: "Food",
    amount: 4850,
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80",
    description:
      "Each family ration pack contains 15 kg of fortified rice, red lentils, iodized salt, cooking oil, and high-energy biscuits designed to sustain a household of five for fourteen days in flood-affected coastal districts. All packs are sealed in waterproof poly-liners for safe boat distribution."
  },
  {
    _id: "don-002",
    title: "All-Weather Thermal Family Tents and Ground Tarps",
    category: "Shelter",
    amount: 8400,
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=80",
    description:
      "Reinforced UV-stabilized canvas tents engineered for high-wind coastal plains and monsoon rains. Each shelter unit accommodates up to six people with insulated floor mats, storm guy-lines, and solar lantern hanging hooks for displaced households awaiting home reconstruction."
  },
  {
    _id: "don-003",
    title: "Trauma First Aid and Field Triage Medical Kits",
    category: "Medical",
    amount: 6200,
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80",
    description:
      "Standardized field medical chests packed with sterile wound dressings, oral rehydration salts, antiseptics, splints, blood pressure cuffs, and emergency antibiotics. Distributed directly to mobile clinics operating in isolated river islands and hillside relief camps."
  },
  {
    _id: "don-004",
    title: "Portable Gravity Water Filtration Towers",
    category: "Clean Water",
    amount: 5300,
    image:
      "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1200&q=80",
    description:
      "Community-scale ceramic and activated-carbon filtration units capable of purifying 1,200 liters of turbid surface water daily without electricity. Prevents waterborne outbreaks of cholera and acute diarrhea across crowded temporary shelters."
  },
  {
    _id: "don-005",
    title: "Insulated Blankets and Monsoon Rainwear Bundles",
    category: "Clothing",
    amount: 3900,
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
    description:
      "Heavyweight fleece thermal blankets, waterproof hooded ponchos, and quick-dry cotton garments sized for adults, seniors, and school-aged children. Packed in vacuum-compressed bales for rapid helicopter and truck dispatch."
  },
  {
    _id: "don-006",
    title: "Dignity and Post-Flood Sanitation Hygiene Kits",
    category: "Hygiene",
    amount: 3150,
    image:
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=80",
    description:
      "Essential personal care packs containing biodegradable soap, menstrual hygiene pads, water-purifying chlorine tablets, toothbrushes, towels, and mosquito repellent for women and children living in temporary evacuation centers."
  },
  {
    _id: "don-007",
    title: "Infant Nutrition Formula and Maternal Care Parcels",
    category: "Food",
    amount: 4100,
    image:
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80",
    description:
      "Nutrient-dense micronutrient sachets, clean feeding utensils, iron supplements, and ready-to-use therapeutic food for expectant mothers and toddlers under three years old during the critical first 30 days after displacement."
  },
  {
    _id: "don-008",
    title: "Solar Micro-Grid Charging Stations for Relief Camps",
    category: "Shelter",
    amount: 7600,
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    description:
      "Weatherproof 400W portable solar stations with lithium iron phosphate batteries and multi-port LED floodlights. Powers emergency radios, vaccine coolers, and family communication phones when regional grid lines collapse."
  },
  {
    _id: "don-009",
    title: "Cold-Chain Vaccine Transport Coolers and IV Fluids",
    category: "Medical",
    amount: 5800,
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80",
    description:
      "Passive phase-change cold boxes holding temperatures between 2 and 8 degrees Celsius for up to 72 hours, paired with Ringer lactate IV drips and sterile cannulas for rural field hospitals."
  },
  {
    _id: "don-010",
    title: "Collapsible 20-Liter Safe Water Jerrycans and Chlorine Drops",
    category: "Clean Water",
    amount: 2750,
    image:
      "https://images.unsplash.com/photo-1527525443983-6e60c75fff46?auto=format&fit=crop&w=1200&q=80",
    description:
      "Food-grade collapsible jerrycans with narrow hygienic spouts and 60-day supplies of sodium dichloroisocyanurate tablets so displaced families can safely haul and store drinking water without recontamination."
  },
  {
    _id: "don-011",
    title: "Children Footwear and Thermal Fleece Sets",
    category: "Clothing",
    amount: 2950,
    image:
      "https://images.unsplash.com/photo-1518398046578-8cca57782e17?auto=format&fit=crop&w=1200&q=80",
    description:
      "Waterproof rubber boots, wool-blend socks, and warm hooded pullovers protecting children from standing floodwater injuries and sudden nighttime temperature drops in highland earthquake camps."
  },
  {
    _id: "don-012",
    title: "Emergency Field Latrine Disinfectant and Vector Control",
    category: "Hygiene",
    amount: 3400,
    image:
      "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1200&q=80",
    description:
      "Lime powder, biodegradable drainage enzymes, heavy-duty gloves, and treated bed nets deployed by camp sanitation crews to keep communal washing blocks safe and reduce mosquito-borne fever transmission."
  }
];
