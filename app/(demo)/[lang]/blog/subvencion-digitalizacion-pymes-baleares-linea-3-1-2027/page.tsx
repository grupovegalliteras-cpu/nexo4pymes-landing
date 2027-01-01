import type { Metadata } from "next";
import { alternativas, idiomaOBase, tr } from "@/lib/i18n";
import { ogArticulo } from "@/content/articulos";
import { esquemaMigas, grafoPagina } from "@/lib/esquema";
import { fijarIdioma } from "@/lib/idioma-servidor";
import Articulo from "./es.mdx";

const RUTA = "/blog/subvencion-digitalizacion-pymes-baleares-linea-3-1-2027";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = idiomaOBase((await params).lang);
  const titulo = tr(lang, {
    es: "Subvención de digitalización para pymes en Baleares 2027: Línea 3.1 (hasta 6.000 €) | Nexo4Pymes",
    en: "Digitalisation grant for SMEs in the Balearic Islands 2027: Line 3.1 (up to €6,000)",
    de: "Digitalisierungszuschuss für KMU auf den Balearen 2027: Linie 3.1 (bis zu 6.000 €)",
  });
  const descripcion = tr(lang, {
    es: "Cómo funciona la Línea 3.1 del Govern balear (abre el 22 de enero de 2027 por orden de entrada): qué cubre, quién queda fuera y qué hay que adelantar.",
    en: "How the Balearic Government Line 3.1 grant works (opens 22 January 2027, first-come first-served): what it covers, exclusions and upfront costs.",
    de: "Wie die Linie 3.1 der Balearen-Regierung funktioniert (Start am 22. Januar 2027 nach Eingangsreihenfolge): Förderumfang, Ausschlüsse und Vorfinanzierung.",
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
                { nombre: "Subvención digitalización Baleares 2027 (Línea 3.1)", ruta: RUTA },
              ]),
            ]),
          ),
        }}
      />
    </>
  );
}
