import NextLink from "next/link";
import { ContactDock, SiteFooter, SiteNav } from "@/components/site/chrome";
import { EmpresaEscena } from "@/components/site/empresa-escena";
import { Revelar } from "@/components/site/revelar";
import { AYUDA } from "@/content/producto";
import { marca } from "@/content/marca";
import { conIdioma, tr, type Idioma } from "@/lib/i18n";
import { waLink } from "@/lib/whatsapp";

/* ============================================================
   LA PORTADA: NEXO4PYMES COMO EMPRESA

   8 DE DICIEMBRE DE 2026. Hasta hoy la portada era la landing del
   agente de WhatsApp: 39 € al mes y nada más. El problema no era de
   diseño. Era que están entrando clientes por recomendación y por
   contactos, y al abrir la web veían UNA cosa. No veían el software
   a medida, ni el CRM, ni las integraciones, ni las apps, ni las
   webs. La web vendía menos de lo que el equipo sabe hacer y hacía
   parecer la empresa más pequeña de lo que es.

   Ahora la portada es el catálogo de la empresa y el agente tiene su
   propia dirección en /agentes, con sus precios intactos.
   Spec: docs/specs/web-nueva-portada-y-agentes.md.

   LAS TRES REGLAS DEL ENCARGO, QUE MANDAN SOBRE CUALQUIER GANA DE
   AÑADIR MÁS COSAS:
     1. Visual, no documental: se entiende pasando el dedo.
     2. Corta. Si una sección no se gana el sitio, fuera.
     3. No sobrecargada: ni muros de texto ni tres botones distintos
        en la misma pantalla. Todos los botones verdes van al mismo
        WhatsApp.

   Y UNA MÁS, QUE VIENE DE UN ERROR CARO: cada bloque empieza por el
   problema del cliente, no por el nombre del servicio. El catálogo
   anterior (104 páginas de módulos y sectores) hizo 0 clics
   comerciales en 90 días escribiéndolo al revés.

   AQUÍ NO HAY PRECIOS, A PROPÓSITO. El único precio publicado de la
   web está en /agentes. Lo demás es presupuesto cerrado por escrito
   después de un diagnóstico: poner una cifra «desde» en un CRM a
   medida es prometer lo que no se sabe todavía.

   NADA DE TESTIMONIOS NI CIFRAS DE CLIENTES. No los hay. La escena
   del hero lleva escrito debajo que es un ejemplo ilustrativo, y en
   fichaje no se escribe «homologado» ni «cumple la ley», porque eso
   no lo decide una web.
   ============================================================ */

type Props = { lang: Idioma };

/* El texto entero de la página, los tres idiomas juntos. Está aquí y no
   en content/ porque no lo comparte nadie más: es esta página. */
const T = {
  es: {
    nav: [
      ["Qué desarrollamos", "/#soluciones"],
      ["Cómo trabajamos", "/#metodo"],
      ["Ayuda del Govern", "/#ayuda"],
    ],
    sello: "Software a medida para empresas de Baleares",
    h1: "¿Cuántas horas pierde vuestro equipo delante del ordenador?",
    subA: "Copiar pedidos, hacer presupuestos, contestar mensajes, cuadrar horas. ",
    subB: "Desarrollamos el software que lo hace por vosotros",
    subC: ": automatizaciones, CRM, apps e inteligencia artificial.",
    ctaNav: "Pedid el diagnóstico",
    ctaWa: "Hablar por WhatsApp",
    ctaVer: "Ver qué desarrollamos",
    garantias: ["Presupuesto cerrado por escrito", "Equipo en Palma", "Os enseñamos a usarlo"],
    tira: [
      "CRM a medida",
      "Automatizaciones",
      "Apps para empresas",
      "Inteligencia artificial",
      "Fichaje",
      "Integraciones",
      "Webs y SEO",
      "Paneles de control",
    ],
    tiraAria:
      "Lo que desarrollamos: CRM a medida, automatizaciones, apps para empresas, inteligencia artificial, fichaje, integraciones, webs y SEO",
    solucionesH2: "¿Qué os está quitando tiempo?",
    solucionesP: "Elegid lo que más pesa. No hace falta cambiarlo todo a la vez.",
    piezas: {
      auto: ["Automatización de tareas", "Copiamos el mismo dato en tres sitios.", "Los documentos se preparan solos a partir del primero."],
      ia: ["IA y WhatsApp", "Contestar mensajes nos come el día.", "Un asistente responde y os pasa lo importante."],
      crm: ["CRM a medida", "Los clientes están en un Excel.", "Clientes, presupuestos e historial en un solo sitio."],
      fichaje: ["Fichaje de trabajadores", "Cuadramos las horas a fin de mes.", "Cada uno ficha desde el móvil."],
      paneles: ["Paneles de control", "Sabemos cómo fue el mes cuando ya pasó.", "Las cifras, al día."],
      web: ["Web, SEO y ficha de Google", "Al buscarnos, no salimos.", "Web rápida y segura, y una ficha de Google cuidada."],
    },
    verAgente: "Ver el asistente de WhatsApp",
    flujo: ["Pedido", "Albarán", "Factura"],
    chatPieza: ["¿Tenéis hueco esta semana?", "Sí: jueves a las 10:30 o viernes a las 9:00."],
    tablero: ["Nuevo", "Presupuesto", "Ganado"],
    reloj: "Entrada registrada",
    fichaEmpresa: "Vuestra empresa",
    fichaPie: "Abierto · Palma · Cómo llegar",
    empezarH3: "¿No sabéis por dónde empezar?",
    empezarP: "Para eso está el asesoramiento: revisamos lo que tenéis y os decimos qué arreglar primero.",
    empezarCta: "Contádnoslo",
    extras: ["Apps para el equipo", "Conexión entre programas", "Correo corporativo y seguridad"],
    metodoH2: "Primero entender, después tocar.",
    metodoP: "Cada proyecto tiene su presupuesto, y lo veis por escrito antes de empezar.",
    pasos: [
      ["Nos escribís", "Por WhatsApp, en dos líneas: a qué os dedicáis y qué os frena."],
      ["Diagnóstico", "Vemos cómo trabajáis y escribimos qué conviene arreglar primero."],
      ["Presupuesto por fases", "Alcance y precio cerrados. Se aprueba antes de empezar."],
      ["Funcionando", "Lo instalamos, lo enseñamos al equipo y seguimos cerca."],
    ],
    ayudaH2: (max: string) => `Hasta ${max} € del Govern para digitalizar vuestra empresa.`,
    ayudaP:
      "La convocatoria incluye CRM, inteligencia artificial, automatización de procesos, análisis de datos y marketing digital. Concederla depende del Govern.",
    ayudaCta: "Preguntar por la ayuda",
    ayudaWa: "Hola, queremos saber si nos corresponde la ayuda del Govern (AYUDA).",
    ayudaFilas: (a: { desde: string; hasta: string; min: string; max: string; pct: number }) => [
      ["Plazo", `Del ${a.desde} al ${a.hasta}, por orden de entrada.`],
      ["Cubre", `El ${a.pct} % de proyectos de ${a.min} a ${a.max} €.`],
      ["Quién", "Empresas de Baleares. Quedan fuera comercio y venta de vehículos (CNAE 45, 46 y 47)."],
      ["Orden", "Primero se pide y después se contrata."],
    ],
    ayudaFicha: "Ver la ficha oficial del Govern",
    cierreH2: "Contadnos qué os gustaría dejar de hacer a mano.",
    cierreP: "Un mensaje basta. Os contestamos nosotros y, si encaja, quedamos para una llamada de 15 minutos.",
    cierreCta: "Escribir por WhatsApp",
    movilAria: "Ejemplo de conversación por WhatsApp con Nexo4Pymes",
    enLinea: "en línea",
    conversacion: [
      ["yo", "Hola, pasamos los pedidos del correo al programa a mano y se nos va media mañana.", "09:41"],
      ["el", "Hola, gracias por escribir. ¿Qué programa usáis y cuántos pedidos os llegan al día?", "09:44"],
      ["yo", "Unos 30, y facturamos con un programa de escritorio.", "09:45"],
      ["el", "Perfecto. ¿Os va bien una llamada de 15 minutos mañana y lo vemos?", "09:46"],
    ],
    escribir: "Mensaje",
  },
  en: {
    nav: [
      ["What we build", "/#soluciones"],
      ["How we work", "/#metodo"],
      ["Balearic grant", "/#ayuda"],
    ],
    sello: "Custom software for companies in the Balearics",
    h1: "How many hours does your team lose in front of a screen?",
    subA: "Copying orders, writing quotes, answering messages, adding up hours. ",
    subB: "We build the software that does it for you",
    subC: ": automations, CRM, apps and artificial intelligence.",
    ctaNav: "Request a diagnosis",
    ctaWa: "Message us on WhatsApp",
    ctaVer: "See what we build",
    garantias: ["Fixed quote in writing", "Team based in Palma", "We teach you to use it"],
    tira: [
      "Custom CRM",
      "Automations",
      "Business apps",
      "Artificial intelligence",
      "Time tracking",
      "Integrations",
      "Websites and SEO",
      "Dashboards",
    ],
    tiraAria:
      "What we build: custom CRM, automations, business apps, artificial intelligence, time tracking, integrations, websites and SEO",
    solucionesH2: "What is eating your time?",
    solucionesP: "Pick whatever weighs most. You don't have to change everything at once.",
    piezas: {
      auto: ["Task automation", "We type the same data into three places.", "Documents are prepared from the first one."],
      ia: ["AI and WhatsApp", "Answering messages takes our whole day.", "An assistant replies and passes you what matters."],
      crm: ["Custom CRM", "Our customers live in a spreadsheet.", "Customers, quotes and history in one place."],
      fichaje: ["Staff time tracking", "We add up hours at the end of the month.", "Everyone clocks in from their phone."],
      paneles: ["Dashboards", "We learn how the month went once it's over.", "The numbers, up to date."],
      web: ["Website, SEO and Google listing", "When people search for us, we don't show up.", "A fast, secure site and a Google listing that's looked after."],
    },
    verAgente: "See the WhatsApp assistant",
    flujo: ["Order", "Delivery note", "Invoice"],
    chatPieza: ["Do you have a slot this week?", "Yes: Thursday at 10:30 or Friday at 9:00."],
    tablero: ["New", "Quoted", "Won"],
    reloj: "Clock-in recorded",
    fichaEmpresa: "Your company",
    fichaPie: "Open · Palma · Directions",
    empezarH3: "Not sure where to start?",
    empezarP: "That's what the advisory is for: we look at what you have and tell you what to fix first.",
    empezarCta: "Tell us about it",
    extras: ["Apps for the team", "Connecting your tools", "Business email and security"],
    metodoH2: "Understand first, change second.",
    metodoP: "Every project has its own quote, and you see it in writing before anything starts.",
    pasos: [
      ["You write to us", "On WhatsApp, in two lines: what you do and what slows you down."],
      ["Diagnosis", "We look at how you work and write down what to fix first."],
      ["Phased quote", "Fixed scope and price. Approved before we start."],
      ["Up and running", "We install it, train the team and stay close."],
    ],
    ayudaH2: (max: string) => `Up to €${max} from the Balearic government to digitalise your company.`,
    ayudaP:
      "The call covers CRM, artificial intelligence, process automation, data analysis and digital marketing. Granting it is up to the government.",
    ayudaCta: "Ask about the grant",
    ayudaWa: "Hi, we'd like to know whether the Balearic grant applies to us (AYUDA).",
    ayudaFilas: (a: { desde: string; hasta: string; min: string; max: string; pct: number }) => [
      ["Window", `From ${a.desde} to ${a.hasta}, first come first served.`],
      ["Covers", `${a.pct} % of projects from €${a.min} to €${a.max}.`],
      ["Who", "Companies in the Balearics. Retail and vehicle sales are excluded (CNAE 45, 46 and 47)."],
      ["Order", "You apply first and contract afterwards."],
    ],
    ayudaFicha: "See the official government page",
    cierreH2: "Tell us what you'd like to stop doing by hand.",
    cierreP: "One message is enough. We reply ourselves and, if it fits, we book a 15-minute call.",
    cierreCta: "Message us on WhatsApp",
    movilAria: "Example of a WhatsApp conversation with Nexo4Pymes",
    enLinea: "online",
    conversacion: [
      ["yo", "Hi, we copy orders from email into our system by hand and it eats half the morning.", "09:41"],
      ["el", "Hi, thanks for writing. Which system do you use, and how many orders come in a day?", "09:44"],
      ["yo", "About 30, and we invoice with a desktop program.", "09:45"],
      ["el", "Got it. Would a 15-minute call tomorrow work to go through it?", "09:46"],
    ],
    escribir: "Message",
  },
  de: {
    nav: [
      ["Was wir entwickeln", "/#soluciones"],
      ["So arbeiten wir", "/#metodo"],
      ["Förderung der Balearen", "/#ayuda"],
    ],
    sello: "Individuelle Software für Betriebe auf den Balearen",
    h1: "Wie viele Stunden verliert Ihr Team vor dem Bildschirm?",
    subA: "Bestellungen abtippen, Angebote schreiben, Nachrichten beantworten, Stunden zusammenrechnen. ",
    subB: "Wir entwickeln die Software, die das für Sie macht",
    subC: ": Automatisierung, CRM, Apps und künstliche Intelligenz.",
    ctaNav: "Analyse anfragen",
    ctaWa: "Per WhatsApp schreiben",
    ctaVer: "Ansehen, was wir entwickeln",
    garantias: ["Festpreis schriftlich", "Team in Palma", "Wir zeigen Ihnen, wie es geht"],
    tira: [
      "Individuelles CRM",
      "Automatisierung",
      "Apps für Betriebe",
      "Künstliche Intelligenz",
      "Zeiterfassung",
      "Schnittstellen",
      "Websites und SEO",
      "Dashboards",
    ],
    tiraAria:
      "Was wir entwickeln: individuelles CRM, Automatisierung, Apps für Betriebe, künstliche Intelligenz, Zeiterfassung, Schnittstellen, Websites und SEO",
    solucionesH2: "Was kostet Sie die meiste Zeit?",
    solucionesP: "Nehmen Sie sich das Schwerste zuerst. Es muss nicht alles auf einmal sein.",
    piezas: {
      auto: ["Automatisierung von Abläufen", "Wir tippen dieselben Daten dreimal ein.", "Die Dokumente entstehen aus dem ersten von selbst."],
      ia: ["KI und WhatsApp", "Nachrichten beantworten frisst den ganzen Tag.", "Ein Assistent antwortet und gibt Ihnen das Wichtige weiter."],
      crm: ["Individuelles CRM", "Unsere Kunden stehen in einer Excel-Tabelle.", "Kunden, Angebote und Verlauf an einer Stelle."],
      fichaje: ["Zeiterfassung", "Die Stunden rechnen wir am Monatsende zusammen.", "Jeder erfasst vom Handy aus."],
      paneles: ["Dashboards", "Wir wissen erst hinterher, wie der Monat lief.", "Die Zahlen, tagesaktuell."],
      web: ["Website, SEO und Google-Eintrag", "Wer uns sucht, findet uns nicht.", "Eine schnelle, sichere Website und ein gepflegter Google-Eintrag."],
    },
    verAgente: "Den WhatsApp-Assistenten ansehen",
    flujo: ["Bestellung", "Lieferschein", "Rechnung"],
    chatPieza: ["Haben Sie diese Woche einen Termin frei?", "Ja: Donnerstag um 10:30 oder Freitag um 9:00."],
    tablero: ["Neu", "Angebot", "Gewonnen"],
    reloj: "Kommen erfasst",
    fichaEmpresa: "Ihr Betrieb",
    fichaPie: "Geöffnet · Palma · Route",
    empezarH3: "Sie wissen nicht, wo anfangen?",
    empezarP: "Dafür ist die Beratung da: wir sehen uns an, was Sie haben, und sagen Ihnen, was zuerst dran ist.",
    empezarCta: "Erzählen Sie es uns",
    extras: ["Apps für das Team", "Programme verbinden", "Firmen-E-Mail und Sicherheit"],
    metodoH2: "Erst verstehen, dann anfassen.",
    metodoP: "Jedes Projekt hat sein Angebot, und Sie sehen es schriftlich, bevor etwas beginnt.",
    pasos: [
      ["Sie schreiben uns", "Per WhatsApp, in zwei Zeilen: was Sie machen und was Sie aufhält."],
      ["Analyse", "Wir sehen uns an, wie Sie arbeiten, und schreiben auf, was zuerst dran ist."],
      ["Angebot in Phasen", "Umfang und Preis fest. Freigabe, bevor es losgeht."],
      ["Im Betrieb", "Wir richten es ein, schulen das Team und bleiben erreichbar."],
    ],
    ayudaH2: (max: string) => `Bis zu ${max} € von der Landesregierung für die Digitalisierung Ihres Betriebs.`,
    ayudaP:
      "Die Ausschreibung umfasst CRM, künstliche Intelligenz, Prozessautomatisierung, Datenanalyse und digitales Marketing. Über die Bewilligung entscheidet die Landesregierung.",
    ayudaCta: "Nach der Förderung fragen",
    ayudaWa: "Hallo, wir möchten wissen, ob uns die Förderung der Balearen zusteht (AYUDA).",
    ayudaFilas: (a: { desde: string; hasta: string; min: string; max: string; pct: number }) => [
      ["Zeitraum", `Vom ${a.desde} bis ${a.hasta}, nach Eingang.`],
      ["Deckt", `${a.pct} % von Projekten zwischen ${a.min} und ${a.max} €.`],
      ["Wer", "Betriebe auf den Balearen. Handel und Fahrzeugverkauf sind ausgenommen (CNAE 45, 46 und 47)."],
      ["Reihenfolge", "Erst beantragen, dann beauftragen."],
    ],
    ayudaFicha: "Zum amtlichen Eintrag der Landesregierung",
    cierreH2: "Sagen Sie uns, was Sie nicht mehr von Hand machen wollen.",
    cierreP: "Eine Nachricht genügt. Wir antworten selbst und vereinbaren, wenn es passt, ein 15-Minuten-Gespräch.",
    cierreCta: "Per WhatsApp schreiben",
    movilAria: "Beispiel eines WhatsApp-Gesprächs mit Nexo4Pymes",
    enLinea: "online",
    conversacion: [
      ["yo", "Hallo, wir übertragen Bestellungen aus der E-Mail von Hand ins Programm, das kostet den halben Vormittag.", "09:41"],
      ["el", "Hallo, danke für Ihre Nachricht. Welches Programm nutzen Sie, und wie viele Bestellungen kommen am Tag?", "09:44"],
      ["yo", "Etwa 30, und wir rechnen mit einem Desktop-Programm ab.", "09:45"],
      ["el", "Verstanden. Passt Ihnen morgen ein 15-Minuten-Gespräch, um das durchzugehen?", "09:46"],
    ],
    escribir: "Nachricht",
  },
};

/** 6000 → «6.000». toLocaleString("es-ES") deja sin punto los números de cuatro cifras. */
const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/** «34661922690» → «+34 661 92 26 90». El número vive en marca.whatsapp y solo en un sitio. */
const telefonoLegible = (n: string) => {
  const m = n.match(/^34(\d{3})(\d{2})(\d{2})(\d{2})$/);
  return m ? `+34 ${m[1]} ${m[2]} ${m[3]} ${m[4]}` : `+${n}`;
};

/** «2026-12-01» → «1 de diciembre de 2026» en el idioma que toque. */
const FECHA: Record<Idioma, string> = { es: "es-ES", en: "en-GB", de: "de-DE" };
const fecha = (iso: string, lang: Idioma) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(FECHA[lang], { day: "numeric", month: "long", year: "numeric" });

export function Empresa({ lang }: Props) {
  const t = tr(lang, T);
  const wa = waLink("SOFTWARE", undefined, lang);

  const ayuda = {
    desde: fecha(AYUDA.abre, lang),
    hasta: fecha(AYUDA.cierra, lang),
    min: miles(AYUDA.importeMinimo),
    max: miles(AYUDA.importeMaximo),
    pct: AYUDA.porcentaje,
  };

  return (
    <div className="empresa">
      <SiteNav dark enlaces={t.nav.map(([texto, href]) => [texto, href] as const)}
        cta={{ texto: t.ctaNav, href: waLink("DIAGNOSTICO", undefined, lang) }} />
      <Revelar />

      <main id="inicio">
        {/* ---------- EL HERO ---------- */}
        <section className="hero">
          <div className="caja hero-rejilla">
            <div>
              <span className="sello">
                <i />
                {t.sello}
              </span>
              <h1>{t.h1}</h1>
              <p className="sub">
                {t.subA}
                <b>{t.subB}</b>
                {t.subC}
              </p>
              <div className="acciones">
                <a className="wa" href={wa} target="_blank" rel="noreferrer">
                  <IconoWa />
                  {t.ctaWa}
                </a>
                <a className="fino" href={conIdioma(lang, "/#soluciones")}>
                  {t.ctaVer}
                </a>
              </div>
              <ul className="garantias">
                {t.garantias.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>

            <EmpresaEscena lang={lang} />
          </div>

          {/* La tira. Las dos mitades son idénticas a propósito: la
              animación mueve la pista un 50 %, así que al llegar al final
              ya está otra vez el principio y el bucle no da un salto. */}
          <div className="tira" aria-label={t.tiraAria}>
            <div className="tira-pista" aria-hidden="true">
              {[...t.tira, ...t.tira].map((x, i) => (
                <span key={`${x}-${i}`}>{x}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- EL CATÁLOGO ---------- */}
        <section className="bloque claro" id="soluciones">
          <div className="caja">
            <div className="centro" data-revelar>
              <h2>{t.solucionesH2}</h2>
              <p className="entrada">{t.solucionesP}</p>
            </div>

            <div className="bento">
              <article className="pieza ancha" data-revelar>
                <div className="vis" aria-hidden="true">
                  <div className="flujo">
                    <div>{t.flujo[0]}</div>
                    <b />
                    <div>{t.flujo[1]}</div>
                    <b />
                    <div className="fin">{t.flujo[2]}</div>
                  </div>
                </div>
                <h3>{t.piezas.auto[0]}</h3>
                <p>
                  <q>{t.piezas.auto[1]}</q> {t.piezas.auto[2]}
                </p>
              </article>

              {/* La única pieza que es un enlace: detrás hay una página
                  entera con su oferta y sus precios. Las demás terminan
                  en el mismo WhatsApp, así que no llevan a ningún sitio. */}
              <NextLink className="pieza" href={conIdioma(lang, "/agentes")} data-revelar style={{ "--d": "60ms" } as React.CSSProperties}>
                <div className="vis" aria-hidden="true">
                  <div className="chat">
                    <div className="ellos">{t.chatPieza[0]}</div>
                    <div className="nos">{t.chatPieza[1]}</div>
                  </div>
                </div>
                <h3>{t.piezas.ia[0]}</h3>
                <p>
                  <q>{t.piezas.ia[1]}</q> {t.piezas.ia[2]}
                </p>
                <span className="mas">{t.verAgente} →</span>
              </NextLink>

              <article className="pieza" data-revelar style={{ "--d": "120ms" } as React.CSSProperties}>
                <div className="vis" aria-hidden="true">
                  <div className="tablero">
                    <div>
                      {t.tablero[0]}
                      <i />
                      <i />
                    </div>
                    <div>
                      {t.tablero[1]}
                      <i />
                    </div>
                    <div>
                      {t.tablero[2]}
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
                <h3>{t.piezas.crm[0]}</h3>
                <p>
                  <q>{t.piezas.crm[1]}</q> {t.piezas.crm[2]}
                </p>
              </article>

              <article className="pieza" data-revelar>
                <div className="vis" aria-hidden="true">
                  <div className="reloj">
                    <b>08:02</b>
                    <span>{t.reloj}</span>
                  </div>
                </div>
                <h3>{t.piezas.fichaje[0]}</h3>
                <p>
                  <q>{t.piezas.fichaje[1]}</q> {t.piezas.fichaje[2]}
                </p>
              </article>

              <article className="pieza" data-revelar style={{ "--d": "60ms" } as React.CSSProperties}>
                <div className="vis" aria-hidden="true">
                  <div className="grafica">
                    {[35, 52, 44, 68, 60, 86].map((h) => (
                      <i key={h} style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
                <h3>{t.piezas.paneles[0]}</h3>
                <p>
                  <q>{t.piezas.paneles[1]}</q> {t.piezas.paneles[2]}
                </p>
              </article>

              <article className="pieza ancha" data-revelar style={{ "--d": "120ms" } as React.CSSProperties}>
                <div className="vis" aria-hidden="true">
                  <div className="navegador">
                    <div className="ventana">
                      <div className="barra">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="dentro">
                        <i className="t" />
                        <i />
                        <i style={{ width: "80%" }} />
                        <i className="c" />
                      </div>
                    </div>
                    <div className="ficha">
                      <b>{t.fichaEmpresa}</b>
                      <div className="estrellas">★★★★★</div>
                      <span>{t.fichaPie}</span>
                    </div>
                  </div>
                </div>
                <h3>{t.piezas.web[0]}</h3>
                <p>
                  <q>{t.piezas.web[1]}</q> {t.piezas.web[2]}
                </p>
              </article>

              <article className="pieza empezar" data-revelar>
                <h3>{t.empezarH3}</h3>
                <p>{t.empezarP}</p>
                <a className="wa" href={waLink("DIAGNOSTICO", undefined, lang)} target="_blank" rel="noreferrer">
                  <IconoWa />
                  {t.empezarCta}
                </a>
              </article>
            </div>

            <ul className="extras" data-revelar>
              {t.extras.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- CÓMO TRABAJAMOS ---------- */}
        <section className="bloque" id="metodo">
          <div className="caja">
            <div className="centro" data-revelar>
              <h2>{t.metodoH2}</h2>
              <p className="entrada">{t.metodoP}</p>
            </div>
            <ol className="pasos">
              {t.pasos.map(([titulo, texto], i) => (
                <li key={titulo} data-revelar style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
                  <i>{i + 1}</i>
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- LA AYUDA DEL GOVERN ----------
            Las cifras y las fechas salen de AYUDA (content/producto.ts),
            que está verificado contra la convocatoria. Aquí no se escribe
            ni un importe ni un plazo a mano: es dinero público con fecha
            de cierre, y si la web dice algo que la convocatoria no dice,
            el cliente se queda sin ayuda. */}
        <section className="caja" id="ayuda">
          <div className="ayuda" data-revelar>
            <div>
              <h2>{t.ayudaH2(ayuda.max)}</h2>
              <p>{t.ayudaP}</p>
              <div className="acciones">
                <a className="wa" href={waLink("DIAGNOSTICO", t.ayudaWa, lang)} target="_blank" rel="noreferrer">
                  <IconoWa />
                  {t.ayudaCta}
                </a>
              </div>
              <p className="nota">
                <a href={AYUDA.fichaOficial} target="_blank" rel="noreferrer">
                  {t.ayudaFicha} →
                </a>
              </p>
            </div>
            <dl>
              {t.ayudaFilas(ayuda).map(([dt, dd]) => (
                <div key={dt}>
                  <dt>{dt}</dt>
                  <dd>{dd}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- EL CIERRE ---------- */}
        <section className="bloque" id="contacto">
          <div className="caja cierre">
            <div data-revelar>
              <h2>{t.cierreH2}</h2>
              <p className="entrada">{t.cierreP}</p>
              <div className="acciones">
                <a className="wa" href={wa} target="_blank" rel="noreferrer">
                  <IconoWa />
                  {t.cierreCta}
                </a>
                <a className="fino" href={`mailto:${marca.email}`}>
                  {marca.email}
                </a>
              </div>
              <p className="nota">
                {telefonoLegible(marca.whatsapp)} · {marca.calle}, {marca.municipio}
              </p>
            </div>

            <div className="movil" aria-label={t.movilAria} role="img" data-revelar style={{ "--d": "80ms" } as React.CSSProperties}>
              <div className="pantalla">
                <div className="top">
                  {/* eslint-disable-next-line @next/next/no-img-element -- icono de 3 kB ya optimizado */}
                  <img src="/brand/marca-oscuro.png" alt="" className="simbolo" />
                  <div>
                    <b>{marca.nombre}</b>
                    <small>{t.enLinea}</small>
                  </div>
                </div>
                <div className="mensajes">
                  {t.conversacion.map(([de, texto, hora]) => (
                    <div key={texto} className={de}>
                      {texto}
                      <small>{hora}</small>
                    </div>
                  ))}
                </div>
                <div className="escribir">
                  <span>{t.escribir}</span>
                  <i />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      {/* Sin `mensaje`: la barra móvil usa el saludo genérico de chrome.tsx.
          Quien la pulsa está a media página y todavía no ha elegido nada,
          así que no se le pone en la boca «quiero software a medida». */}
      <ContactDock />
    </div>
  );
}

function IconoWa() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.3 21.7l4.8-1.3A9.8 9.8 0 1 0 12 2.2z" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M8.6 7.4c.3-.5.6-.5 1-.5h.5c.2 0 .4.1.5.4l.8 1.9c.1.2 0 .5-.1.6l-.6.7c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.7-.6c.2-.1.4-.2.6-.1l1.9.8c.3.1.4.3.4.5v.5c0 .4 0 .7-.5 1-.6.3-1.6.5-2.9 0-1.7-.7-3.6-2.5-4.4-4.2-.6-1.3-.4-2.4-.1-3z"
        fill="currentColor"
      />
    </svg>
  );
}
