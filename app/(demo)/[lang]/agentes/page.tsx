import type { Metadata } from "next";
import { Portada, PREGUNTAS } from "@/components/site/portada";
import { esquemaFaq, grafoPagina, urlAbsoluta } from "@/lib/esquema";
import { alternativas, idiomaOBase, type Idioma } from "@/lib/i18n";

/* /AGENTES — LA LANDING DEL EMPLEADO DE IA.

   Es la portada de noviembre de 2026 tal cual, con su propia dirección.
   La portada pasa a ser el catálogo de la empresa —software a medida,
   IA, CRM, webs— y el agente necesita una página que no dependa de lo
   que haya en «/». Por eso los enlaces de precios, el menú y el blog
   apuntan aquí y no a «/#precios».
   Spec: docs/specs/web-nueva-portada-y-agentes.md.

   SE LLAMÓ /agentes-ia DEL 29/11 AL 08/12/2026. Esa dirección sigue
   viva con un 301 en next.config.mjs; no se quita.

   MIENTRAS LA PORTADA SIGA SIENDO ESTA MISMA PÁGINA, las dos dicen lo
   mismo. Cada una lleva su canónica; cuando entre la portada nueva, el
   duplicado desaparece solo. */

const TITULO: Record<Idioma, string> = {
  es: "Agente de IA para el WhatsApp de tu negocio",
  en: "An AI agent for your business WhatsApp",
  de: "Ein KI-Agent für das WhatsApp Ihres Betriebs",
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = idiomaOBase((await params).lang);
  return {
    title: TITULO[lang],
    alternates: alternativas(lang, "/agentes"),
    openGraph: { title: `${TITULO[lang]} | Nexo4Pymes`, url: urlAbsoluta(lang, "/agentes") },
  };
}

export default async function Agentes({ params }: { params: Promise<{ lang: string }> }) {
  const lang = idiomaOBase((await params).lang);
  return (
    <>
      <Portada lang={lang} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            grafoPagina([
              esquemaFaq(
                PREGUNTAS.map(([p, r]) => ({ p, r })),
                urlAbsoluta(lang, "/agentes") + "#faq",
                lang,
              ),
              {
                "@type": "WebPage",
                "@id": urlAbsoluta(lang, "/agentes") + "#pagina",
                url: urlAbsoluta(lang, "/agentes"),
                name: TITULO[lang],
              },
            ]),
          ),
        }}
      />
    </>
  );
}
