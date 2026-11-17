import type { Metadata } from "next";
import { alternativas, idiomaOBase } from "@/lib/i18n";
import { ogArticulo } from "@/content/articulos";
import { esquemaMigas, grafoPagina } from "@/lib/esquema";
import { fijarIdioma } from "@/lib/idioma-servidor";
import Articulo from "./es.mdx";

/* ============================================================
   EL ARTÍCULO QUE COINCIDE CON EL PLAN QUE VENDEMOS

   Medido el 17/11/2026 con el autocompletado de Google (es/ES). De
   las 241 sugerencias de «chatbot whatsapp» hay un racimo pequeño
   pero limpísimo que nadie de la competencia ataca de frente:
   «chatbot whatsapp para agendar citas», «agendamento», «reservas»,
   «recordatorios», «google calendar», «whatsapp chatbot reminder».

   POR QUÉ ESTE Y NO «asistente virtual whatsapp», QUE TIENE 96. Porque
   esas 96 son casi todas navegación de marca —BBVA, Movistar,
   Bancolombia, IMSS, Renaper— de gente buscando el bot de OTRA
   empresa, y encima de LatAm. Es la misma trampa que «inteligencia
   artificial para pymes»: volumen que no es demanda nuestra. Ver
   openseo/competencia/demanda-agente-ia-2026-11-17.json.

   LO QUE LO HACE DISTINTO DE LOS DEMÁS ARTÍCULOS DEL NICHO. Que dice
   cuál es el único mensaje que se paga. El recordatorio de la cita
   sale fuera de la ventana de 24 horas, así que necesita plantilla
   aprobada, va en la categoría «utilidad» y NO tiene tramo gratuito,
   al revés que todo lo que el asistente contesta mientras hablan. No
   lo hemos visto escrito en ningún sitio en español, y es justo lo
   que descuadra la primera factura.

   Solo en español: ver el comentario de /blog/que-es-un-agente-de-ia.
   ============================================================ */

const RUTA = "/blog/chatbot-whatsapp-agendar-citas";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = idiomaOBase((await params).lang);
  /* 52 caracteres: cabe entero en Google. */
  const titulo = "Chatbot de WhatsApp para agendar citas: cómo funciona";
  const descripcion =
    "Cómo se monta una agenda por WhatsApp que escribe en tu calendario, por dónde se rompe y por qué el recordatorio es el único mensaje que se paga.";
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
                { nombre: "Agendar citas por WhatsApp", ruta: RUTA },
              ]),
            ]),
          ),
        }}
      />
    </>
  );
}
