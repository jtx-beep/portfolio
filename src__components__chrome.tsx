import Link from "next/link";
import { site, whatsappLink, phoneLink, emailLink } from "@/data/site";
import { WhatsAppIcon } from "./icons";

export function Header() {
  return (
    <header className="header wrap">
      <Link href="/" className="wordmark" aria-label={`${site.name}, home`}>
        <span className="wordmark-mark" aria-hidden="true">{site.initials}</span>
        <span className="wordmark-name">{site.name}</span>
      </Link>
      <nav aria-label="Main" className="nav">
        <Link href="/#work" className="nav-link">Work</Link>
        <Link href="/#about" className="nav-link nav-hide-sm">About</Link>
        <Link href="/#contact" className="nav-link nav-hide-sm">Contact</Link>
        <a href={whatsappLink} className="btn btn-accent btn-sm" target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={18} />
          <span>WhatsApp<span className="nav-hide-sm"> me</span></span>
        </a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p className="footer-name">{site.name}</p>
        <ul className="footer-links" aria-label="Contact">
          <li><a href={whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          <li><a href={phoneLink}>{site.contact.phoneDisplay}</a></li>
          <li><a href={emailLink}>{site.contact.email}</a></li>
        </ul>
        <p className="footer-note">
          The projects shown are concept builds for invented brands. Some screenshots include photos from Unsplash: see{" "}
          <Link href="/credits">photo credits</Link>.
        </p>
        <p className="footer-note">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
