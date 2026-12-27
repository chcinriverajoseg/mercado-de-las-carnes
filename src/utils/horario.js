// Cálculos de horario en hora de Chile (America/Santiago), sin importar
// en qué zona horaria esté el teléfono del cliente.
import { NEGOCIO } from "../data/negocio";

const ZONA = "America/Santiago";
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

function aMinutos(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

// { dia: 0-6, minutos: desde medianoche, fechaISO: "2026-10-26" } en hora chilena
export function ahoraChile(fecha = new Date()) {
  const partes = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: ZONA,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      weekday: "short",
      hour12: false,
    })
      .formatToParts(fecha)
      .map((p) => [p.type, p.value])
  );
  const dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    dia: dias[partes.weekday],
    minutos: (Number(partes.hour) % 24) * 60 + Number(partes.minute),
    fechaISO: `${partes.year}-${partes.month}-${partes.day}`,
  };
}

// "2026-12-31" + 1 -> "2027-01-01" (se calcula en UTC para no depender del teléfono)
function sumarDias(fechaISO, n) {
  const d = new Date(fechaISO + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

const diaSemana = (fechaISO) => new Date(fechaISO + "T12:00:00Z").getUTCDay();

function textoFecha(fechaISO, opciones) {
  return new Date(fechaISO + "T12:00:00Z").toLocaleDateString("es-CL", { ...opciones, timeZone: "UTC" });
}

// Horario de una fecha: ["09:30", "19:30"], o null si ese día no se atiende.
export function horarioDe(fechaISO) {
  if (NEGOCIO.feriadosCerrados.includes(fechaISO.slice(5)) || NEGOCIO.fechasCerradas.includes(fechaISO)) return null;
  return NEGOCIO.horarioSemana[diaSemana(fechaISO)] || null;
}

// Estado del local: { abierto, texto }
export function estadoLocal(fecha = new Date()) {
  const { fechaISO, minutos } = ahoraChile(fecha);
  const hoy = horarioDe(fechaISO);
  if (hoy) {
    const [abre, cierra] = hoy.map(aMinutos);
    if (minutos >= abre && minutos < cierra) return { abierto: true, texto: `Abierto ahora · cierra a las ${hoy[1]}` };
    if (minutos < abre) return { abierto: false, texto: `Cerrado · abre hoy a las ${hoy[0]}` };
  }
  // Buscar el próximo día con horario
  for (let i = 1; i <= 7; i++) {
    const f = sumarDias(fechaISO, i);
    const h = horarioDe(f);
    if (h) return { abierto: false, texto: `Cerrado · abre ${i === 1 ? "mañana" : "el " + DIAS[diaSemana(f)]} a las ${h[0]}` };
  }
  return { abierto: false, texto: "Cerrado" };
}

// ¿Todavía se alcanza a entregar hoy? (al menos 1 hora antes del cierre)
export function alcanzaHoy(fecha = new Date()) {
  const { fechaISO, minutos } = ahoraChile(fecha);
  const hoy = horarioDe(fechaISO);
  return Boolean(hoy) && minutos < aMinutos(hoy[1]) - 60;
}

// Próximos días con atención para elegir entrega: [{ valor: "2026-10-26", etiqueta: "Hoy" }, …]
export function proximosDias(cantidad = 6, fecha = new Date()) {
  const { fechaISO } = ahoraChile(fecha);
  const lista = [];
  // Mira hasta 2 semanas adelante: los días cerrados se saltan.
  for (let i = 0; i <= 14 && lista.length < cantidad; i++) {
    if (i === 0 && !alcanzaHoy(fecha)) continue;
    const valor = sumarDias(fechaISO, i);
    if (!horarioDe(valor)) continue;
    const etiqueta =
      i === 0
        ? "Hoy"
        : i === 1
          ? "Mañana"
          : textoFecha(valor, { weekday: "short", day: "numeric", month: "short" }).replace(/^./, (c) => c.toUpperCase());
    lista.push({ valor, etiqueta });
  }
  return lista;
}

// Franjas que se pueden cumplir en una fecha: ["Mañana (10:00 – 13:00)", …]
// Deben caber en el horario de ese día y, si es hoy, quedar al menos 1 hora.
export function franjasDe(valor, fecha = new Date()) {
  const horario = valor && horarioDe(valor);
  if (!horario) return [];
  const [abre, cierra] = horario.map(aMinutos);
  const { fechaISO, minutos } = ahoraChile(fecha);
  return NEGOCIO.franjas
    .filter((f) => aMinutos(f.desde) >= abre && aMinutos(f.hasta) <= cierra)
    .filter((f) => valor !== fechaISO || minutos < aMinutos(f.hasta) - 60)
    .map((f) => `${f.nombre} (${f.desde} – ${f.hasta})`);
}

// "2026-10-27" -> "martes 27 de octubre"
export function fechaLarga(valor) {
  if (!valor) return "";
  return textoFecha(valor, { weekday: "long", day: "numeric", month: "long" });
}
