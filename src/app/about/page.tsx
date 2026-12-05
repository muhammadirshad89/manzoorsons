import Image from "next/image";
import PageHead from "@/components/PageHead";
import Cta from "@/components/Cta";
import { pageMeta } from "@/lib/seo";
import { img, altFor } from "@/content/portfolio";

export const metadata = pageMeta("About Us", "Manzoor Sons: caterers, decorators and tent manufacturers in Clifton, Karachi, with an 80-year business legacy.", "/about");

export default function About() {
  return (
    <>
      <PageHead title="About Manzoor Sons" lead="80 Years of Business Legacy" crumbs={[["About", "/about"]]} />
      <section className="wrap split">
        <div><p>Manzoor Sons Caterers Decorators &amp; Tent Manufacturers is based on Khayaban-e-Jami, Clifton, Karachi.</p>
          <p>Our work brings together decoration, catering, tents and marquees, and event management, so a celebration or formal function can be discussed as a whole.</p></div>
        <div className="frame tall"><Image src={img("green-wall-wedding-stage")} alt={altFor("green-wall-wedding-stage")} fill sizes="(max-width:800px) 100vw, 50vw" /></div>
      </section>
      <Cta />
    </>
  );
}
