import Link from "next/link";

export default function NotFound() {
  return <main id="main-content" className="shell not-found"><p className="eyebrow">404 · Outside the present map</p><h1>This page has not entered the legal economy index.</h1><p>Try the Opportunity Explorer, search the publication or return to the main map.</p><div className="button-row"><Link className="button button-dark" href="/opportunity-explorer">Open Opportunity Explorer</Link><Link className="text-link" href="/">Return home →</Link></div></main>;
}
