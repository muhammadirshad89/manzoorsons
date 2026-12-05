import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import PublicGallery from "@/components/PublicGallery";
import Cta from "@/components/Cta";
import { getProject, projects } from "@/content/portfolio";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
// Re-read gallery changes at most every 5 minutes (admin edits also revalidate immediately).
export const revalidate = 300;
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const p = getProject((await params).slug);
  return p ? pageMeta(p.title, p.summary, `/portfolio/${p.slug}`, p.images[0].file) : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return <><PageHead title={p.title} lead={p.summary} crumbs={[["Portfolio", "/portfolio"], [p.title, `/portfolio/${p.slug}`]]} /><section className="wrap"><PublicGallery only={p.slug} filters={false} /></section><Cta /></>;
}
