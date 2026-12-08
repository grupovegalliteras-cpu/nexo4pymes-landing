"use client";

import Link from "@/components/i18n/Enlace";
import { AnimatePresence, motion } from "motion/react";
import { Menu, MessageCircle, PlayCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { CONTACTO, whatsappLink } from "@/data/site";
import { Logo } from "./logo";
import { usarConsentimiento } from "@/lib/consentimiento";
import { useIdioma } from "@/components/i18n/idioma";
import { SelectorIdioma } from "@/components/i18n/SelectorIdioma";
import type { Idioma } from "@/lib/i18n";

/* Webs estáticas servidas desde public/ por una reescritura (ver
   next.config.mjs). No son rutas de Next, así que se enlazan con <a>. */
const ESTATICAS = ["/concesia", "/concesia/demo"];

const T = {
  es: {
    links: [["Cómo funciona", "/agentes#como-funciona"], ["Precios", "/agentes#precios"], ["Servicios", "/servicios"], ["Nosotros", "/nosotros"], ["Contacto", "/contacto"]],
    inicio: "Nexo4Pymes, inicio",
    principal: "Principal",
    abrirDemo: "Abrir la demo",
    pideDemo: "Pedid la demo",
    abrirMenu: "Abrir menú",
    cerrarMenu: "Cerrar menú",
    escribenos: "Escribidnos por WhatsApp",
    verDemo: "Ver la demo",
    hablamos: "¿Hablamos?",
    pie: "Un empleado de IA que atiende el WhatsApp de tu negocio: contesta, agenda y hace el seguimiento. Desde",
    columnas: [
      /* EL PIE DEL SITIO, DESPUÉS DE LA PODA DE NOVIEMBRE DE 2026.
         Apuntaba a /modulos y /sectores, veintidós páginas que Search
         Console midió en 0 clics comerciales en 90 días y que ya no
         existen. Ahora reparte el peso entre lo que vendemos (las
         secciones de la portada) y las páginas
         de obligaciones, que son las únicas informativas que se quedan. */
      ["El empleado de IA", [["Cómo funciona", "/agentes#como-funciona"], ["Qué hace", "/agentes#funciones"], ["Para quién", "/agentes#para-quien"], ["Precios", "/agentes#precios"], ["Preguntas", "/agentes#preguntas"]]],
      ["Obligaciones", [["Qué obliga por ley", "/obligaciones"], ["VeriFactu: fechas y multas", "/verifactu"], ["Plantilla de registro de jornada", "/plantillas/registro-de-jornada"]]],
      ["Empresa", [["Servicios", "/servicios"], ["Nosotros", "/nosotros"], ["Blog", "/blog"], ["Contacto", "/contacto"], ["Concesionarios", "/concesia"]]],
    ],
    ficticias: "",
    legal: "Aviso legal, privacidad y cookies",
  },
  en: {
    links: [["How it works", "/agentes#como-funciona"], ["Pricing", "/agentes#precios"], ["Services", "/servicios"], ["About us", "/nosotros"], ["Contact", "/contacto"]],
    inicio: "Nexo4Pymes, home",
    principal: "Main",
    abrirDemo: "Open the demo",
    pideDemo: "Get your demo",
    abrirMenu: "Open menu",
    cerrarMenu: "Close menu",
    escribenos: "Message us on WhatsApp",
    verDemo: "See the demo",
    hablamos: "Let's talk",
    pie: "An AI employee that answers your business WhatsApp: replies, books and follows up. From",
    columnas: [
      ["The AI employee", [["How it works", "/agentes#como-funciona"], ["What it does", "/agentes#funciones"], ["Who it is for", "/agentes#para-quien"], ["Pricing", "/agentes#precios"], ["Questions", "/agentes#preguntas"]]],
      ["Legal duties", [["What the law requires", "/obligaciones"], ["VeriFactu: dates and fines", "/verifactu"], ["Working-time record template", "/plantillas/registro-de-jornada"]]],
      ["Company", [["Services", "/servicios"], ["About us", "/nosotros"], ["Blog", "/blog"], ["Contact", "/contacto"], ["Car dealers", "/concesia"]]],
    ],
    ficticias: "",
    legal: "Legal notice, privacy and cookies",
  },
  de: {
    links: [["So funktioniert es", "/agentes#como-funciona"], ["Preise", "/agentes#precios"], ["Leistungen", "/servicios"], ["Über uns", "/nosotros"], ["Kontakt", "/contacto"]],
    inicio: "Nexo4Pymes, Startseite",
    principal: "Hauptmenü",
    abrirDemo: "Demo öffnen",
    pideDemo: "Demo anfragen",
    abrirMenu: "Menü öffnen",
    cerrarMenu: "Menü schließen",
    escribenos: "Schreiben Sie uns auf WhatsApp",
    verDemo: "Demo ansehen",
    hablamos: "Sprechen wir?",
    pie: "Ein KI-Mitarbeiter für das WhatsApp Ihres Betriebs: antwortet, bucht Termine und hakt nach. Aus",
    columnas: [
      ["Der KI-Mitarbeiter", [["So funktioniert es", "/agentes#como-funciona"], ["Was er macht", "/agentes#funciones"], ["Für wen", "/agentes#para-quien"], ["Preise", "/agentes#precios"], ["Fragen", "/agentes#preguntas"]]],
      ["Pflichten", [["Was das Gesetz verlangt", "/obligaciones"], ["VeriFactu: Fristen und Bußgelder", "/verifactu"], ["Vorlage zur Arbeitszeiterfassung", "/plantillas/registro-de-jornada"]]],
      ["Unternehmen", [["Leistungen", "/servicios"], ["Über uns", "/nosotros"], ["Blog", "/blog"], ["Kontakt", "/contacto"], ["Autohäuser", "/concesia"]]],
    ],
    ficticias: "",
    legal: "Impressum, Datenschutz und Cookies",
  },
} as const;

/** Mensaje de WhatsApp por defecto, en el idioma del visitante. */
export function waHola(lang: Idioma) {
  return {
    es: "Hola, he visto la demo de Nexo4Pymes y me gustaría verla con los datos de mi empresa.",
    en: "Hi, I've seen the Nexo4Pymes demo and I'd like to see it with my company's data.",
    de: "Hallo, ich habe die Demo von Nexo4Pymes gesehen und würde sie gern mit den Daten meiner Firma sehen.",
  }[lang];
}

/**
 * Cabecera de la web. Las páginas de producto pueden pasar su propio menú:
 * `enlaces` a secciones de la misma página, `demo` a su propia demo y `cta` para el botón
 * principal. Esos tres van con <a> normal y no con el Link con idioma, porque apuntan a
 * anclas, a un HTML aparte o fuera de la web.
 */
export function SiteNav({
  dark = false,
  enlaces,
  enlacesMovil,
  demo,
  cta,
}: {
  dark?: boolean;
  enlaces?: readonly (readonly [string, string])[];
  /* La lista del panel del móvil, cuando no puede ser la misma que la de
     arriba. En el escritorio caben tres o cuatro anclas y se acabó; en el
     móvil ese mismo menú es LO ÚNICO que hay para moverse por la web, así
     que una portada con dos anclas deja el resto del sitio inalcanzable.
     Sin esto, se usa `enlaces`. */
  enlacesMovil?: readonly (readonly [string, string])[];
  demo?: string;
  cta?: { texto: string; href: string };
}) {
  const lang = useIdioma();
  const t = T[lang];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  /* Si el menu se cierra porque el usuario ha pulsado un enlace, NO
     hay que devolver la posicion anterior: estorbaria al salto al
     ancla (/#sectores) o al cambio de pagina. */
  const navegando = useRef(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  /* ============================================================
     EL MENU ABIERTO BLOQUEA EL DESPLAZAMIENTO DE DETRAS

     EL FALLO QUE ARREGLA. El panel es `fixed inset-0`, asi que tapa
     la pantalla, pero el documento de debajo seguia desplazandose.
     En un movil eso significa que deslizas el dedo sobre el menu,
     se mueve la pagina de atras, y al cerrar apareces en un sitio
     distinto del que estabas. Medido: con el menu abierto la pagina
     se iba 600 px.

     POR QUE `position: fixed` Y NO `overflow: hidden`. En iOS Safari
     el overflow del body no frena el desplazamiento; lo unico que lo
     para de verdad es sacar el documento del flujo. Hay que guardar
     la posicion antes y devolverla al cerrar, porque al fijar el body
     el navegador la pierde y se vuelve arriba del todo.

     `scrollRestoration` en manual evita que, ademas, el navegador
     intente recolocar por su cuenta durante ese salto.
     ============================================================ */
  useEffect(() => {
    if (!open) return;
    const y = window.scrollY;
    const body = document.body;
    const previo = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    body.style.position = "fixed";
    body.style.top = `-${y}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    return () => {
      body.style.position = previo.position;
      body.style.top = previo.top;
      body.style.width = previo.width;
      body.style.overflow = previo.overflow;
      /* instant: devolver la posicion no es un desplazamiento que el
         usuario haya pedido, y animarlo se ve como un tiron. */
      if (navegando.current) navegando.current = false;
      else window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
    };
  }, [open]);

  /* Cerrar con Escape. Cuesta tres lineas y es lo que espera
     cualquiera que navegue con teclado. */
  useEffect(() => {
    if (!open) return;
    const f = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [open]);

  const onDark = dark && !scrolled;
  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,border-color] duration-300", scrolled ? "border-b border-line bg-bg/85 backdrop-blur-xl" : "border-b border-transparent")}>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-5 px-4 sm:px-6">
        <Link href="/" aria-label={t.inicio} className="h-7 shrink-0 text-[17px]">
          <Logo light={onDark} className="h-8" />
        </Link>
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label={t.principal}>
          {enlaces
            ? enlaces.map(([l, h]) => (
                <a key={h} href={h} className={cn("rounded-lg px-2.5 py-2 text-[14px] font-medium whitespace-nowrap transition-colors xl:px-3", onDark ? "text-crema/75 hover:text-crema" : "text-fg-2 hover:text-fg")}>
                  {l}
                </a>
              ))
            : t.links.map(([l, h]) => (
                <Link key={h} href={h} className={cn("rounded-lg px-2.5 py-2 text-[14px] font-medium whitespace-nowrap transition-colors xl:px-3", onDark ? "text-crema/75 hover:text-crema" : "text-fg-2 hover:text-fg")}>
                  {l}
                </Link>
              ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {!enlaces && <SelectorIdioma tono={onDark ? "oscuro" : "tema"} className="hidden md:flex" />}
          {/* SIN DEMO PROPIA: la demo de la web se retiró (quien la quiera la pide
              por WhatsApp o por el formulario). Solo se conserva este enlace para
              las landings que traen la suya, como Concesia, que pasa `demo`. */}
          {demo && (
            <a href={demo} className={cn("hidden h-9 items-center rounded-lg px-3.5 text-[14px] font-medium whitespace-nowrap xl:flex", onDark ? "text-crema hover:bg-crema/10" : "text-fg hover:bg-surface-2")}>
              {t.abrirDemo}
            </a>
          )}
          {cta ? (
            <a href={cta.href} target="_blank" rel="noreferrer" className="flex h-9 items-center rounded-lg bg-carmesi px-3.5 text-[14px] font-semibold whitespace-nowrap text-crema transition-colors hover:bg-carmesi-oscuro">
              {cta.texto}
            </a>
          ) : (
            <Link href="/agentes#contacto" className="flex h-9 items-center rounded-lg bg-carmesi px-3.5 text-[14px] font-semibold whitespace-nowrap text-crema transition-colors hover:bg-carmesi-oscuro">
              {t.pideDemo}
            </Link>
          )}
          <button onClick={() => setOpen(true)} className={cn("grid size-9 place-items-center rounded-lg lg:hidden", onDark ? "text-crema" : "text-fg")} aria-label={t.abrirMenu}>
            <Menu className="size-5" />
          </button>
        </div>
      </div>
      {/* ============================================================
         `pointerEvents` ANIMADO: NO ES ADORNO, ES EL ARREGLO

         EL FALLO. Al pulsar un enlace del menu, la animacion de
         salida se quedaba a medias: el panel seguia en el DOM con
         opacidad 0, 812 px de alto y pointer-events auto. Medido
         siete segundos despues y ahi seguia. Invisible, pero
         ocupando la pantalla entera: un toque en el centro
         aterrizaba en un enlace del menu que no se veia. La web
         quedaba muerta al tacto hasta recargar.

         POR QUE ASI. Animar tambien pointerEvents hace que, pase
         lo que pase con la animacion, un panel que no esta
         "abierto" no pueda recibir un toque. Aunque se quede
         clavado otra vez por cualquier motivo, ya no estorba.
         ============================================================ */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97, pointerEvents: "none" }}
            animate={{ opacity: 1, scale: 1, pointerEvents: "auto" }}
            exit={{ opacity: 0, scale: 0.97, pointerEvents: "none" }}
            /* Nace del botón que lo abre (arriba a la derecha) y vuelve a él
               al cerrarse: mismo camino de ida y de vuelta. */
            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
            style={{ transformOrigin: "calc(100% - 2rem) 2rem" }}
            className="fixed inset-0 z-50 flex flex-col bg-bg text-fg p-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Logo className="h-8" />
              {/* Cerrar NO es navegar: aqui si hay que devolver al
                  usuario a donde estaba leyendo. */}
              <button onClick={() => setOpen(false)} className="grid size-9 place-items-center text-fg" aria-label={t.cerrarMenu}>
                <X className="size-5" />
              </button>
            </div>
            <nav className="mt-6 grid min-h-0 flex-1 content-start gap-0.5 overflow-y-auto">
              {/* Estos iban con <a> crudo, que fuerza una navegacion del
                  navegador y corta en seco la animacion de salida del
                  panel: de ahi que se quedara clavado. Con Link la
                  navegacion es de cliente y React desmonta el panel
                  como toca. Los externos siguen con <a>, que es lo
                  correcto para salir del sitio. */}
              {enlaces
                ? [...(enlacesMovil ?? enlaces), ...(demo ? [[t.abrirDemo, demo] as const] : [])].map(([l, h]) =>
                    h.startsWith("/") ? (
                      <Link key={h} href={h} onClick={() => { navegando.current = true; setOpen(false); }} className="rounded-xl px-3 py-2.5 font-display text-[22px] font-semibold text-fg">
                        {l}
                      </Link>
                    ) : (
                      <a key={h} href={h} onClick={() => { navegando.current = true; setOpen(false); }} className="rounded-xl px-3 py-2.5 font-display text-[22px] font-semibold text-fg">
                        {l}
                      </a>
                    ),
                  )
                : t.links.map(([l, h]) => (
                    <Link key={h} href={h} onClick={() => { navegando.current = true; setOpen(false); }} className="rounded-xl px-3 py-2.5 font-display text-[22px] font-semibold text-fg">
                      {l}
                    </Link>
                  ))}
            </nav>
            <div className="grid shrink-0 gap-3 pt-3">
              {/* SIEMPRE, también en las páginas que pasan `enlaces`.
                  Estaba detrás de un `!enlaces` y el resultado era que en
                  la portada y en /contacto no se podía cambiar de idioma
                  desde el móvil: el selector del escritorio se esconde a
                  partir de lg y aquí no salía nada que lo sustituyera. */}
              <SelectorIdioma tono="tema" largo className="mx-auto" />
              <a href={cta?.href ?? whatsappLink(waHola(lang))} target="_blank" rel="noreferrer" className="vibrar flex h-14 items-center justify-center gap-2 rounded-2xl bg-carmesi text-[16px] font-semibold text-crema">
                <MessageCircle className="size-5" /> {t.escribenos}
              </a>
              <div className="text-center text-[13px] text-fg-3">
                {CONTACTO.whatsappVisible} · {CONTACTO.ciudad}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/**
 * Acceso fijo a la demo y a WhatsApp. En móvil es una barra abajo, al alcance del pulgar;
 * en escritorio, un botón flotante. Aparece al bajar y se aparta al llegar al formulario.
 */
export function ContactDock({ demoHref = "", mensaje }: { demoHref?: string; mensaje?: string }) {
  const lang = useIdioma();
  const t = T[lang];
  const msg = mensaje ?? waHola(lang);
  const [show, setShow] = useState(false);
  // mientras el banner de cookies espera respuesta, la barra no sale: taparía el botón de rechazar
  const { cargado, decidido } = usarConsentimiento();
  useEffect(() => {
    // se aparta en el formulario y en las secciones donde se escribe
    const zonas = [document.getElementById("contacto"), ...document.querySelectorAll("[data-hide-dock]")].filter((x): x is HTMLElement => !!x);
    const dentro = new Set<Element>();
    const upd = () => setShow(window.scrollY > 520 && dentro.size === 0);
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => (e.isIntersecting ? dentro.add(e.target) : dentro.delete(e.target)));
        upd();
      },
      { rootMargin: "-25% 0px -25% 0px" },
    );
    zonas.forEach((z) => io.observe(z));
    upd();
    window.addEventListener("scroll", upd, { passive: true });
    return () => {
      window.removeEventListener("scroll", upd);
      io.disconnect();
    };
  }, []);
  return (
    <AnimatePresence>
      {show && cargado && decidido && (
        <>
          <motion.div
            key="bar"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%" }}
            transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg text-fg px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-xl supports-[backdrop-filter:blur(0px)]:bg-bg/90 lg:hidden"
          >
            <div className="mx-auto flex max-w-md gap-2">
              {/* Solo Concesia trae demo propia (un HTML aparte, ver ESTATICAS).
                  En el resto de la web la demo se retiró: queda WhatsApp. */}
              {ESTATICAS.includes(demoHref) && (
                <a href={demoHref} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-fg text-[15px] font-semibold text-bg">
                  <PlayCircle className="size-5" /> {t.verDemo}
                </a>
              )}
              <a href={whatsappLink(msg)} target="_blank" rel="noreferrer" className="vibrar flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-carmesi text-[15px] font-semibold text-crema">
                <MessageCircle className="size-5" /> WhatsApp
              </a>
            </div>
          </motion.div>
          <motion.a
            key="fab"
            href={whatsappLink(msg)}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="vibrar fixed right-6 bottom-6 z-40 hidden h-12 items-center gap-2 rounded-full bg-carmesi pr-5 pl-4 text-[15px] font-semibold text-crema shadow-e3 transition hover:bg-carmesi-oscuro lg:flex"
          >
            <MessageCircle className="size-5" /> {t.hablamos}
          </motion.a>
        </>
      )}
    </AnimatePresence>
  );
}

export function SiteFooter() {
  const lang = useIdioma();
  const t = T[lang];
  return (
    <footer data-theme="dark" className="border-t border-line bg-bg pb-20 text-fg lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo className="h-8 text-[17px]" />
          <p className="mt-3 max-w-xs text-[14px] text-fg-2">
            {t.pie} {CONTACTO.ciudad}.
          </p>
          <a href={whatsappLink(waHola(lang))} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-[14px] font-medium hover:bg-surface-2">
            <MessageCircle className="size-4 text-melocoton" /> WhatsApp {CONTACTO.whatsappVisible}
          </a>
          <SelectorIdioma tono="tema" className="mt-4 w-fit" />
        </div>
        {t.columnas.map(([titulo, ls]) => (
          <div key={titulo}>
            <div className="text-[13px] font-semibold">{titulo}</div>
            <ul className="mt-3 grid gap-2">
              {ls.map(([l, h]) => (
                <li key={h}>
                  {/* Las landings estáticas (public/concesia) no son
                      rutas de Next: con el Link no se abrirían bien. Para Google
                      da igual, un <a href> es un enlace exactamente igual. */}
                  {ESTATICAS.includes(h) ? (
                    <a href={h} className="text-[14px] text-fg-2 hover:text-fg">
                      {l}
                    </a>
                  ) : (
                    <Link href={h} className="text-[14px] text-fg-2 hover:text-fg">
                      {l}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-4 py-4 text-[12px] text-fg-3 sm:px-6">
          <span>Nexo4Pymes, {CONTACTO.ciudad}</span>
          <span>{t.ficticias}</span>
          <Link href="/legal" className="hover:text-fg">
            {t.legal}
          </Link>
        </div>
      </div>
    </footer>
  );
}
