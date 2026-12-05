import Link from "next/link";
import { address, mapQuery, site } from "@/content/site";

export default function ContactBlock() {
  return (
    <section className="wrap contact">
      <div>
        <h2>Visit or call us</h2>
        <p>{address}</p>
        <p><a href={`tel:${site.phoneIntl}`}>{site.phoneDisplay}</a></p>
        <p>{site.hours}</p>
        <p><a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a> · <a href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></p>
        <Link className="btn dk" href="/request-quote">Send an inquiry</Link>
      </div>
      <iframe title="Map showing Manzoor Sons address area" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} />
    </section>
  );
}
