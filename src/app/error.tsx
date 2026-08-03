"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main id="main-content" className="shell not-found"><p className="eyebrow">The map could not load</p><h1>A temporary error interrupted this page.</h1><p>No data has been submitted. You can retry the request safely.</p><button className="button button-dark" onClick={reset}>Try again</button></main>;
}
