import { site } from "@/content/site";

export default function FloatingContact() {
  return site.whatsapp
    ? <a className="float" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
    : <a className="float" href={`tel:${site.phoneIntl}`}>Call us</a>;
}
