import Link from "next/link";
export default function NotFound() {
  return <section className="wrap narrow notfound"><h1>Page not found</h1><p>The page may have moved.</p><Link className="btn dk" href="/">Return home</Link></section>;
}
