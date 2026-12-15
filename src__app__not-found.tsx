import Link from "next/link";
import { Header, Footer } from "@/components/chrome";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap notfound">
        <h1 className="section-title">This page doesn&apos;t exist.</h1>
        <p>The link may be old or mistyped. The work and contact details are on the home page.</p>
        <div className="actions"><Link href="/" className="btn btn-ghost">Go to the home page</Link></div>
      </main>
      <Footer />
    </>
  );
}
