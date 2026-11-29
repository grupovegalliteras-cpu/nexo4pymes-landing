import type { Metadata } from "next";
import { Portada, PREGUNTAS } from "@/components/site/portada";
import { esquemaFaq, grafoPagina, urlAbsoluta } from "@/lib/esquema";
import { alternativas, idiomaOBase, type Idioma } from "@/lib/i18n";

/* /AGENTES-IA — LA LANDING DEL EMPLEADO DE IA.

   Es la portada de noviembre de 2026 tal cual, con su propia dirección.
   La portada va a pasar a vender la mejora de sistemas en empresas
   (ver NEXO/webs/nexo4pymes-nueva/spec.md) y el agente necesita una
   página que no dependa de lo que haya en «/». Por eso los enlaces de
   precios, el menú y el blog apuntan ya aquí y no a «/#precios».

   MIENTRAS LA PORTADA SIGA SIENDO ESTA MISMA PÁGINA, las dos dicen lo
   mismo. Cada una lleva su canónica; cuando cambie la portada, el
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
    alternates: alternativas(lang, "/agentes-ia"),
    openGraph: { title: `${TITULO[lang]} | Nexo4Pymes`, url: urlAbsoluta(lang, "/agentes-ia") },
  };
}

export default async function AgentesIa({ params }: { params: Promise<{ lang: string }> }) {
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
                urlAbsoluta(lang, "/agentes-ia") + "#faq",
                lang,
              ),
              {
                "@type": "WebPage",
                "@id": urlAbsoluta(lang, "/agentes-ia") + "#pagina",
                url: urlAbsoluta(lang, "/agentes-ia"),
                name: TITULO[lang],
              },
            ]),
          ),
        }}
      />
    </>
  );
}
