import Link from "next/link";
import { site, address } from "@/content/site";
import { services } from "@/content/services";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap cols">
        <div><h2>Manzoor Sons</h2><p>{site.name}. {site.years} Years of Business Legacy.</p></div>
        <div><h3>Services</h3>{services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}</div>
        <div><h3>Visit & call</h3><p>{address}</p><a href={`tel:${site.phoneIntl}`}>{site.phoneDisplay}</a><p>{site.hours}</p></div>
        <div><h3>Follow</h3><a href={site.instagram} rel="noopener noreferrer" target="_blank">Instagram</a><a href={site.facebook} rel="noopener noreferrer" target="_blank">Facebook</a><a href={site.google} rel="noopener noreferrer" target="_blank">Google</a>
          <Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms & Conditions</Link><Link href="/cookie-policy">Cookie Policy</Link></div>
      </div>
      <div className="wrap credit">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>Design &amp; Develop By: Syyed Muhammad Irshad<br />WhatsApp: <a href="https://wa.me/923218100537" target="_blank" rel="noopener noreferrer">+923218100537</a></p>
      </div>
    </footer>
  );
}
