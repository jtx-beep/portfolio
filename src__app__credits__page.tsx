import type { Metadata } from "next";
import { Header, Footer } from "@/components/chrome";

export const metadata: Metadata = { title: "Photo credits", description: "Credits for the photos that appear in the project screenshots." };

const credits = [
  {
    project: "Lustre & Lace",
    photos: [
      { what: "Christmas campaign photos", who: "McFollis", url: "https://unsplash.com/photos/weXw7YClxAY" },
      { what: "Salon interior (about page)", who: "Greg Trowman", url: "https://unsplash.com/photos/jsuWg7IXx1k" },
    ],
  },
  {
    project: "The Table",
    photos: [
      { what: "Beef skewers (suya)", who: "Dennis Zhang", url: "" },
      { what: "Dumpling soup", who: "Kuali Nenek", url: "" },
      { what: "Fried plantain (dodo)", who: "Griffin Wooldridge", url: "" },
      { what: "Spring rolls", who: "Budi Puspa Wijaya", url: "" },
    ],
  },
];

export default function Credits() {
  return (
    <>
      <Header />
      <main id="main" className="wrap credits">
        <h1 className="section-title">Photo credits</h1>
        <p className="prose">
          The screenshots on this site show concept websites I built. Photos marked below are from Unsplash and used under the{" "}
          <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer">Unsplash License</a>. The other photos in the screenshots are sample images used only to demonstrate the designs.
        </p>
        {credits.map((c) => (
          <section key={c.project} className="credits-group" aria-label={c.project}>
            <h2>{c.project}</h2>
            <ul>
              {c.photos.map((p) => (
                <li key={p.what}>
                  {p.what}: photo by{" "}
                  {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">{p.who}</a> : p.who} on{" "}
                  <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Unsplash</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
