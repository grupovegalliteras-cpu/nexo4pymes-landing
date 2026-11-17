import type { Metadata } from "next";
import { alternativas, idiomaOBase } from "@/lib/i18n";
import { ogArticulo } from "@/content/articulos";
import { esquemaMigas, grafoPagina } from "@/lib/esquema";
import { fijarIdioma } from "@/lib/idioma-servidor";
import Articulo from "./es.mdx";

/* ============================================================
   LA CONSULTA CON MÁS INTENCIÓN DE COMPRA DEL NICHO

   Medido el 17/11/2026 con el autocompletado de Google (es/ES):
   «whatsapp api precio» da 15 sugerencias y entre ellas está
   «whatsapp business api precio españa», que es exactamente nuestro
   comprador. El resto del racimo —cloud api precios, api oficial
   precio, twilio whatsapp api precio— es la misma pregunta con otras
   palabras. Quien la teclea ya ha decidido que quiere la API: solo
   quiere saber qué le va a costar.

   POR QUÉ NO DAMOS UNA CIFRA EN CÉNTIMOS, QUE ES LO QUE HACE TODO EL
   MUNDO. Porque al comprobarlo salieron números contradictorios: unas
   fuentes dan euros y otras dólares para España, y la tarifa solo
   puede cambiar el primer día de cada trimestre. Publicar un céntimo
   concreto es publicar algo que caduca y con lo que alguien va a
   presupuestar mal. El artículo da la ESTRUCTURA —las cuatro
   facturas, las reglas de la ventana de 24 horas, qué tiene tramo
   gratuito y qué no— que es lo que no caduca, y manda a la tabla de
   Meta para el número del día.

   CUIDADO CON NO CANIBALIZAR. /blog/chatbot-whatsapp-gratis va a
   «gratis» y /blog/cuanto-cuesta-un-agente-de-ia va al precio del
   PROVEEDOR. Este va solo a la factura de la API. Los tres se
   enlazan entre sí en vez de repetirse.

   Solo en español: ver el comentario de /blog/que-es-un-agente-de-ia.
   ============================================================ */

const RUTA = "/blog/whatsapp-business-api-precio";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = idiomaOBase((await params).lang);
  /* 46 caracteres. */
  const titulo = "WhatsApp Business API: cuánto cuesta de verdad";
  const descripcion =
    "Las cuatro facturas de la API de WhatsApp, por qué Meta no cobra el acceso, qué entra en los 1.000 mensajes gratis al mes y qué preguntar para comparar.";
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
                { nombre: "Precio de la API de WhatsApp", ruta: RUTA },
              ]),
            ]),
          ),
        }}
      />
    </>
  );
}
