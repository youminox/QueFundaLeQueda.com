import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  const params: Array<{ slug: string; page: string }> = [];
  for (const c of CLUSTERS) {
    const count = getPublishedArticlesByCluster(c.id).length;
    const pages = Math.max(1, Math.ceil(count / ITEMS_PER_HUB_PAGE));
    for (let p = 2; p <= pages; p++) {
      params.push({ slug: c.id, page: String(p) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}): Promise<Metadata> {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  if (!cluster) return { title: "No encontrado", robots: { index: false, follow: false } };
  const num = Number(page);
  return {
    title: `${cluster.name} — Página ${num}`,
    description: `${cluster.metaDescription} Página ${num}.`,
    alternates: { canonical: `${SITE_URL}/${cluster.id}/pagina/${num}/` },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  if (!cluster) notFound();

  const num = Number(page);
  const articles = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(num) || num < 2 || num > totalPages) notFound();

  return (
    <ClusterHubView
      cluster={cluster}
      title={`${cluster.name} — Página ${num}`}
      description={cluster.description}
      articles={articles}
      currentPage={num}
      basePath={`/${cluster.id}`}
    />
  );
}
