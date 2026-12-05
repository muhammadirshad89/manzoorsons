"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="wrap narrow"><h1>Something went wrong</h1><button className="btn dk" onClick={reset}>Try again</button></section>;
}
