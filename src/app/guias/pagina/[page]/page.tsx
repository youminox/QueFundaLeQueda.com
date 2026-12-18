import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  const total = getPublishedArticleIndex().length;
  const pages = Math.max(1, Math.ceil(total / ITEMS_PER_HUB_PAGE));
  return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => ({
    page: String(i + 2),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const num = Number(page);
  return {
    title: `Guías y Comparativas — Página ${num}`,
    description: `Listado paginado (página ${num}) de análisis, reseñas y guías de compatibilidad de fundas para tablets y eReaders.`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${num}/` },
    robots: { index: true, follow: true },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const num = Number(page);
  const articles = getPublishedArticleIndex();
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));

  if (!Number.isInteger(num) || num < 2 || num > totalPages) {
    notFound();
  }

  return (
    <ClusterHubView
      title={`Guías y comparativas — Página ${num}`}
      description="Índice completo de análisis de fundas, teclados, protectores de pantalla, lápices digitales y matrices de compatibilidad."
      articles={articles}
      currentPage={num}
      basePath="/guias"
    />
  );
}
