import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import { getService, services } from "@/content/services";
import { img, altFor } from "@/content/portfolio";
import { pageMeta } from "@/lib/seo";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  return s ? pageMeta(s.title, s.description, `/services/${s.slug}`, s.images[0]) : {};
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  return (
    <>
      <PageHead title={s.name} lead={s.intro} crumbs={[["Services", "/services"], [s.name, `/services/${s.slug}`]]} />
      <section className="wrap split">
        <div>{s.body.map((p) => <p key={p}>{p}</p>)}<Link className="btn dk" href="/request-quote">Inquire about {s.name}</Link></div>
        <div><h2>What this covers</h2><ul>{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <h2>Related services</h2><ul>{s.related.map((r) => <li key={r}><Link href={`/services/${r}`}>{getService(r)?.name}</Link></li>)}</ul></div>
      </section>
      <section className="wrap grid">{s.images.map((f) => <div className="frame" key={f}><Image src={img(f)} alt={altFor(f)} fill sizes="(max-width:700px) 100vw, 33vw" /></div>)}</section>
      <Cta />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.description, areaServed: "Karachi", provider: { "@id": `${site.url}/#business` } }} />
    </>
  );
}
