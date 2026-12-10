export type Plate = {
  src: string;
  title: string;
  note?: string;
  /** White field behind a mark. Photographs sit on the paper. */
  field?: boolean;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  role: string;
  tags: string[];
  year: string;
  image: string;
  summary: string;
  href?: string;
  plates?: Plate[];
};

export type Experience = {
  period: string;
  role: string;
  company: string;
  place: string;
  href?: string;
};

export const site = {
  name: "Saeed Khanqeshlaqi",
  alias: "ZEGOND",
  url: "https://www.zegond.com",
  title: "Saeed Khanqeshlaqi — Designer, Art Director & DJ",
  description:
    "Saeed Khanqeshlaqi (ZEGOND): designer, brand expert, art director, creative marketer and DJ from Tehran. Sound, image and the space between.",
  tagline: "designer, art director & dj",
  location: "tehran, ir",
  timezone: "Asia/Tehran",
  email: "saeed@zegond.com",
  phone: "+98 912 358 6399",
  since: "2006",
  socials: [
    { label: "instagram", href: "https://www.instagram.com/zegonds/" },
    { label: "soundcloud", href: "https://soundcloud.com/zegond/" },
    { label: "linkedin", href: "https://www.linkedin.com/in/saeedkhangheshlaghi" },
    { label: "telegram", href: "https://t.me/zegond" },
  ],
  nav: [
    { label: "work", href: "/#work" },
    { label: "about", href: "/#about" },
    { label: "lab", href: "/#lab" },
    { label: "contact", href: "/#contact" },
  ],
};

export const intro =
  "I build identities for sound and image. Two decades of posters, brands, web apps and dance floors: from a CCTV company's visual language to underground nights in Tehran, every project is a room I design for people to feel something in.";

export const projects: Project[] = [
  {
    slug: "zegond-lab",
    name: "ZEGOND Lab",
    category: "Creative Lab / Music",
    role: "Founder, art director & event curator",
    tags: ["65+ events", "Radio & magazine", "Since 2014"],
    year: "2014—",
    image: "/media/lab-mark.png",
    href: "https://www.zegond.com",
    summary:
      "The lab's own mark, set large: the quote, then the name. Under it, the rooms on zegond.com.",
  },
  {
    slug: "atg",
    name: "ATG Tehran",
    category: "Art & Technology",
    role: "Planner, art director & web application",
    tags: ["Iranian Informatics Assoc.", "Media", "Web app"],
    year: "2022—",
    image: "/media/web-atg.jpg",
    href: "https://www.atgiran.ir",
    summary:
      "Planning, art direction and the web application for the Art & Technology Group at the Iranian Informatics Association.",
  },
  {
    slug: "analog-room",
    name: "Analog Room",
    category: "Music Platform",
    role: "Design & development of the web application",
    tags: ["UI / UX", "Development", "Curation"],
    year: "2023",
    image: "/media/fav-synth.jpg",
    href: "https://analogroom.com",
    summary: "It started on an Aboli. Then the interface, the structure and the build of a platform for listening and curation.",
    plates: [
      { src: "/media/fav-synth.jpg", title: "Aboli" },
      { src: "/media/web-analogroom.jpg", title: "Analog Room", note: "Web app" },
    ],
  },
  {
    slug: "hikvision-zone",
    name: "Hikvision.zone",
    category: "CCTV Technology",
    role: "Brand specialist & marketing manager at FANET",
    tags: ["Brand system", "Campaigns", "Digital marketing"],
    year: "2021—24",
    image: "/media/fav-hikvision.jpg",
    href: "https://www.hikvision.zone",
    summary: "Brand system, campaigns and digital marketing for Hikvision at FANET.",
  },
  {
    slug: "negron",
    name: "NEGRON",
    category: "Security Equipment",
    role: "Brand creation, visual identity & advertising",
    tags: ["Naming", "Identity", "Print campaigns"],
    year: "2013—24",
    image: "/media/negron-ad.jpg",
    href: "https://www.camirancctv.com",
    summary: "A brand built for security equipment: the name, the identity, and the print that carried it.",
    plates: [
      { src: "/media/negron-ad.jpg", title: "Campaign", note: "Print" },
      { src: "/media/negron-catalog.jpg", title: "NEGRON AHD", note: "Catalogue" },
    ],
  },
  {
    slug: "wax",
    name: "WAX",
    category: "Short Film",
    role: "Ideation, photography, poster & DVD cover",
    tags: ["Key art", "Photography", "Packaging"],
    year: "Film",
    image: "/media/film-wax.jpg",
    summary: "Key art for the short film: the idea, the photographs, the poster and the DVD cover.",
  },
  {
    slug: "far-from-home",
    name: "Far From Home",
    category: "Short Film",
    role: "Ideation, photography & poster",
    tags: ["Key art", "Photography", "Typography"],
    year: "Film",
    image: "/media/film-far-from-home.jpg",
    summary: "Poster and photographs for the short film, held by type and one image.",
  },
  {
    slug: "antigone",
    name: "Antigone",
    category: "Theatre",
    role: "Ideation, illustration & poster production",
    tags: ["Illustration", "Bilingual type", "Brochure"],
    year: "Stage",
    image: "/media/theater-antigone.jpg",
    summary: "Illustration and poster for the production, set in two languages, with a brochure beside it.",
  },
  {
    slug: "tbilisi-stickers",
    name: "Do You Love Me?",
    category: "Theatre / Tbilisi",
    role: "Ideation, design & sticker production",
    tags: ["Open Space of Experimental Art", "Georgian type", "Print"],
    year: "2018",
    image: "/media/theater-stickers.jpg",
    summary: "Stickers for the Open Space of Experimental Art in Tbilisi, set with Georgian type.",
  },
  {
    slug: "jewelry",
    name: "Jewelry Store",
    category: "E-commerce",
    role: "Ideation, design & build of the online store",
    tags: ["Web design", "Development", "Art direction"],
    year: "Web",
    image: "/media/web-jewelry.jpg",
    summary: "An online store taken from the idea through the design and into a working shop.",
  },
  {
    slug: "identities",
    name: "Marks & Logos",
    category: "Brand Identity",
    role: "Logo design and visual identity systems",
    tags: ["130+ design projects", "7 brands", "Packaging"],
    year: "2014—",
    image: "/media/logos.jpg",
    summary:
      "Marks from the identity sheet, each in its own frame. The rose sits with them. More brands can land in this grid the same way.",
    plates: [
      { src: "/media/marks/mohammadi-faranak.jpg", title: "Mohammadi Faranak", note: "2016" },
      {
        src: "/media/marks/majd.jpg",
        title: "مرکز گسترش فناوری سینمایی مجد",
        note: "2016",
        field: true,
      },
      { src: "/media/brand-rose.jpg", title: "Rose", note: "Mark", field: true },
      { src: "/media/brand-rose-bag.jpg", title: "Rose", note: "Bag", field: true },
    ],
  },
];

export const services = [
  "Brand Identity",
  "Art Direction",
  "Web Design & Development",
  "Digital Marketing",
  "Event Curation",
  "DJ & Sound",
];

export const stats = [
  { label: "Design projects", value: "130+" },
  { label: "Websites", value: "27+" },
  { label: "Brands", value: "7+" },
  { label: "Events", value: "65+" },
  { label: "Years", value: "20" },
];

export const about = {
  lead: "Born in Tehran, 1988. Under the name ZEGOND I have organised public and underground events for over a decade, built around water, nature, women, the weapons industry, love and other personal themes.",
  body: "Despite every limitation, the main concern stays the same: making a space where music can be heard, in every genre, by every generation. The same instinct drives the brand work: give a thing a voice, then a face.",
};

export const experience: Experience[] = [
  {
    period: "2022 — now",
    role: "Planner & Art Director",
    company: "Art & Technology Group, Iranian Informatics Assoc.",
    place: "Tehran",
    href: "https://www.atgiran.ir",
  },
  {
    period: "2021 — 2024",
    role: "Brand & Marketing Manager",
    company: "FANET Group (Hikvision)",
    place: "Tehran",
    href: "https://www.hikvision.zone",
  },
  {
    period: "2019 — 2020",
    role: "Designer, Idea Generator & Digital Marketer",
    company: "Future City Innovation Lab",
    place: "Tehran",
    href: "https://www.futurecity.ir",
  },
  {
    period: "2018 — 2019",
    role: "Digital Designer & Website Manager",
    company: "Open Space of Experimental Art",
    place: "Tbilisi",
  },
  {
    period: "2014 — now",
    role: "Founder, Art Director & Event Organizer",
    company: "ZEGOND Creativity Lab",
    place: "Tehran",
    href: "https://www.zegond.com",
  },
  {
    period: "2013 — 2024",
    role: "Brand Specialist & Marketing Manager",
    company: "Camiran CCTV / NEGRON",
    place: "Tehran",
    href: "https://www.camirancctv.com",
  },
  {
    period: "2012 — 2013",
    role: "Head of Designers",
    company: "NOVIN CONTROL",
    place: "Tehran",
  },
  {
    period: "2006 — 2009",
    role: "Designer & Advertising Manager",
    company: "MADRESEH Publications",
    place: "Tehran",
  },
];

export const learnings = [
  { year: "2017", title: "CAMP Graphic", by: "Tehran Studio / Farhad Fozouni" },
  { year: "2016", title: "B.A. Commercial Advertising Management", by: "University of Applied Science & Technology" },
  { year: "2015", title: "Digital Marketing", by: "DEHBAN Academy" },
  { year: "2014", title: "Graphic Design Business", by: "VIJEH School / Mandana Ayinehchian" },
  { year: "2013", title: "Principles of Graphic Design", by: "SHIVA Institute / Ghobad Shiva" },
  { year: "2009", title: "Associate's Degree, Computer Software", by: "Azad University" },
];

export const lab = {
  lead: "ZEGOND is the lab: a radio that never stops, a magazine that translates the scene, and nights built from scratch. Don't close the tab; play the music.",
  items: [
    { label: "Radio", note: "24/7 stream", href: "https://www.zegond.com/radio", image: "/media/fav-synth.jpg" },
    { label: "Magazine", note: "Scene news in Farsi", href: "https://www.zegond.com/magazine", image: "/media/fav-book-1.jpg" },
    { label: "Events", note: "65+ nights", href: "https://www.zegond.com/events", image: "/media/saeed-dj.jpg" },
    { label: "Booking & Curation", note: "Artists & line-ups", href: "https://www.zegond.com/booking", image: "/media/fav-book-2.jpg" },
    { label: "WebApp", note: "The lab in your pocket", href: "https://www.zegond.com/webapp", image: "/media/web-analogroom.jpg" },
    { label: "Stickers", note: "Print experiments", href: "https://www.instagram.com/zegonds/", image: "/media/fav-stickers.jpg" },
  ],
};

export const contactOptions = {
  services: ["Branding", "Art Direction", "Web App", "Event Curation", "DJ Set", "Sound & Visual"],
  timeline: ["This month", "Next 3 months", "No rush, just ideas"],
};
