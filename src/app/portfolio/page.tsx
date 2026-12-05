import PageHead from "@/components/PageHead";
import PublicGallery from "@/components/PublicGallery";
import Cta from "@/components/Cta";
import { pageMeta } from "@/lib/seo";

// Re-read gallery changes at most every 5 minutes (admin edits also revalidate immediately).
export const revalidate = 300;
export const metadata = pageMeta("Portfolio & Gallery", "Photographs of weddings, Mehndi setups, marquees, dining and stages by Manzoor Sons.", "/portfolio");

export default function Portfolio() {
  return <><PageHead title="Our Portfolio" crumbs={[["Portfolio", "/portfolio"]]} /><section className="wrap"><PublicGallery /></section><Cta /></>;
}
