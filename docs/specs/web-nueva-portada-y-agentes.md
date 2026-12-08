# Nexo4Pymes: la portada pasa a ser la empresa, y los agentes a `/agentes`

Spec del 08/12/2026. Sustituye y concreta el borrador de
`NEXO/webs/nexo4pymes-nueva/spec.md` (29/11/2026) en lo que toca a la portada.
Lo que ese borrador decidía sobre CentralAvisos, redirecciones, ayuda del Govern
y riesgos sigue vigente tal cual.

## El problema que arregla

Están llegando clientes por otros canales (recomendación, Priora, contactos).
Cuando entran en nexo4pymes.com ven **una sola cosa**: un agente de IA para
WhatsApp a 39 € al mes. No ven que también hacemos software a medida, CRM,
integraciones, apps o webs. La web está vendiendo menos de lo que el equipo
sabe hacer, y lo hace parecer más pequeño de lo que es.

## La decisión

| Dirección | Qué es a partir de ahora |
|---|---|
| `/` | **Nexo4Pymes como empresa**: desarrollo de software a medida para pymes, implantación y mejora con IA, y algo de diseño web. Un catálogo visual de lo que podemos hacer. |
| `/agentes` | El empleado de IA para WhatsApp, tal como está hoy en `/agentes-ia`: su propia sección, con su oferta y sus precios. |
| `/agentes-ia` | Redirección 301 a `/agentes`. Ya está publicada y enlazada desde cinco artículos. |

Los agentes de IA **no desaparecen ni se rebajan**: pasan a ser una entrada del
catálogo, la que está más desarrollada y la única con tarifa publicada.

## Cómo tiene que ser la portada

La maqueta aprobada es `NEXO/webs/nexo4pymes-nueva/maqueta/index.html`, hecha el
29/11/2026. Se porta a Next.js; no se rediseña.

Reglas que vienen del encargo, y que mandan sobre cualquier impulso de añadir:

1. **Visual, no documental.** Se entiende pasando el dedo, sin leer párrafos.
2. **Corta.** Si una sección no se gana el sitio, fuera.
3. **No sobrecargada.** Nada de muros de texto, ni listas de quince cosas, ni
   tres llamadas a la acción distintas en la misma pantalla.
4. Cada bloque empieza por **el problema del cliente**, no por el nombre del
   servicio. Eso ya está así en la maqueta.

## El catálogo de la portada

Son los bloques que ya trae la maqueta:

| Bloque | Qué resuelve |
|---|---|
| Automatización de tareas | Se copia el mismo dato en tres sitios |
| IA y WhatsApp → `/agentes` | Mensajes que se quedan sin contestar |
| CRM a medida | Clientes y presupuestos repartidos |
| Fichaje de trabajadores | Las horas se cuadran a mano |
| Paneles de control | Los números llegan tarde |
| Web, SEO y ficha de Google | No aparecen cuando les buscan |

**Regla que no se salta:** la portada solo promete lo que se puede entregar hoy.
Antes de publicar, cada bloque queda como «lo hacemos» o se quita. No se publica
un bloque «por si cae».

## Precios

Solo `/agentes` publica tarifa (39 / 169 / 290 €). La portada y el resto del
catálogo no publican precio: diagnóstico y presupuesto cerrado por escrito. Es
lo que ya decía el borrador del 29/11.

## Lo que no se puede perder

- Las redirecciones 301 que ya hay en `next.config.mjs`, más la nueva de
  `/agentes-ia`.
- Los cinco artículos que enlazan a `/agentes-ia#precios`: se repuntan a
  `/agentes#precios`.
- Blog, `/verifactu`, `/obligaciones`, `/plantillas/registro-de-jornada`,
  `/legal`, `/concesia`: contenido intacto.
- Banner de cookies con consentimiento previo. Datos estructurados, mapa del
  sitio, `robots` y `llms.txt`.
- Sin testimonios ni cifras inventadas. En fichaje, no escribir «homologado» ni
  «cumple la ley».
- Las tres versiones de idioma (es/en/de) siguen respondiendo. El texto nuevo
  se escribe primero en español.

## Riesgo real

La portada de hoy es la que Google tiene indexada y la que apuntan los anuncios.
Cambiarla de tema reinicia su posicionamiento. Se acepta a sabiendas: la portada
actual lleva 28 días con 12 clics, así que no hay posición que proteger. Lo que
sí hay que revisar antes de publicar es **a dónde apuntan las campañas**.

## Se da por terminado cuando

- [ ] `/` es el catálogo visual y no menciona tarifas.
- [ ] `/agentes` es la landing de hoy, con sus precios, y `/agentes-ia`
      redirige con 301.
- [ ] Ningún enlace interno apunta a `/agentes-ia`.
- [ ] Se puede pedir un diagnóstico por WhatsApp y por formulario, y llega.
- [ ] Se ve bien en móvil, con teclado y con «reducir movimiento».
- [ ] Alex y Jaume han revisado los textos del catálogo bloque por bloque.

## Preguntas abiertas (no bloquean la estructura, sí los textos)

1. ¿Qué servicios del catálogo están **disponibles hoy** y cuáles son «bajo
   proyecto»? Hasta tener respuesta, se escriben en neutro.
2. ¿Hay clientes pagando el asistente de WhatsApp? Si los hay, sus condiciones
   siguen publicadas.
3. ¿Quién factura? La web dice «S.L. en constitución».
