import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Todas las Guías y Comparativas de Fundas",
  description: `Explora todas las guías técnicas de identificación, compatibilidad, reseñas y comparativas de fundas y accesorios publicadas en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/guias/` },
  robots: { index: true, follow: true },
};

export default function GuiasPage() {
  const articles = getPublishedArticleIndex();
  return (
    <ClusterHubView
      title="Todas las guías y comparativas"
      description="Índice completo de análisis de fundas, teclados, protectores de pantalla, lápices digitales y matrices de compatibilidad para tablets y lectores electrónicos."
      articles={articles}
      currentPage={1}
      basePath="/guias"
    />
  );
}
