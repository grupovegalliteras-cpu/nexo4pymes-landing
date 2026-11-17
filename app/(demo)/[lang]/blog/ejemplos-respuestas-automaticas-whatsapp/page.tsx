import type { Metadata } from "next";
import { alternativas, idiomaOBase } from "@/lib/i18n";
import { ogArticulo } from "@/content/articulos";
import { esquemaMigas, grafoPagina } from "@/lib/esquema";
import { fijarIdioma } from "@/lib/idioma-servidor";
import Articulo from "./es.mdx";

/* ============================================================
   LA COLA LARGA DEL ARTÍCULO QUE YA TENÍAMOS

   Medido el 17/11/2026 con el autocompletado de Google (es/ES): del
   racimo de «whatsapp business respuestas automaticas» (23 consultas)
   hay cuatro variantes que piden otra cosa que el tutorial —«ejemplos
   de respuestas automaticas para whatsapp business», «respuestas
   automáticas whatsapp business ejemplos», «... con opciones»,
   «como quitar respuestas automaticas»— y es lo único del racimo que
   /blog/respuestas-automaticas-whatsapp-business no responde.

   EL REPARTO, PARA QUE NO SE CANIBALICEN. El artículo viejo explica
   DÓNDE se activan y QUÉ PRINCIPIOS sigue un buen texto. Este da los
   TEXTOS, por tipo de negocio, para copiar y pegar. Se enlazan en los
   dos sentidos y ninguno repite al otro.

   POR QUÉ MERECE LA PENA UNA PÁGINA PARA ESTO. Porque es la consulta
   de más intención de todo el nicho: quien la teclea tiene el móvil
   en la mano y la pantalla de ajustes abierta. Y porque lo que hay
   publicado son listas de treinta plantillas genéricas de e-commerce
   que no sirven a un fontanero. Aquí los ejemplos son de oficios de
   servicios y de Mallorca, que es de donde salen nuestros casos.

   Incluye además la respuesta a «con opciones», que es una pregunta
   mal planteada: la app NO hace menús con botones, eso es la API. Esa
   corrección es la que lleva al lector al escalón siguiente sin
   venderle nada.

   Solo en español: ver el comentario de /blog/que-es-un-agente-de-ia.
   ============================================================ */

const RUTA = "/blog/ejemplos-respuestas-automaticas-whatsapp";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = idiomaOBase((await params).lang);
  /* 56 caracteres. */
  const titulo = "Ejemplos de respuestas automáticas para WhatsApp Business";
  const descripcion =
    "Textos listos para copiar de ausencia, bienvenida y respuestas rápidas para negocios de servicios, y por qué los menús con opciones no son de la app.";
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
                { nombre: "Ejemplos de respuestas automáticas", ruta: RUTA },
              ]),
            ]),
          ),
        }}
      />
    </>
  );
}
