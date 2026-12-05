import Link from "next/link";
import { site } from "@/content/site";

export default function Cta() {
  return (
    <section className="cta"><div className="wrap">
      <h2>Let’s Create Something Extraordinary Together.</h2>
      <div className="actions"><Link className="btn" href="/request-quote">Plan Your Event</Link><a className="btn ghost" href={`tel:${site.phoneIntl}`}>Call {site.phoneDisplay}</a></div>
    </div></section>
  );
}
