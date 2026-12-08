import type { Metadata } from "next";
import { Empresa } from "@/components/site/empresa";
import { grafoPagina, urlAbsoluta } from "@/lib/esquema";
import { alternativas, idiomaOBase, tr, type Idioma } from "@/lib/i18n";

/* LA PORTADA.

   8 DE DICIEMBRE DE 2026 — DEJA DE SER LA LANDING DEL AGENTE.
   Montaba <Portada/>, que vendía el empleado de IA y nada más. Esa
   página sigue viva y entera en /agentes: aquí no se ha borrado, se
   ha mudado. Ahora la portada monta <Empresa/>, el catálogo visual
   de lo que hace la empresa: software a medida, IA, CRM, apps,
   integraciones, fichaje, paneles y webs.

   El motivo no fue de diseño. Están entrando clientes por
   recomendación y por contactos, y al abrir la web veían una sola
   cosa a 39 € al mes. Spec: docs/specs/web-nueva-portada-y-agentes.md.

   YA NO LLEVA FAQ ESTRUCTURADO. Las preguntas de PREGUNTAS son del
   agente de WhatsApp —qué pasa si el cliente insiste, si se nota que
   es un bot— y se fueron con él a /agentes. Un FAQ de agentes en una
   página que vende software a medida es un dato estructurado que no
   describe la página: Google lo ignora en el mejor caso y lo marca
   como engañoso en el peor. Cuando la portada tenga sus propias
   preguntas, se añaden aquí con esquemaFaq. */

const TITULO: Record<Idioma, string> = {
  es: "Software a medida, IA y CRM para pymes de Baleares",
  en: "Custom software, AI and CRM for small firms in the Balearics",
  de: "Individuelle Software, KI und CRM für Betriebe auf den Balearen",
};

const DESCRIPCION: Record<Idioma, string> = {
  es: "Desarrollamos el software que os quita el trabajo repetitivo: automatizaciones, CRM a medida, apps, asistentes de IA para WhatsApp, fichaje, paneles y webs. Equipo en Palma, presupuesto cerrado por escrito.",
  en: "We build the software that takes the repetitive work off your hands: automations, custom CRM, apps, AI assistants for WhatsApp, time tracking, dashboards and websites. Team in Palma, fixed quote in writing.",
  de: "Wir entwickeln die Software, die Ihnen die wiederkehrende Arbeit abnimmt: Automatisierung, individuelles CRM, Apps, KI-Assistenten für WhatsApp, Zeiterfassung, Dashboards und Websites. Team in Palma, Festpreis schriftlich.",
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = idiomaOBase((await params).lang);
  return {
    title: tr(lang, TITULO),
    description: tr(lang, DESCRIPCION),
    alternates: alternativas(lang, "/"),
    openGraph: {
      title: `${tr(lang, TITULO)} | Nexo4Pymes`,
      description: tr(lang, DESCRIPCION),
      url: urlAbsoluta(lang, "/"),
    },
  };
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = idiomaOBase((await params).lang);
  return (
    <>
      <Empresa lang={lang} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            grafoPagina([
              {
                "@type": "WebPage",
                "@id": urlAbsoluta(lang, "/") + "#pagina",
                url: urlAbsoluta(lang, "/"),
                name: tr(lang, TITULO),
                description: tr(lang, DESCRIPCION),
              },
            ]),
          ),
        }}
      />
    </>
  );
}
