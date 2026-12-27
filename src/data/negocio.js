// Datos del negocio en UN solo lugar. Si algo cambia (teléfono, horario,
// dirección, despacho), se edita aquí y se actualiza en todo el sitio.

// Número de WhatsApp del local: formato 569XXXXXXXX (sin +, sin espacios).
export const WHATSAPP_NUMBER = "56947754592";

export const NEGOCIO = {
  nombre: "Mercado de las Carnes",
  url: "https://mercado-de-las-carnes.vercel.app",
  direccion: "Avenida Concón Reñaca 355",
  comuna: "Concón",
  region: "Región de Valparaíso",
  codigoPostal: "2510000",

  // Despacho
  zonaDespacho: "Concón y Reñaca",
  pedidoMinimo: 1000,
  despachoGratisDesde: 40000, // 0 = sin despacho gratis
  despachoTodosLosDias: true,

  // Horario para mostrar (texto)
  horarios: [
    { dia: "Lunes a sábado", horas: "09:30 – 19:30" },
    { dia: "Domingo", horas: "10:00 – 15:00" },
    { dia: "Feriados irrenunciables", horas: "Cerrado" },
  ],
  // Horario para calcular "Abierto ahora" (0 = domingo … 6 = sábado)
  horarioSemana: {
    0: ["10:00", "15:00"],
    1: ["09:30", "19:30"],
    2: ["09:30", "19:30"],
    3: ["09:30", "19:30"],
    4: ["09:30", "19:30"],
    5: ["09:30", "19:30"],
    6: ["09:30", "19:30"],
  },

  // Franjas para programar despacho o retiro
  // (cada día solo se ofrecen las que caben dentro de su horario de atención)
  franjas: [
    { nombre: "Mañana", desde: "10:00", hasta: "13:00" },
    { nombre: "Tarde", desde: "15:00", hasta: "19:00" },
  ],

  // Feriados irrenunciables: el local cierra todos los años ("MM-DD").
  // Si algún año atienden (solo dueños o familia), borrar esa fecha.
  feriadosCerrados: ["01-01", "05-01", "09-18", "09-19", "12-25"],
  // Otros días puntuales sin atención ("AAAA-MM-DD"), ej: vacaciones o inventario.
  fechasCerradas: [],
};

// Planilla de Google con precios, stock y ofertas (ver README → "Planilla de precios").
// Pega aquí el enlace "Publicar en la web" en formato CSV. Vacío = se usan los precios de productos.js.
export const PLANILLA_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vS1hueBi4H3FHMgKWwct_gyW_Ik6c7TALLNYv7U_BT0Y1LAYeYxJ-OtZHI61L_mgaB9UBLjahabNyul/pub?output=csv";

// Enlace de EDICIÓN de esa planilla. Lo abre el botón "Panel del local" del pie de página.
// Google pide iniciar sesión: solo quienes tengan permiso pueden editar. Vacío = no se muestra el botón.
export const PANEL_URL =
  "https://docs.google.com/spreadsheets/d/1pxTWfGF6RREVQ6sCm8rvxGjWRq6G5NiYYMS6-5LREIg/edit";

// Redes y comunidad. Pega aquí los enlaces reales: lo que quede vacío no se muestra.
export const REDES = {
  instagram: "https://www.instagram.com/mercadodelascarnesconcon/",
  grupoWhatsapp: "", // enlace de invitación al grupo, ej: "https://chat.whatsapp.com/XXXX"
  googleResenas: "", // enlace a la ficha de Google (reseñas)
};

// Datos legales del negocio (aparecen en Términos, Privacidad y Cambios).
// Vacío = se omiten del texto. Completar con los datos reales antes del lanzamiento.
export const LEGAL = {
  razonSocial: "", // ej: "Comercializadora XYZ SpA"
  rut: "", // ej: "76.123.456-7"
  correo: "", // correo de contacto para reclamos y datos personales
  actualizado: "noviembre de 2026",
};

export const FORMAS_PAGO = ["Efectivo", "Transferencia", "Tarjeta (débito/crédito)"];

// Arma un enlace de WhatsApp con un mensaje ya escrito.
export function waLink(texto = "Hola, quiero hacer un pedido") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
}

// ¿El número sigue siendo el de ejemplo? Se usa para avisar en desarrollo.
export const WHATSAPP_ES_EJEMPLO = WHATSAPP_NUMBER === "56912345678";
