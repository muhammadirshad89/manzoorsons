import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ServiceCards from "@/components/ServiceCards";
import PublicGallery from "@/components/PublicGallery";
import Cta from "@/components/Cta";
import ContactBlock from "@/components/ContactBlock";
import { img } from "@/content/portfolio";

// Re-read gallery changes at most every 5 minutes (admin edits also revalidate immediately).
export const revalidate = 300;
export const metadata: Metadata = { alternates: { canonical: "/" } };

const why = [["Established legacy","80 years of business legacy."],["Event planning","Discussion of layout, timings and requirements."],["Decoration","Stages, florals, drapery and lighting."],["Catering","Buffet service and table settings."],["Tents & infrastructure","Tent manufacturing, marquees and stages."]];
const steps = ["Share Your Event Requirements","Discuss Your Vision","Plan Your Event","Make Your Celebration Memorable"];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image src={img("floral-canopy-night-dining")} alt="Night dinner under a canopy of hanging white flowers" fill priority sizes="100vw" />
        <div className="wrap">
          <p className="eyebrow">80 Years of Business Legacy · Karachi</p>
          <h1>Crafting Extraordinary Events for Generations</h1>
          <p>Wedding decoration, catering, marquees and event management, backed by 80 years of experience.</p>
          <div className="actions"><Link className="btn" href="/portfolio">Explore Our Work</Link><Link className="btn ghost" href="/request-quote">Plan Your Event</Link></div>
        </div>
      </section>
      <section className="wrap legacy">
        <p className="numeral" aria-hidden="true">80</p>
        <div><h2>80 Years of Experience</h2><p>Manzoor Sons Caterers Decorators &amp; Tent Manufacturers brings an 80-year business legacy to celebrations and formal occasions, from its base in Clifton, Karachi.</p><Link href="/about" className="more">About Manzoor Sons →</Link></div>
      </section>
      <section className="wrap"><h2>Our Services</h2><ServiceCards /></section>
      <section className="dark"><div className="wrap"><h2>Featured Portfolio</h2><PublicGallery limit={9} /><Link href="/portfolio" className="more">See the full portfolio →</Link></div></section>
      <section className="wrap"><h2>Why Choose Manzoor Sons</h2><ul className="why">{why.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ul></section>
      <section className="wrap"><h2>Our Process</h2><ol className="steps">{steps.map((s) => <li key={s}>{s}</li>)}</ol></section>
      {/* Testimonials appear here once genuine ones can be entered in the admin panel (Phase 3). */}
      <Cta />
      <ContactBlock />
    </>
  );
}
