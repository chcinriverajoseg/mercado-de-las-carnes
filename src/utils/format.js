// Utilidades compartidas: precios, cantidades y estado de stock.

// "$6.990" -> 6990 (formato chileno, "." como separador de miles).
// "Consultar" -> 0
export function parsePrecio(precioStr) {
  const digits = String(precioStr).replace(/[^\d]/g, "");
  return parseInt(digits, 10) || 0;
}

// 6990 -> "$6.990"
export function formatCLP(numero) {
  return "$" + Math.round(numero).toLocaleString("es-CL");
}

// Los productos "/ kilo" se venden por peso (de medio en medio kilo);
// el resto (unidad, caja, paquete, bolsa) se vende por unidades enteras.
export function esPorKilo(unidad) {
  return String(unidad).includes("kilo");
}

export const PASO_KILO = 0.5;

// 1.5 -> "1,5 kg" | 0.5 -> "½ kg" | 3 (unidad) -> "3 un."
export function formatCantidad(cantidad, unidad) {
  if (!esPorKilo(unidad)) return `${cantidad} un.`;
  if (cantidad === 0.5) return "½ kg";
  return `${cantidad.toLocaleString("es-CL")} kg`;
}

// Cuánto se puede pedir de un producto: { paso, min, max, vendible }
// - min: "minimo" del producto (ej: 10 kg en la oferta por volumen) o un paso.
// - max: el stock de la planilla.
export function limites(producto) {
  const paso = esPorKilo(producto.unidad) ? PASO_KILO : 1;
  const min = Math.max(paso, Number(producto.minimo) || 0);
  const max = Math.floor((producto.stock ?? Infinity) / paso) * paso; // 2,3 kg de stock -> hasta 2 kg
  return { paso, min, max, vendible: max >= min };
}

// Deja una cantidad dentro de lo que se puede pedir.
export function ajustarCantidad(producto, cantidad) {
  const { min, max } = limites(producto);
  return Math.min(max, Math.max(min, cantidad));
}

// Umbral para mostrar "Últimas unidades".
const UMBRAL_POCAS = 6;

export function stockInfo(stock) {
  if (stock === 0) {
    return { label: "Agotado", nivel: "agotado", className: "bg-brand-gray/15 text-brand-gray border-brand-gray/30" };
  }
  if (stock <= UMBRAL_POCAS) {
    return { label: "Últimas unidades", nivel: "pocas", className: "bg-amber-500/15 text-amber-400 border-amber-500/30" };
  }
  return { label: "Disponible", nivel: "disponible", className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" };
}

// Normaliza texto para búsquedas: sin tildes, minúsculas.
export function normalizar(texto) {
  return String(texto)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

// Cuántas letras hay que cambiar para pasar de una palabra a otra ("lizo" -> "liso" = 1).
function distancia(a, b) {
  let fila = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const nueva = [i];
    for (let j = 1; j <= b.length; j++) {
      nueva[j] = Math.min(fila[j] + 1, nueva[j - 1] + 1, fila[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    fila = nueva;
  }
  return fila[b.length];
}

// Busca productos por nombre o categoría: { lista, aproximado }.
// Si no hay coincidencia exacta, tolera errores de escritura (aproximado = true).
export function buscarProductos(productos, busqueda) {
  const palabras = normalizar(busqueda).trim().split(/\s+/).filter(Boolean);
  if (!palabras.length) return { lista: [], aproximado: false };
  const texto = (p) => normalizar(p.nombre + " " + p.categoria);
  const exactos = productos.filter((p) => palabras.every((w) => texto(p).includes(w)));
  if (exactos.length) return { lista: exactos, aproximado: false };

  const parecida = (w, t) => {
    if (t.includes(w)) return true;
    const errores = w.length >= 7 ? 2 : w.length >= 4 ? 1 : 0;
    return errores > 0 && t.split(/[^a-z0-9]+/).some((x) => Math.abs(x.length - w.length) <= errores && distancia(w, x) <= errores);
  };
  const lista = productos.filter((p) => palabras.every((w) => parecida(w, texto(p))));
  return { lista, aproximado: lista.length > 0 };
}

// Info de oferta: { enOferta, antes, ahorroPct } (ahorroPct solo si hay precio anterior mayor)
export function ofertaInfo(producto) {
  const ahora = parsePrecio(producto.precio);
  const antes = parsePrecio(producto.precioAntes);
  const ahorroPct = antes > ahora && ahora > 0 ? Math.round((1 - ahora / antes) * 100) : 0;
  return { enOferta: Boolean(producto.oferta), antes: ahorroPct ? antes : 0, ahorroPct };
}
