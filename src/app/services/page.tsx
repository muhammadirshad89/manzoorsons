import PageHead from "@/components/PageHead";
import ServiceCards from "@/components/ServiceCards";
import Cta from "@/components/Cta";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Our Services", "Wedding decoration, event management, catering, marquee and tent services, corporate and private events in Karachi.", "/services");

export default function Services() {
  return <><PageHead title="Our Services" crumbs={[["Services", "/services"]]} /><section className="wrap"><ServiceCards /></section><Cta /></>;
}
