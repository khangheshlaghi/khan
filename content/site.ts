export type Plate = {
  src: string;
  title: string;
  note?: string;
  alt?: string;
  size?: readonly [width: number, height: number];
  /** White field behind a mark. Photographs sit on the paper. */
  field?: boolean;
  /** Span the plate row. For banners. */
  wide?: boolean;
};

export type Demo = "zivaryab-header" | "zivaryab-home" | "zivaryab-catalog" | "zivaryab-footer" | "atg-panel";

export type Chapter = {
  kicker: string;
  title: string;
  body: string;
  plates?: Plate[];
  /** A live, coded rebuild shown in place of plates. */
  demo?: Demo;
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
  /** Other public rooms, after the main link. */
  links?: string[];
  plates?: Plate[];
  layout?: "editorial";
  /** The review, in the order the work was made. */
  chapters?: Chapter[];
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
  telegram: "https://t.me/saeedkhanqeshlaqi",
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
    role: "Planner, art director, site & panels",
    tags: ["Web application", "Panels", "PCD Tehran"],
    year: "2022—",
    image: "/media/atg/home.jpg",
    href: "https://atgiran.ir",
    links: ["https://www.instagram.com/atgtehran/"],
    summary:
      "The site for the Art & Technology Group, and the panels that run it. The front is the open call. The same week is drawn again, as posters, on Instagram.",
    layout: "editorial",
    chapters: [
      {
        kicker: "01",
        title: "The field",
        body: "atgiran.ir opens on the call. A diamond grid on electric blue. Persian sits over English: \u2068//فراخوان\u2069, then the week, then //opencall and PROCESSING COMMUNITY DAY@TEHRAN 2026. The place is one line under the type: Tehran // Iran Computer Museum. A white button opens the event.",
        plates: [
          {
            src: "/media/atg/home.jpg",
            title: "atgiran.ir",
            note: "Open call",
            alt: "The atgiran.ir homepage: the Processing Community Day open call on a blue diamond field, in Persian and English.",
            size: [1920, 910],
          },
        ],
      },
      {
        kicker: "02",
        title: "The member",
        body: "The member panel holds one person's record. A name in Persian and in English, an artistic name, a username that locks once it is set, a phone, a city, and a Jalali birthday. Skills, study and work sit with a portfolio file and the links. Further down, the member's own events: going as an attendee, or in through the open call, still ahead or already held. Newsletter and volunteer are switches. The forum counts topics and replies. Membership is a tier, and a request to step up opens a thread with the group.",
        demo: "atg-panel",
      },
      {
        kicker: "03",
        title: "Courses",
        body: "Education is a page of posters. Three across on the front: creative coding in p5.js, Signal to Light, Painting with Nodes. Each poster carries the course: the teacher, the days, the level. The row continues under them, TouchDesigner, painting with code, sound to image.",
        plates: [
          {
            src: "/media/atg/courses.jpg",
            title: "Education",
            note: "Posters",
            alt: "The education page on atgiran.ir: posters for Painting with Nodes, Signal to Light, and creative coding in p5.js.",
            size: [1920, 819],
          },
        ],
      },
      {
        kicker: "04",
        title: "The panels",
        body: "The public pages are what the panels publish. One shell holds members, volunteers and upgrade requests, contact and the newsletter, reports and visits, then content, events, the PCD open call, registrations, the Evand workshop lists, and the forum. The call, the week and the courses are the same records, seen from the other side.",
      },
      {
        kicker: "05",
        title: "The grid",
        body: "The same data, as a visual theme. Film, workshops, the code-art exhibition, presentations: one blue, one diamond field, Persian and English on each poster. The account is @atgtehran. The grid holds the rest.",
        plates: [
          {
            src: "/media/web-atg.jpg",
            title: "@atgtehran",
            note: "Instagram",
            alt: "The Instagram profile of atgtehran, with posters for the film program, workshops, the code-art exhibition and presentations.",
            size: [1269, 954],
          },
        ],
      },
    ],
  },
  {
    slug: "analog-room",
    name: "Analog Room",
    category: "Music Platform",
    role: "Design & development of the web application",
    tags: ["UI / UX", "Development", "Curation"],
    year: "2023—",
    image: "/media/analog/door.jpg",
    href: "https://analogroom.com",
    summary:
      "The room left Wix. One starfield and five links became a door: the night on one side, the music on the other.",
    layout: "editorial",
    chapters: [
      {
        kicker: "01",
        title: "The lists",
        body: "On Wix the room was one starfield and five links. Calendar, podcast and residents were lists. Contact was a form: a Dubai number, then name, email, subject and message. A preview bar and an upgrade ad sat above the pages.",
        plates: [
          {
            src: "/media/analog/wix-calendar.jpg",
            title: "Calendar",
            note: "Wix",
            alt: "The old Analog Room calendar on Wix: one column titled Upcoming, with dates slipping out of order.",
            size: [1916, 1104],
            wide: true,
          },
          {
            src: "/media/analog/wix-podcast.jpg",
            title: "Podcast",
            note: "Wix",
            alt: "The old Analog Room podcast on Wix: two columns of underlined episode titles.",
            size: [2225, 1124],
          },
          {
            src: "/media/analog/wix-residents.jpg",
            title: "Residents",
            note: "Wix",
            alt: "The old Analog Room residents page on Wix: a vertical list of names.",
            size: [2225, 1124],
          },
          {
            src: "/media/analog/wix-contact.jpg",
            title: "Contact",
            note: "Wix",
            alt: "The old Analog Room contact page on Wix: a form, an email, and a Dubai phone number.",
            size: [2225, 1124],
          },
        ],
      },
      {
        kicker: "02",
        title: "The door",
        body: "analogroom.com is no longer the list. The mark is the front. One circle opens the night, Events & Collective. One opens the music, Moozikeh.",
        plates: [
          {
            src: "/media/analog/door.jpg",
            title: "analogroom.com",
            note: "Intro",
            alt: "The Analog Room wordmark. Circles in the letters open Events & Collective and Moozikeh.",
            size: [1440, 900],
          },
        ],
      },
      {
        kicker: "03",
        title: "Calendar",
        body: "Upcoming was one column, and the dates did not hold their order. September, then October, then September again, and the years kept scrolling under it. An anniversary was a gold line in the same list. Upcoming now stands apart from the archive, and the years run down a rail, from 2012 on.",
        plates: [
          {
            src: "/media/analog/calendar.jpg",
            title: "Calendar",
            note: "Events",
            alt: "The Analog Room events calendar: upcoming kept apart from the archive, with a year rail from 2025 back to 2012.",
            size: [1440, 830],
          },
        ],
      },
      {
        kicker: "04",
        title: "Podcast",
        body: "Thirty-one underlined titles, in two columns, and nothing played. On Moozikeh the archive is an index: newest or oldest, a duration on each row, and a player under the page. It has grown past AR 031.",
        plates: [
          {
            src: "/media/analog/podcast.jpg",
            title: "Podcast",
            note: "Moozikeh",
            alt: "The Moozikeh podcast archive, sorted newest first, with a duration beside each episode.",
            size: [1440, 725],
          },
        ],
      },
      {
        kicker: "05",
        title: "Residents",
        body: "Ten names, and the list ended there. A name now opens where it stands: a short note, and a link out to the artist on Resident Advisor.",
        plates: [
          {
            src: "/media/analog/residents.jpg",
            title: "Residents",
            note: "Events",
            alt: "The residents list with Bazzzuk open: a short note and an Open on RA link.",
            size: [1440, 852],
          },
        ],
      },
      {
        kicker: "06",
        title: "Moozikeh",
        body: "The music had no page of its own. The podcast was a list on the night's site. Moozikeh is the label, named the way it is said in Farsi: موزیکِ آنالوگ‌روم. Releases, news, the podcast and contact, still on the starfield.",
        plates: [
          {
            src: "/media/analog/moozikeh.jpg",
            title: "موزیکِ آنالوگ‌روم",
            note: "Moozikeh",
            alt: "The Moozikeh homepage: the Persian title, and a menu of releases, news and the podcast.",
            size: [1440, 750],
          },
        ],
      },
    ],
  },
  {
    slug: "hikvision-zone",
    name: "Hikvision.zone",
    category: "CCTV Technology",
    role: "Brand specialist & marketing manager at FANET",
    tags: ["Mascot", "Owl-robot", "Brand system"],
    year: "2021—24",
    image: "/media/hikvision/thumb.jpg",
    href: "https://www.hikvision.zone",
    summary:
      "The brand's face is an owl-robot, taken from a dome camera. The animal already did what the product does: wide eyes, a head that turns, sight in the dark.",
    plates: [
      { src: "/media/hikvision/hero.jpg", title: "Owl-robot", note: "Opening", wide: true },
    ],
    chapters: [
      {
        kicker: "01",
        title: "First step",
        body: "It was a robot from the start. A dome camera, turned over, reads as an owl's face. For cameras and video security, the owl is the animal that already does the job.",
        plates: [{ src: "/media/hikvision/dome.jpg", title: "Dome camera + owl", note: "The sum" }],
      },
      {
        kicker: "02",
        title: "The owl",
        body: "Wide eyes, binocular sight, vision in almost no light, a neck that turns the head fully around, sharp hearing, a silent flight. In old Iranian myth this bird is Asho Zusht, set against what harms. In Persian literature it is the one that knows, and warns.",
        plates: [{ src: "/media/hikvision/owl.jpg", title: "The owl", note: "Mark on the animal" }],
      },
      {
        kicker: "03",
        title: "Formation",
        body: "A first drawing, then the parts, then one three-quarter view. The other views follow, and the turn of the head.",
        plates: [
          { src: "/media/hikvision/stages.jpg", title: "Studies", note: "Six passes" },
          { src: "/media/hikvision/robot.png", title: "Three-quarter", note: "Final form" },
          { src: "/media/hikvision/parts.png", title: "Parts", note: "Construction" },
        ],
      },
      {
        kicker: "04",
        title: "In use",
        body: "A way to put the mascot on article images and the rest of the media. It was shown for the first time on 26 December 2023.",
        plates: [
          { src: "/media/hikvision/flight.png", title: "Front", note: "In motion" },
          { src: "/media/hikvision/lockup.jpg", title: "Media", note: "Lockup", wide: true },
        ],
      },
    ],
  },
  {
    slug: "negron",
    name: "NEGRON",
    category: "Security Equipment",
    role: "Brand creation, visual identity & advertising",
    tags: ["Naming", "Identity", "Print campaigns"],
    year: "2013—24",
    image: "/media/negron/campaign.jpg",
    href: "https://www.camirancctv.com",
    summary:
      "A security brand carried in print. The campaign sits on yellow. The leaflet folds down the middle, and the inside is a white spread held by a blue rule.",
    layout: "editorial",
    chapters: [
      {
        kicker: "01",
        title: "Outside",
        body: "The campaign sheet: the wordmark, a drawn camera, the shops and the Camiran mark, on a yellow field of arcs.",
        plates: [
          {
            src: "/media/negron/campaign.jpg",
            title: "Campaign",
            note: "Outside",
            alt: "NEGRON campaign sheet on yellow, with the wordmark, a drawn security camera and the Camiran mark.",
            size: [1600, 1131],
          },
        ],
      },
      {
        kicker: "02",
        title: "Inside",
        body: "The leaflet opens down the centre. Camiran and the AHD cameras on the left, the mech and the line «نگرون، نگهبانی که فریب نمی‌خورد» on the right. The blue rule is the edge of the sheet, drawn so the white field does not disappear.",
        plates: [
          {
            src: "/media/negron/inside.jpg",
            title: "NEGRON AHD",
            note: "Inside",
            alt: "Inside spread of the NEGRON leaflet, framed by a blue rule: cameras and addresses on the left, a mech on the right.",
            size: [1657, 1189],
          },
        ],
      },
    ],
  },
  {
    slug: "kimia-royal",
    name: "Kimia Royal",
    category: "Visual Identity",
    role: "Brand studies, mark, wordmark & brandbook",
    tags: ["Crystal mark", "Bilingual type", "Brandbook"],
    year: "2020",
    image: "/media/kimia/mark-dark.jpg",
    href: "https://www.kimiaroyal.com",
    summary:
      "A brandbook for Kimia Royal Chimi, a maker of boric acid and boron. The review runs the way the book does: the material, the crystal, the wordmark, the pattern.",
    plates: [{ src: "/media/kimia/cover.jpg", title: "Kimia Royal Chimi", note: "Brandbook" }],
    chapters: [
      {
        kicker: "01",
        title: "Brand studies",
        body: "The work starts with what the company makes: boric acid and boron, for tile, ceramic and glaze. Industry, production, and the material itself.",
        plates: [{ src: "/media/kimia/industry.jpg", title: "Industry", note: "Production" }],
      },
      {
        kicker: "02",
        title: "Palette",
        body: "Five grays, from white to a near-black. The color stays quiet so the line of the crystal can carry the mark.",
        plates: [{ src: "/media/kimia/palette.jpg", title: "Brand colors", note: "Five grays" }],
      },
      {
        kicker: "03",
        title: "Concept",
        body: "Everything starts at one point and ends at another. The mark is two letters grown into one crystal: K for Kimia, alchemy and partnership; R for Royal, the crown and the detail of the material.",
        plates: [
          { src: "/media/kimia/concept.jpg", title: "Raw materials", note: "One point" },
          { src: "/media/kimia/details.jpg", title: "K and R", note: "The letters" },
        ],
      },
      {
        kicker: "04",
        title: "Process",
        body: "A lattice, a molecule, then a cut stone. The logo is drawn out of that crystal.",
        plates: [{ src: "/media/kimia/fountain.jpg", title: "Fountain of idea", note: "The crystal" }],
      },
      {
        kicker: "05",
        title: "The mark",
        body: "One line weight. It holds on white and on the dark ground. When gray is not enough, a second range is allowed: slate, night, violet, mauve.",
        plates: [
          { src: "/media/kimia/mark.jpg", title: "Mark", note: "On white" },
          { src: "/media/kimia/mark-dark.jpg", title: "Mark", note: "On dark" },
          { src: "/media/kimia/secondary.jpg", title: "Secondary colors", note: "Could be" },
        ],
      },
      {
        kicker: "06",
        title: "Wordmark",
        body: "English in Planetum, Persian beside it. The crystal sits above the name, beside a stacked name, or small in front of a single line.",
        plates: [
          { src: "/media/kimia/wordmark-en.jpg", title: "English", note: "Planetum" },
          { src: "/media/kimia/lockup-en.jpg", title: "Lockup", note: "English" },
          { src: "/media/kimia/wordmark-fa.jpg", title: "کیمیا رویال شیمی", note: "Persian" },
          { src: "/media/kimia/lockup-fa.jpg", title: "کیمیا رویال", note: "Persian" },
        ],
      },
      {
        kicker: "07",
        title: "Pattern",
        body: "The crystal repeats as a field. Line on white, light line on the dark.",
        plates: [
          { src: "/media/kimia/pattern.jpg", title: "Pattern", note: "On white" },
          { src: "/media/kimia/pattern-dark.jpg", title: "Pattern", note: "On dark" },
        ],
      },
      {
        kicker: "08",
        title: "Close",
        body: "The opening drawing comes back, with the address on it.",
        plates: [{ src: "/media/kimia/close.jpg", title: "kimiaroyal.com", note: "Close" }],
      },
    ],
  },
  {
    slug: "wax",
    name: "WAX",
    category: "Short Film",
    role: "Ideation, photography, poster & DVD cover",
    tags: ["Key art", "Photography", "Packaging"],
    year: "Film",
    image: "/media/wax/poster.jpg",
    summary: "Key art for the short film: one grid of red rules over black and white, used for the poster and again for the DVD.",
    layout: "editorial",
    chapters: [
      {
        kicker: "01",
        title: "Poster",
        body: "The title sits on a black band. Around it, the frame breaks into red rules and a field of wax-white noise.",
        plates: [
          {
            src: "/media/wax/poster.jpg",
            title: "WAX",
            note: "Poster",
            alt: "WAX film poster, a black and white field cut by a red grid, with the title on a black band.",
            size: [1521, 1956],
          },
        ],
      },
      {
        kicker: "02",
        title: "DVD",
        body: "The same grid wraps the case: the cover and the spine on the left, the portrait and the credits on the right.",
        plates: [
          {
            src: "/media/wax/dvd.jpg",
            title: "WAX",
            note: "Cover",
            alt: "WAX DVD case, front cover and back cover side by side, using the poster grid.",
            size: [927, 856],
          },
        ],
      },
    ],
  },
  {
    slug: "far-from-home",
    name: "Far From Home",
    category: "Short Film",
    role: "Ideation, photography & poster",
    tags: ["Key art", "Photography", "Typography"],
    year: "Film",
    image: "/media/far-from-home/poster.jpg",
    summary: "One poster for the short film: a face in teal and red, the title set across the top, a blue rule holding the sheet.",
    layout: "editorial",
    chapters: [
      {
        kicker: "01",
        title: "Poster",
        body: "The title, دور از خانه, sits above the face. Credits run along the bottom edge. The blue rule is the edge of the sheet.",
        plates: [
          {
            src: "/media/far-from-home/poster.jpg",
            title: "دور از خانه",
            note: "Poster",
            alt: "Far From Home poster: a close face in teal and red, with the Persian title across the top.",
            size: [1780, 2512],
          },
        ],
      },
    ],
  },
  {
    slug: "antigone",
    name: "Antigone",
    category: "Theatre",
    role: "Ideation, illustration & poster production",
    tags: ["Illustration", "Bilingual type", "Brochure"],
    year: "Stage",
    image: "/media/antigone/poster.jpg",
    summary:
      "A poster in three panels and a programme that opens on a tree. Both sheets are held by a blue rule so the white field stays visible.",
    layout: "editorial",
    chapters: [
      {
        kicker: "01",
        title: "Poster",
        body: "Three panels. The figure sits in a circle on the black centre. ANTI and GONE are split to either side, and the red runs down the stripes.",
        plates: [
          {
            src: "/media/antigone/poster.jpg",
            title: "Antigone",
            note: "Poster",
            alt: "Antigone poster in three panels: a seated figure in a Greek key circle, with ANTI and GONE on the side panels.",
            size: [1640, 1168],
          },
        ],
      },
      {
        kicker: "02",
        title: "Programme",
        body: "The brochure opens flat. A tree of hands and feet stands in the middle, credits in two columns, and the blue rule marks the edge of the sheet.",
        plates: [
          {
            src: "/media/antigone/brochure.jpg",
            title: "Antigone",
            note: "Inside",
            alt: "Inside of the Antigone programme: a red and black tree of hands and feet, with credits on both sides, framed by a blue rule.",
            size: [1640, 1168],
          },
        ],
      },
    ],
  },
  {
    slug: "tbilisi-stickers",
    name: "Do You Love Me?",
    category: "Theatre / Tbilisi",
    role: "Ideation, design & sticker production",
    tags: ["Open Space of Experimental Art", "Georgian type", "Print"],
    year: "2018",
    image: "/media/tbilisi/sheet.jpg",
    links: ["https://www.instagram.com/openspaceea/"],
    summary: "A sticker sheet for the Open Space of Experimental Art in Tbilisi. Georgian and English share one drawing, printed in red and in black.",
    layout: "editorial",
    chapters: [
      {
        kicker: "01",
        title: "The sheet",
        body: "One drawing, cut into stickers. The red set and the black set sit side by side, with the question in Georgian and in English.",
        plates: [
          {
            src: "/media/tbilisi/sheet.jpg",
            title: "Do You Love Me?",
            note: "Stickers",
            alt: "Sticker sheet of anatomical drawings with Georgian and English text, printed in red and in black.",
            size: [2496, 2016],
          },
        ],
      },
    ],
  },
  {
    slug: "jewelry",
    name: "Zivaryab",
    category: "E-commerce / Jewelry",
    role: "Ideation, design & build of the online store",
    tags: ["Web design", "Development", "Art direction"],
    year: "2016",
    image: "/media/jewelry/proto/hero.webp",
    summary:
      "Zivaryab, a Persian jewelry store. A black-and-peach frame with watercolor roses holds a campaign homepage and a catalog for comparing pieces. Rebuilt here as a live prototype.",
    layout: "editorial",
    chapters: [
      {
        kicker: "01",
        title: "Header & menu",
        body: "A black utility bar, the square mark set into it on a peach rule, and an icon menu between two sprays of watercolor roses. This frame is what makes the store read as a boutique and not a marketplace.",
        demo: "zivaryab-header",
      },
      {
        kicker: "02",
        title: "Homepage",
        body: "One statement piece on a dark stage, then the collection told in frames: product cutouts on white, photographs held by a thin inner rule, small labels for each category. It closes on quilted leather and an invitation to work together.",
        demo: "zivaryab-home",
      },
      {
        kicker: "03",
        title: "Catalog",
        body: "A filter column on the right, a three-column grid on the left. Hovering a piece wraps it in a black frame with compare and detail actions. A brand banner breaks the grid without breaking the rhythm.",
        demo: "zivaryab-catalog",
      },
      {
        kicker: "04",
        title: "Footer",
        body: "The peach rule returns over a black field: the store, its latest articles, quick links and social. The roses come back on a white strip underneath, so every page ends the way it began.",
        demo: "zivaryab-footer",
      },
      {
        kicker: "05",
        title: "Original screens",
        body: "The homepage and catalog as they were delivered in 2016.",
        plates: [
          {
            src: "/media/jewelry/storefront.webp",
            title: "Homepage",
            note: "2016",
            alt: "Original homepage screenshot of the Zivaryab store.",
            size: [593, 1399],
          },
          {
            src: "/media/jewelry/catalog.webp",
            title: "Catalog",
            note: "2016",
            alt: "Original catalog screenshot of the Zivaryab store.",
            size: [597, 1327],
          },
        ],
      },
    ],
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
      {
        src: "/media/marks/rose-bag.jpg",
        title: "Rose",
        note: "Bag",
        alt: "Shopping bag for the rose mark, with the die-cut handle and a blue rule around the sheet.",
        size: [1333, 1657],
        field: true,
      },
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
