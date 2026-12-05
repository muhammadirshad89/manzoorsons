import PageHead from "@/components/PageHead";
import Gallery from "@/components/Gallery";
import Cta from "@/components/Cta";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Portfolio & Gallery", "Photographs of weddings, Mehndi setups, marquees, dining and stages by Manzoor Sons.", "/portfolio");

export default function Portfolio() {
  return <><PageHead title="Our Portfolio" crumbs={[["Portfolio", "/portfolio"]]} /><section className="wrap"><Gallery /></section><Cta /></>;
}
