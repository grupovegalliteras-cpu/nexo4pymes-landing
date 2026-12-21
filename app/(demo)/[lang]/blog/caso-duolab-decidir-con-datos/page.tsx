import type { Metadata } from "next";
import { alternativas, idiomaOBase, tr } from "@/lib/i18n";
import { ogArticulo } from "@/content/articulos";
import { esquemaMigas, grafoPagina } from "@/lib/esquema";
import { fijarIdioma } from "@/lib/idioma-servidor";
import Articulo from "./es.mdx";

/* ============================================================
   SOLO EN ESPAÑOL, por lo mismo que el resto de artículos nuevos:
   /en y /de son noindex desde noviembre de 2026. Ver
   que-es-un-agente-de-ia/page.tsx, donde está el razonamiento entero.

   LAS CIFRAS SON DE UN DÍA CONCRETO. Se comprobaron en duolablol.com
   el 21/12/2026 (datos del parche 26.23). Duolab se actualiza con cada
   parche: si se cambian aquí, hay que rehacer también la captura
   (public/assets/blog/duolab-ranking-duos.jpg), con otro nombre.
   ============================================================ */

const RUTA = "/blog/caso-duolab-decidir-con-datos";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = idiomaOBase((await params).lang);
  const titulo = tr(lang, {
    es: "Decidir con datos en una pyme: el caso Duolab | Nexo4Pymes",
    en: "Data-driven decisions in a small business: the Duolab case",
    de: "Mit Daten entscheiden im kleinen Betrieb: der Fall Duolab",
  });
  const descripcion = tr(lang, {
    es: "Hicimos Duolab, una web que analiza 375.000 partidas de League of Legends. Tres lecciones sobre datos que sirven para cualquier pyme.",
    en: "We built Duolab, a site that analyses 375,000 League of Legends matches. Three lessons about data that apply to any small business.",
    de: "Wir haben Duolab gebaut, eine Website, die 375.000 Partien League of Legends auswertet. Drei Lektionen über Daten für jeden kleinen Betrieb.",
  });
  return {
    title: { absolute: titulo },
    description: descripcion,
    alternates: alternativas(lang, RUTA),
    openGraph: ogArticulo(lang, RUTA, { titulo, descripcion }),
  };
}

export default async function Pagina({ params }: { params: Promise<{ lang: string }> }) {
  const lang = idiomaOBase((await params).lang);
  fijarIdioma(lang);
  return (
    <>
      <Articulo />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            grafoPagina([
              esquemaMigas(lang, [
                { nombre: "Blog", ruta: "/blog" },
                { nombre: "Decidir con datos: el caso Duolab", ruta: RUTA },
              ]),
            ]),
          ),
        }}
      />
    </>
  );
}
