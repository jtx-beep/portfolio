// The projects shown on the site, in the order they appear.
// To add a project: put its screenshots in public/work/<slug>/ and add an entry below.
// To link a live site, paste its address into liveUrl (leave it "" to hide the button).

export type Shot = {
  src: string;
  alt: string;
  device: "desktop" | "tablet" | "mobile";
  caption: string;
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  brief: string;
  liveUrl: string;
  // Colours taken from the project's own design, used for its band on this site.
  band: { bg: string; fg: string; muted: string };
  stack: string[];
  facts: { label: string; value: string }[];
  highlights: string[];
  built: { title: string; points: string[] }[];
  cover: Shot;
  coverMobile: Shot;
  screens: Shot[];
};

const desk = (slug: string, file: string, alt: string, caption: string): Shot => ({ src: `/work/${slug}/${file}.webp`, alt, device: "desktop", caption });
const tab = (slug: string, file: string, alt: string, caption: string): Shot => ({ src: `/work/${slug}/${file}.webp`, alt, device: "tablet", caption });
const mob = (slug: string, file: string, alt: string, caption: string): Shot => ({ src: `/work/${slug}/${file}.webp`, alt, device: "mobile", caption });

export const projects: Project[] = [
  {
    slug: "lustre-and-lace",
    name: "Lustre & Lace",
    kind: "Online store for a wig and human hair brand",
    summary:
      "A full online store with Paystack checkout, order tracking and an admin where the owner runs everything, down to switching the whole look for Christmas or Black Friday.",
    brief:
      "A Lagos hair brand needs more than a catalogue. Customers want to pick a length and texture, pay securely, and check where their order is. The owner wants to add stock, run sales and dress the store for each season without a developer.",
    liveUrl: "",
    band: { bg: "#1d3a2d", fg: "#f7f3ea", muted: "#c9d3c6" },
    stack: ["Next.js", "React", "Supabase", "Paystack", "Tailwind CSS"],
    facts: [
      { label: "Type", value: "E-commerce" },
      { label: "Payments", value: "Paystack" },
      { label: "Admin", value: "Orders, products, themes" },
    ],
    highlights: [
      "Paystack checkout, verified on the server",
      "Order tracking for guests and account holders",
      "Seasonal themes the owner schedules in advance",
    ],
    built: [
      {
        title: "The storefront",
        points: [
          "Shop with filters, search and categories; product pages with length and colour options.",
          "Bag, checkout and Paystack payment, with order confirmation and tracking by order number.",
          "Accounts with order history and a wishlist that also works for guests.",
          "A floating WhatsApp button so customers can ask a stylist before they buy.",
        ],
      },
      {
        title: "The admin",
        points: [
          "Orders with status updates, tracking numbers, packing slips and CSV export.",
          "Products with photos, variants, hair details and timed sales.",
          "Delivery zones across Nigerian states, discount codes and promo banners.",
          "Seven themes, including Christmas, Eid, Easter and Independence, previewed at phone, tablet and desktop sizes and scheduled by date.",
        ],
      },
      {
        title: "Built to be trusted",
        points: [
          "Prices, discounts and delivery are recalculated on the server, so totals can't be tampered with.",
          "An order is marked paid only once, and only when the amount matches.",
          "Customers can only ever see their own orders.",
          "Sales can only feature products that are genuinely reduced.",
        ],
      },
    ],
    cover: desk("lustre-and-lace", "home-desktop", "Lustre & Lace home page in its Christmas theme, with a model beside a decorated tree", "Home page, wearing its Christmas theme"),
    coverMobile: mob("lustre-and-lace", "home-mobile", "Lustre & Lace home page on a phone", "Home on a phone"),
    screens: [
      tab("lustre-and-lace", "home-tablet", "Lustre & Lace home page on a tablet, showing the Christmas edit", "Home on a tablet"),
      mob("lustre-and-lace", "track-mobile", "Order tracking form on a phone", "Order tracking"),
      mob("lustre-and-lace", "faq-mobile", "Frequently asked questions on a phone", "FAQ"),
      desk("lustre-and-lace", "about-desktop", "Lustre & Lace about page with a salon photo", "About page"),
      desk("lustre-and-lace", "contact-desktop", "Contact page with WhatsApp chat and a message form", "Contact, with WhatsApp first"),
    ],
  },
  {
    slug: "the-table",
    name: "The Table",
    kind: "Website for a Lagos restaurant",
    summary:
      "A one-page restaurant site that sells the food first, then turns a reservation form into a ready-written WhatsApp message to the restaurant.",
    brief:
      "Restaurants in Lagos take bookings on WhatsApp, not through booking software. The site needed to show the menu with real prices, make the place look worth the trip, and get a guest from \"that looks good\" to a reservation request in under a minute.",
    liveUrl: "https://thetablerestaurant.vercel.app",
    band: { bg: "#9e4529", fg: "#fbf3ea", muted: "#f1d3c4" },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    facts: [
      { label: "Type", value: "Restaurant, one page" },
      { label: "Bookings", value: "Through WhatsApp" },
      { label: "Running costs", value: "None beyond hosting" },
    ],
    highlights: [
      "Menu with filters by course and dietary tags",
      "Reservation form that opens WhatsApp, already filled in",
      "Every name, price and photo in one file",
    ],
    built: [
      {
        title: "For guests",
        points: [
          "A menu that filters by starters, mains, desserts and drinks, with spicy and vegetarian tags.",
          "Offers, a gallery of the room and the food, opening hours and directions.",
          "A reservation form that checks the details, then opens WhatsApp with the request already written.",
        ],
      },
      {
        title: "For the owner",
        points: [
          "No database, logins or monthly fees: the site is free to host.",
          "Every name, price, photo, colour and time slot lives in one settings file.",
          "A plain-English handover guide that walks through each field.",
        ],
      },
    ],
    cover: desk("the-table", "home-desktop", "The Table home page with plates of jollof, ramen and egusi", "Home page"),
    coverMobile: mob("the-table", "home-mobile", "The Table home page on a phone", "Home on a phone"),
    screens: [
      desk("the-table", "menu-desktop", "The menu, filtered by course, with dish photos and prices", "Menu with course filters"),
      mob("the-table", "menu-mobile", "The menu on a phone", "Menu on a phone"),
      mob("the-table", "reservations-mobile", "Reservation form on a phone", "Reservation form"),
      tab("the-table", "home-tablet", "The Table home page on a tablet", "Home on a tablet"),
      desk("the-table", "reservations-desktop", "Reservation form asking for name, phone, date, time and guests", "Reservations, sent through WhatsApp"),
    ],
  },
  {
    slug: "design-flow",
    name: "Design Flow",
    kind: "Website for an interior design studio",
    summary:
      "A calm, image-led site for an interiors studio: a filterable portfolio with a page for every project, a clear five-step process and a consultation form.",
    brief:
      "People hiring an interior designer are buying taste and trust. The site had to let the rooms do the talking, explain what working with the studio is like and what it costs, and make booking a consultation the obvious next step.",
    liveUrl: "https://design-flow-interiors.vercel.app",
    band: { bg: "#d8cab8", fg: "#2b241d", muted: "#5a4d40" },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    facts: [
      { label: "Type", value: "Studio, multi-page" },
      { label: "Pages", value: "Studio, services, portfolio, process, contact" },
      { label: "Goal", value: "Consultation requests" },
    ],
    highlights: [
      "Portfolio filtered by room, with a case study per project",
      "A five-step process with timings",
      "Photos that open like a blind as you scroll",
    ],
    built: [
      {
        title: "Showing the work",
        points: [
          "A portfolio filtered by living spaces, kitchens, bedrooms and whole homes.",
          "A page for every project with the brief, the approach, the palette and the materials.",
          "Arched photo frames and a slow reveal that suit the studio's quiet style.",
        ],
      },
      {
        title: "Winning the client",
        points: [
          "Services and packages laid out plainly, so clients know what they're asking for.",
          "A five-step process, from first visit to styled reveal, with how long each step takes.",
          "A consultation form and a booking button on every page.",
        ],
      },
    ],
    cover: desk("design-flow", "home-desktop", "Design Flow home page with arched photos of finished rooms", "Home page"),
    coverMobile: mob("design-flow", "home-mobile", "Design Flow home page on a phone", "Home on a phone"),
    screens: [
      desk("design-flow", "portfolio-desktop", "Portfolio page with filters by room type", "Portfolio with room filters"),
      mob("design-flow", "project-mobile", "A project case study on a phone", "Project page on a phone"),
      mob("design-flow", "process-mobile", "The five-step process on a phone", "The process"),
      tab("design-flow", "home-tablet", "Design Flow home page on a tablet", "Home on a tablet"),
      desk("design-flow", "project-desktop", "Gallery House project page with location, scope and size", "A project case study"),
    ],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const shotSize = {
  desktop: { width: 2000, height: 1250 },
  tablet: { width: 1200, height: 1727 },
  mobile: { width: 780, height: 1688 },
};
