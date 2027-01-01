import type { Metadata } from "next";
import { alternativas, idiomaOBase, tr } from "@/lib/i18n";
import { ogArticulo } from "@/content/articulos";
import { esquemaMigas, grafoPagina } from "@/lib/esquema";
import { fijarIdioma } from "@/lib/idioma-servidor";
import Articulo from "./es.mdx";

const RUTA = "/blog/conectar-web-holded-instaladores-por-zona";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = idiomaOBase((await params).lang);
  const titulo = tr(lang, {
    es: "Cómo conectar tu web, Holded y tus instaladores sin vivir en Excel ni WhatsApp | Nexo4Pymes",
    en: "How to connect your website, Holded and field installers without spreadsheets or WhatsApp",
    de: "Website, Holded und Monteure verbinden — ohne Excel-Listen und WhatsApp-Chaos",
  });
  const descripcion = tr(lang, {
    es: "Cuando vendes instalaciones o servicios técnicos por zonas, copiar pedidos a mano de la web a Holded y liquidar subcontratados en Excel te frena el verano. Así se arregla.",
    en: "When you sell installations or technical services by zone, copying orders from your website to Holded and calculating commissions in Excel breaks in peak season.",
    de: "Wenn Sie Installationen nach Regionen anbieten, bremst das manuelle Kopieren zwischen Website, Holded und Excel Ihr Wachstum. So lässt sich das sauber lösen.",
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
                { nombre: "Conectar web, Holded e instaladores por zona", ruta: RUTA },
              ]),
            ]),
          ),
        }}
      />
    </>
  );
}
