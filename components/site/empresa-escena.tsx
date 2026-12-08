"use client";

import { useEffect, useRef, useState } from "react";
import { tr, type Idioma } from "@/lib/i18n";

/* ============================================================
   LA ESCENA DEL HERO: UN PROGRAMA A MEDIDA TRABAJANDO SOLO

   Un portátil con un panel de gestión y un móvil con el WhatsApp
   del negocio. Entran pedidos por WhatsApp, por la web y por
   correo, el programa los procesa y avisa. Nadie toca el teclado.

   POR QUÉ ES LO PRIMERO QUE SE VE Y NO UNA FOTO DE STOCK.
   Las webs de las agencias de IA y de software de Mallorca que se
   revisaron en noviembre de 2026 no tienen ni vídeo, ni demo, ni
   capturas: ponen etiquetas y piden una llamada. Enseñar la cosa
   funcionando es lo único que tenemos que no tiene ninguna.

   POR QUÉ ES CLIENTE Y EL RESTO DE LA PORTADA NO. Solo esto
   necesita un reloj. Las seis piezas del catálogo, el método, la
   ayuda y el cierre son HTML del servidor.

   SE PARA CUANDO NO SE VE. Con IntersectionObserver y con
   visibilitychange: una pestaña de fondo no gasta batería
   repintando una tabla que nadie mira.

   Y SE QUEDA QUIETA CON «REDUCIR MOVIMIENTO», sin excepciones de
   las nuestras. Aquí no se usa lib/movimiento.ts a propósito: esto
   no es una entrada que se pueda perder, es un bucle infinito de
   cosas moviéndose, que es justo lo que esa preferencia pide que no
   ocurra. Quien la tenga puesta ve la escena completa y parada, con
   sus cinco filas y su conversación, que se entiende igual.
   ============================================================ */

type Evento = {
  canal: "WhatsApp" | "Web" | "Correo";
  que: string;
  estado: string;
  aviso: string;
  chat?: [string, string];
};

type Fila = { n: number; canal: Evento["canal"]; que: string; estado: string; hecho: boolean; nueva: boolean };
type Mensaje = { de: "cli" | "emp"; texto: string; nuevo: boolean };

const CANAL_TRADUCIDO: Record<Idioma, Record<Evento["canal"], string>> = {
  es: { WhatsApp: "WhatsApp", Web: "Web", Correo: "Correo" },
  en: { WhatsApp: "WhatsApp", Web: "Website", Correo: "Email" },
  de: { WhatsApp: "WhatsApp", Web: "Website", Correo: "E-Mail" },
};

const EVENTOS: Record<Idioma, Evento[]> = {
  es: [
    {
      canal: "WhatsApp",
      que: "Presupuesto de baño",
      estado: "Presupuesto enviado",
      aviso: "Presupuesto creado y enviado",
      chat: ["Hola, ¿me pasáis presupuesto para un baño?", "Claro. Os lo acabamos de enviar por correo."],
    },
    { canal: "Web", que: "Reforma de cocina", estado: "Visita agendada", aviso: "Visita apuntada en la agenda" },
    { canal: "Correo", que: "Pedido de 3 referencias", estado: "Facturado", aviso: "Albarán y factura generados" },
    {
      canal: "WhatsApp",
      que: "Cambio de cita",
      estado: "Cita movida",
      aviso: "Cita cambiada y recordatorio puesto",
      chat: ["¿Podemos pasar la visita al viernes?", "Hecho: viernes a las 9:00. Os llegará un recordatorio."],
    },
    { canal: "Web", que: "Alta de cliente", estado: "En el CRM", aviso: "Cliente nuevo guardado en el CRM" },
    { canal: "Correo", que: "Factura de proveedor", estado: "Contabilizada", aviso: "Factura leída y archivada" },
  ],
  en: [
    {
      canal: "WhatsApp",
      que: "Bathroom quote",
      estado: "Quote sent",
      aviso: "Quote created and sent",
      chat: ["Hi, could you quote me for a bathroom?", "Of course. We've just emailed it over."],
    },
    { canal: "Web", que: "Kitchen refit", estado: "Visit booked", aviso: "Visit added to the calendar" },
    { canal: "Correo", que: "Order, 3 items", estado: "Invoiced", aviso: "Delivery note and invoice generated" },
    {
      canal: "WhatsApp",
      que: "Reschedule",
      estado: "Appointment moved",
      aviso: "Appointment moved, reminder set",
      chat: ["Can we move the visit to Friday?", "Done: Friday at 9:00. You'll get a reminder."],
    },
    { canal: "Web", que: "New customer", estado: "In the CRM", aviso: "New customer saved in the CRM" },
    { canal: "Correo", que: "Supplier invoice", estado: "Booked", aviso: "Invoice read and filed" },
  ],
  de: [
    {
      canal: "WhatsApp",
      que: "Angebot Badezimmer",
      estado: "Angebot verschickt",
      aviso: "Angebot erstellt und verschickt",
      chat: ["Hallo, können Sie mir ein Bad anbieten?", "Gern. Wir haben es gerade per E-Mail geschickt."],
    },
    { canal: "Web", que: "Küchenumbau", estado: "Termin vereinbart", aviso: "Termin im Kalender eingetragen" },
    { canal: "Correo", que: "Bestellung, 3 Artikel", estado: "Abgerechnet", aviso: "Lieferschein und Rechnung erzeugt" },
    {
      canal: "WhatsApp",
      que: "Terminänderung",
      estado: "Termin verschoben",
      aviso: "Termin verschoben, Erinnerung gesetzt",
      chat: ["Können wir auf Freitag verschieben?", "Erledigt: Freitag um 9:00. Sie bekommen eine Erinnerung."],
    },
    { canal: "Web", que: "Neuer Kunde", estado: "Im CRM", aviso: "Neuer Kunde im CRM gespeichert" },
    { canal: "Correo", que: "Lieferantenrechnung", estado: "Verbucht", aviso: "Rechnung gelesen und abgelegt" },
  ],
};

const T = {
  es: {
    alt: "Ejemplo de un programa de gestión que recibe pedidos por WhatsApp, web y correo y los procesa solo",
    url: "gestion.vuestraempresa.com",
    titulo: "Entradas de hoy",
    auto: "Automático",
    kTareas: "Tareas hechas solas",
    kRevisar: "Por revisar",
    kFactura: "Facturación del mes",
    cabecera: ["Nº", "Canal", "Qué", "Estado"],
    nuevo: "Nuevo",
    telTitulo: "WhatsApp del negocio",
    telSub: "atiende el asistente",
    chatInicial: ["¿Abrís el sábado por la mañana?", "Sí, de 9:00 a 13:00. ¿Os apunto una visita?"] as [string, string],
    fichaje: "Fichaje de entrada",
    fichajeSub: "Toni · 08:02 · desde el móvil",
    avisoInicial: "Factura generada",
    avisoSub: "sin tocar el teclado",
    pie: "Ejemplo ilustrativo de un programa a medida.",
  },
  en: {
    alt: "Example of a management system that takes orders from WhatsApp, the website and email and processes them on its own",
    url: "system.yourcompany.com",
    titulo: "Today's incoming",
    auto: "Automatic",
    kTareas: "Tasks done on their own",
    kRevisar: "To review",
    kFactura: "Revenue this month",
    cabecera: ["No.", "Channel", "What", "Status"],
    nuevo: "New",
    telTitulo: "Business WhatsApp",
    telSub: "the assistant answers",
    chatInicial: ["Are you open on Saturday morning?", "Yes, 9:00 to 13:00. Shall I book you a visit?"] as [string, string],
    fichaje: "Clock-in",
    fichajeSub: "Toni · 08:02 · from the phone",
    avisoInicial: "Invoice generated",
    avisoSub: "without touching the keyboard",
    pie: "Illustrative example of a custom system.",
  },
  de: {
    alt: "Beispiel einer Verwaltungssoftware, die Aufträge aus WhatsApp, Website und E-Mail selbst verarbeitet",
    url: "verwaltung.ihrefirma.com",
    titulo: "Eingänge heute",
    auto: "Automatisch",
    kTareas: "Von selbst erledigt",
    kRevisar: "Zu prüfen",
    kFactura: "Umsatz im Monat",
    cabecera: ["Nr.", "Kanal", "Was", "Status"],
    nuevo: "Neu",
    telTitulo: "WhatsApp des Betriebs",
    telSub: "der Assistent antwortet",
    chatInicial: ["Haben Sie Samstagvormittag offen?", "Ja, von 9:00 bis 13:00. Soll ich einen Termin eintragen?"] as [
      string,
      string,
    ],
    fichaje: "Kommen erfasst",
    fichajeSub: "Toni · 08:02 · vom Handy",
    avisoInicial: "Rechnung erzeugt",
    avisoSub: "ohne Tastatur",
    pie: "Illustratives Beispiel einer Individualsoftware.",
  },
};

/** Las cinco filas con las que arranca la tabla: las mismas que trae el HTML del servidor. */
function filasIniciales(lang: Idioma): Fila[] {
  const ev = EVENTOS[lang];
  const orden = [2, 0, 4, 3, 1]; // correo, whatsapp, web, whatsapp, web
  return orden.map((i, pos) => ({
    n: 2318 - pos,
    canal: ev[i].canal,
    que: ev[i].que,
    estado: ev[i].estado,
    hecho: true,
    nueva: false,
  }));
}

export function EmpresaEscena({ lang }: { lang: Idioma }) {
  const t = tr(lang, T);
  const canal = CANAL_TRADUCIDO[lang];
  const eventos = EVENTOS[lang];

  const [filas, setFilas] = useState<Fila[]>(() => filasIniciales(lang));
  const [chat, setChat] = useState<Mensaje[]>(() => [
    { de: "cli", texto: t.chatInicial[0], nuevo: false },
    { de: "emp", texto: t.chatInicial[1], nuevo: false },
  ]);
  const [escribiendo, setEscribiendo] = useState(false);
  const [tareas, setTareas] = useState(47);
  const [sube, setSube] = useState(false);
  const [revisar, setRevisar] = useState(2);
  const [aviso, setAviso] = useState({ texto: t.avisoInicial, ver: false });

  const lienzo = useRef<HTMLDivElement>(null);
  const i = useRef(0);
  const n = useRef(2319);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodo = lienzo.current;
    if (!nodo) return;

    /* Todo lo que se programa con setTimeout se apunta aquí para poder
       cancelarlo al desmontar. Sin esto, un setState llega después de que
       el componente ya no exista y React avisa por consola. */
    const pendientes = new Set<ReturnType<typeof setTimeout>>();
    const luego = (f: () => void, ms: number) => {
      const id = setTimeout(() => {
        pendientes.delete(id);
        f();
      }, ms);
      pendientes.add(id);
    };

    const paso = () => {
      const ev = eventos[i.current++ % eventos.length];
      const numero = n.current++;

      setFilas((prev) =>
        [{ n: numero, canal: ev.canal, que: ev.que, estado: t.nuevo, hecho: false, nueva: true }, ...prev].slice(0, 5),
      );
      setRevisar(3);

      if (ev.chat) {
        setChat((prev) => [...prev, { de: "cli", texto: ev.chat![0], nuevo: true } as Mensaje].slice(-4));
        luego(() => setEscribiendo(true), 450);
        luego(() => {
          setEscribiendo(false);
          setChat((prev) => [...prev, { de: "emp", texto: ev.chat![1], nuevo: true } as Mensaje].slice(-4));
        }, 1250);
      }

      luego(() => {
        setFilas((prev) => prev.map((f) => (f.n === numero ? { ...f, estado: ev.estado, hecho: true } : f)));
        setTareas((v) => v + 1 + (i.current % 2));
        setSube(true);
        luego(() => setSube(false), 700);
        setRevisar(2);
        setAviso({ texto: ev.aviso, ver: true });
        luego(() => setAviso((a) => ({ ...a, ver: false })), 1900);
      }, 1400);
    };

    let reloj: ReturnType<typeof setInterval> | null = null;
    let visible = false;
    const arrancar = () => {
      if (reloj) return;
      paso();
      reloj = setInterval(paso, 3200);
    };
    const parar = () => {
      if (reloj) clearInterval(reloj);
      reloj = null;
    };
    const decidir = () => (visible && !document.hidden ? arrancar() : parar());

    const ojo = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      decidir();
    });
    ojo.observe(nodo);
    document.addEventListener("visibilitychange", decidir);

    return () => {
      ojo.disconnect();
      document.removeEventListener("visibilitychange", decidir);
      parar();
      for (const id of pendientes) clearTimeout(id);
    };
  }, [eventos, t.nuevo]);

  return (
    <div className="escena">
      <div className="lienzo" ref={lienzo} role="img" aria-label={t.alt}>
        <div className="portatil" aria-hidden="true">
          <div className="pantalla-pc">
            <div className="app">
              <div className="app-barra">
                <i />
                <i />
                <i />
                <span>{t.url}</span>
              </div>
              <div className="app-cuerpo">
                <div className="app-lado">
                  <i className="on" />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="app-main">
                  <div className="app-titulo">
                    {t.titulo}
                    <small>{t.auto}</small>
                  </div>
                  <div className="kpis">
                    <div className="kpi">
                      <span>{t.kTareas}</span>
                      <b className={sube ? "sube" : undefined}>{tareas}</b>
                    </div>
                    <div className="kpi">
                      <span>{t.kRevisar}</span>
                      <b>{revisar}</b>
                    </div>
                    <div className="kpi">
                      <span>{t.kFactura}</span>
                      <div className="mini">
                        {[40, 58, 50, 72, 66, 90].map((h) => (
                          <i key={h} style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="tabla">
                    <div className="cabecera">
                      {t.cabecera.map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                    </div>
                    <div>
                      {filas.map((f) => (
                        <div key={f.n} className={f.nueva ? "fila-t aparece" : "fila-t"}>
                          <b>#{f.n}</b>
                          <span className="canal" data-c={f.canal}>
                            {canal[f.canal]}
                          </span>
                          <span>{f.que}</span>
                          <span className={f.hecho ? "estado ok" : "estado"}>{f.estado}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="base-pc" />
        </div>

        <div className="telefono" aria-hidden="true">
          <div className="tel-pantalla">
            <div className="tel-top">
              {/* eslint-disable-next-line @next/next/no-img-element -- icono de 3 kB ya optimizado */}
              <img src="/brand/marca-oscuro.png" alt="" className="simbolo" />
              <div>
                {t.telTitulo}
                <small>{t.telSub}</small>
              </div>
            </div>
            <div className="tel-chat">
              {chat.map((m, idx) => (
                <div key={`${idx}-${m.texto}`} className={`msg ${m.de}${m.nuevo ? " aparece" : ""}`}>
                  {m.texto}
                </div>
              ))}
              {escribiendo && (
                <div className="escribiendo">
                  <i />
                  <i />
                  <i />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="aviso fijo" aria-hidden="true">
          <span className="ico verde">
            <IconoAgenda />
          </span>
          <div>
            {t.fichaje}
            <small>{t.fichajeSub}</small>
          </div>
        </div>
        <div className={aviso.ver ? "aviso vivo ver" : "aviso vivo"} aria-hidden="true">
          <span className="ico">
            <IconoDoc />
          </span>
          <div>
            <span>{aviso.texto}</span>
            <small>{t.avisoSub}</small>
          </div>
        </div>
      </div>
      <p className="pie-escena">{t.pie}</p>
    </div>
  );
}

function IconoAgenda() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function IconoDoc() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 3h8l4 4v14H6z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M9 12h6M9 16h6" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
