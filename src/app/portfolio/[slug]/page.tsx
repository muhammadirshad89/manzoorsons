import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import Gallery from "@/components/Gallery";
import Cta from "@/components/Cta";
import { getProject, projects } from "@/content/portfolio";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const p = getProject((await params).slug);
  return p ? pageMeta(p.title, p.summary, `/portfolio/${p.slug}`, p.images[0].file) : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return <><PageHead title={p.title} lead={p.summary} crumbs={[["Portfolio", "/portfolio"], [p.title, `/portfolio/${p.slug}`]]} /><section className="wrap"><Gallery only={p.slug} filters={false} /></section><Cta /></>;
}
