import { notFound } from "next/navigation";
import { getPortfolioContent } from "@/lib/notion/content";
import { ProjectDetailBody } from "@/components/projects/ProjectDetailBody/ProjectDetailBody";

// A new project added in Notion after the last deploy won't be in this list,
// but `dynamicParams` defaults to true, so its /projects/<slug> route still
// renders on demand on first request and gets cached from then on.
export async function generateStaticParams() {
  const content = await getPortfolioContent();
  return content.es.proj.items.map((item) => ({ slug: item.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = await getPortfolioContent();
  const slugs = content.es.proj.items.map((item) => item.slug);
  if (!slugs.includes(slug)) notFound();

  return <ProjectDetailBody slug={slug} />;
}
