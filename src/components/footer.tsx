import Link from "next/link";
import { navItems } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link className="footer-wordmark" href="/">Money in the Law</Link>
          <p>Careers, businesses and opportunities in the legal economy.</p>
          <p className="footer-note">Nigeria-centred. Jurisdiction-conscious. Globally relevant.</p>
        </div>
        <div>
          <h2>Desks</h2>
          {navItems.slice(0, 7).map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
        </div>
        <div>
          <h2>Institution</h2>
          <Link href="/about">About</Link>
          <Link href="/editorial-standards">Editorial standards</Link>
          <Link href="/ethics">Ethics and opportunity</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h2>Legal</h2>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/feed.xml">Editorial feed</Link>
        </div>
      </div>
      <div className="shell footer-base">
        <p>© {new Date().getFullYear()} Money in the Law.</p>
        <p>Professional intelligence, not a promise of income or personalised legal advice.</p>
      </div>
    </footer>
  );
}
