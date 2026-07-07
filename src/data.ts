// ============================================================
//  PLACEHOLDER CONTENT — edit everything in this one file.
//  Swap the name, phone, socials, services and projects below
//  for the real handyman's details. Photos come from loremflickr
//  (keyword stock images); replace `photo` URLs with real ones.
// ============================================================

export const CONTACT = {
  name: "Ray Mercer", // TODO: real name
  role: "Handyman & Finish Carpenter",
  business: "Mercer Handyman Co.", // TODO
  tagline: "Measure twice. Fix once.",
  established: 2009, // used to compute "years on the tools"
  license: "Licensed & insured · CSLB #1048822", // TODO

  // TODO: real contact details
  phone: "(555) 018-4427",
  phoneHref: "tel:+15550184427",
  email: "ray@mercerhandyman.com",
  emailHref: "mailto:ray@mercerhandyman.com",

  city: "Riverside, CA",
  serviceArea: "Riverside County — anywhere within ~25 miles",
  hours: "Mon–Sat · 8:00am – 6:00pm",

  // TODO: real social links
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    whatsapp: "https://wa.me/15550184427",
  },
} as const;

export const HERO_BLURB =
  "I’m Ray — the one call that fixes the whole list. From a wobbly cabinet door to a full backsplash, " +
  "I show up on time, quote it straight, and leave the site cleaner than I found it. Sixteen years of " +
  "carpentry, plumbing and repair work, and I still measure twice.";

const currentYear = new Date().getFullYear();

export const STATS: { value: string; label: string }[] = [
  { value: `${currentYear - CONTACT.established}`, label: "Years on the tools" },
  { value: "1,400+", label: "Jobs completed" },
  { value: "4.9★", label: "Rating · 212 reviews" },
  { value: "Same-day", label: "Quotes & callbacks" },
];

// icon keys map to <Icon name="..."/> in components/icons.tsx
export type ServiceIcon =
  | "hammer"
  | "wrench"
  | "bolt"
  | "tile"
  | "roller"
  | "door"
  | "package"
  | "level";

export const SERVICES: { icon: ServiceIcon; title: string; blurb: string }[] = [
  {
    icon: "hammer",
    title: "Carpentry & Trim",
    blurb: "Shelving, built-ins, crown molding, and doors hung true.",
  },
  {
    icon: "wrench",
    title: "Plumbing Repairs",
    blurb: "Leaky taps, running toilets, disposals, and valve swaps.",
  },
  {
    icon: "bolt",
    title: "Electrical Fixes",
    blurb: "Fixtures, switches, outlets, and ceiling fans wired safe.",
  },
  {
    icon: "tile",
    title: "Tiling & Flooring",
    blurb: "Backsplashes, floor tile, grout, laminate and LVP.",
  },
  {
    icon: "roller",
    title: "Painting & Drywall",
    blurb: "Patching, texture matching, interior and trim painting.",
  },
  {
    icon: "door",
    title: "Doors & Locks",
    blurb: "Rehangs, deadbolts, weatherstripping, and sticky hinges.",
  },
  {
    icon: "package",
    title: "Furniture Assembly",
    blurb: "Flat-pack wardrobes, desks and cribs — built to last.",
  },
  {
    icon: "level",
    title: "Mounting & Fixtures",
    blurb: "TVs, shelves, blinds and art — level and rock-solid.",
  },
];

export type Project = {
  job: string; // job-log number — real, sequential work
  title: string;
  category: string;
  duration: string;
  location: string;
  blurb: string;
  photo: string; // TODO: replace with real photo URL
  alt: string;
};

export const PROJECTS: Project[] = [
  {
    job: "118",
    title: "Floating Oak Shelving",
    category: "Carpentry",
    duration: "2 days",
    location: "Riverside",
    blurb:
      "Five solid-oak floating shelves, hidden brackets set into studs and finished with a hand-rubbed oil.",
    photo: "https://loremflickr.com/900/700/shelf,wood,kitchen?lock=11",
    alt: "Oak floating shelves mounted on a kitchen wall",
  },
  {
    job: "116",
    title: "Master Bath Retile",
    category: "Tiling",
    duration: "4 days",
    location: "Corona",
    blurb:
      "Full demo and retile of a walk-in shower — waterproofed, large-format porcelain, and clean grout lines.",
    photo: "https://loremflickr.com/900/700/bathroom,tiles,shower?lock=22",
    alt: "Newly tiled walk-in shower in a master bathroom",
  },
  {
    job: "109",
    title: "Backyard Deck Repair",
    category: "Carpentry",
    duration: "3 days",
    location: "Moreno Valley",
    blurb:
      "Replaced rotten joists and boards, re-leveled the frame, and sealed the whole deck for another decade.",
    photo: "https://loremflickr.com/900/700/deck,wood,patio?lock=33",
    alt: "Repaired wooden backyard deck",
  },
  {
    job: "104",
    title: "Front Door Rehang & Smart Lock",
    category: "Doors",
    duration: "1 day",
    location: "Riverside",
    blurb:
      "Planed and rehung a sticking front door, new weatherstripping, and a keypad smart lock fitted flush.",
    photo: "https://loremflickr.com/900/700/door,house,entry?lock=44",
    alt: "Freshly rehung front door with a smart lock",
  },
  {
    job: "097",
    title: "Floating Vanity Install",
    category: "Plumbing + Carpentry",
    duration: "2 days",
    location: "Norco",
    blurb:
      "Wall-mounted vanity anchored to blocking, new supply lines and P-trap, and a leak-tested faucet.",
    photo: "https://loremflickr.com/900/700/bathroom,vanity,sink?lock=55",
    alt: "Wall-mounted floating bathroom vanity",
  },
  {
    job: "091",
    title: "Cedar Fence Rebuild",
    category: "Carpentry",
    duration: "3 days",
    location: "Eastvale",
    blurb:
      "Tore out a leaning fence, set new posts in concrete, and built 90 feet of dog-eared cedar picket.",
    photo: "https://loremflickr.com/900/700/fence,wood,garden?lock=66",
    alt: "Newly built cedar picket fence",
  },
];
