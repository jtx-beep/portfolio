// Your details. Change anything here and the whole site updates.

export const site = {
  name: "Ubachukwu C. Justus",
  // The name split over two lines in the big heading on the home page.
  nameLines: ["Ubachukwu", "C. Justus"],
  firstName: "Justus",
  initials: "UCJ",
  role: "Web designer & developer",
  location: "Nigeria",
  intro:
    "I design and build websites for businesses that sell, take bookings and answer customers on WhatsApp. Online stores with real payments, restaurant sites that fill tables, studio sites that win the client before the first call.",
  about: [
    "I'm Justus, a web designer and developer. I take a business from a conversation on WhatsApp to a fast, polished website it can run itself.",
    "I write the code myself, so nothing is held together by plugins. Every site I hand over works well on a phone, loads fast on mobile data, and comes with a simple way to change prices, photos and text without calling me.",
    "After launch I stay on WhatsApp for fixes and new ideas.",
  ],
  // Change the site's address here after you connect a domain (used for link previews).
  url: "https://ucj-portfolio.vercel.app",
  contact: {
    phoneDisplay: "0806 571 3420",
    phoneIntl: "+2348065713420",
    whatsapp: "2348065713420",
    whatsappMessage: "Hi Justus, I saw your portfolio and I'd like to talk about a website.",
    email: "harryreid485@gmail.com",
  },
};

export const whatsappLink = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(site.contact.whatsappMessage)}`;
export const phoneLink = `tel:${site.contact.phoneIntl}`;
export const emailLink = `mailto:${site.contact.email}?subject=${encodeURIComponent("Website enquiry")}`;
