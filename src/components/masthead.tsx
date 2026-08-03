"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { navItems } from "@/lib/site";

export function Masthead() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const close = () => dialog?.close();
    dialog?.addEventListener("click", (event) => {
      if (event.target === dialog) close();
    });
    return () => dialog?.removeEventListener("close", close);
  }, []);

  return (
    <header className="masthead">
      <div className="masthead-top shell">
        <form action="/search" className="masthead-search" role="search">
          <label className="sr-only" htmlFor="masthead-query">Search Money in the Law</label>
          <span aria-hidden="true">⌕</span>
          <input id="masthead-query" name="q" placeholder="Search" type="search" />
        </form>
        <Link className="wordmark" href="/" aria-label="Money in the Law, home">
          <span>Money</span> <i>in the</i> <span>Law</span>
        </Link>
        <div className="masthead-actions">
          <Link className="subscribe-link" href="/#newsletter">Subscribe</Link>
          <button className="menu-trigger" type="button" onClick={() => dialogRef.current?.showModal()} aria-label="Open navigation">
            Menu
          </button>
        </div>
      </div>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <div className="shell nav-inner">
          {navItems.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
        </div>
      </nav>
      <dialog className="mobile-menu" ref={dialogRef} aria-label="Site navigation">
        <div className="mobile-menu-panel">
          <div className="mobile-menu-head">
            <span className="wordmark-small">Money in the Law</span>
            <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close navigation">Close</button>
          </div>
          <form action="/search" className="mobile-search" role="search">
            <label htmlFor="mobile-query">Search the legal economy</label>
            <div><input id="mobile-query" name="q" type="search" /><button type="submit">Search</button></div>
          </form>
          <nav aria-label="Mobile navigation">
            {navItems.map(([label, href], index) => (
              <Link href={href} key={href} onClick={() => dialogRef.current?.close()}>
                <span>{String(index + 1).padStart(2, "0")}</span>{label}
              </Link>
            ))}
          </nav>
          <Link className="button button-dark" href="/opportunity-explorer" onClick={() => dialogRef.current?.close()}>
            Open Opportunity Explorer
          </Link>
        </div>
      </dialog>
    </header>
  );
}
