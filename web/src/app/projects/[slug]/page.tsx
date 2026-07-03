import { notFound } from "next/navigation";
import { content } from "@/data/content";
import { ProjectDetailBody } from "@/components/projects/ProjectDetailBody/ProjectDetailBody";

const SLUGS = content.es.proj.items.map((item) => item.slug);

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!SLUGS.includes(slug)) notFound();

  return <ProjectDetailBody slug={slug} />;
}
