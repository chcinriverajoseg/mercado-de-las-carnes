import { useEffect, useRef, useState } from "react";
import { useCatalogo } from "../context/useCatalogo";
import { useShop } from "../context/useShop";

const estiloBase =
  "shrink-0 whitespace-nowrap text-xs font-semibold tracking-wide uppercase px-4 py-2 rounded-full border transition-all";
const estiloLink =
  estiloBase +
  " border-brand-line bg-brand-panel-2 text-brand-cream-dim hover:border-brand-red hover:text-brand-red-text hover:shadow-md hover:shadow-brand-red/20";

function irA(id) {
  // pequeño retraso para que React pinte la sección antes de hacer scroll
  setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 30);
}

export default function CategoryNav() {
  const { busqueda, setBusqueda } = useShop();
  const { categorias, ofertas } = useCatalogo();

  // En pantallas chicas la fila se desliza: se muestra una flecha mientras quede algo a la derecha.
  const filaRef = useRef(null);
  const [hayMas, setHayMas] = useState(false);
  useEffect(() => {
    const fila = filaRef.current;
    const revisar = () => setHayMas(fila.scrollWidth - fila.clientWidth - fila.scrollLeft > 8);
    const observador = new ResizeObserver(revisar);
    observador.observe(fila);
    [...fila.children].forEach((c) => observador.observe(c));
    fila.addEventListener("scroll", revisar, { passive: true });
    return () => {
      observador.disconnect();
      fila.removeEventListener("scroll", revisar);
    };
  }, [categorias, ofertas]);

  const onBuscar = (e) => {
    const valor = e.target.value;
    if (!busqueda && valor) irA("resultados");
    setBusqueda(valor);
  };

  const onCategoria = (e, id) => {
    if (busqueda) {
      e.preventDefault();
      setBusqueda("");
      irA(id);
    }
  };

  return (
    <div className="bg-brand-panel border-b border-brand-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex gap-2.5 items-center">
        <label className="relative shrink-0 w-40 sm:w-56">
          <span className="sr-only">Buscar producto</span>
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray pointer-events-none"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
            <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={busqueda}
            onChange={onBuscar}
            placeholder="Buscar corte o producto…"
            className="w-full bg-brand-bg border border-brand-line focus:border-brand-red outline-none rounded-full pl-9 pr-4 py-2 text-base sm:text-sm text-brand-cream placeholder:text-brand-gray"
          />
        </label>

        <div className="relative min-w-0 flex-1">
        {/* computador: todas a la vista en dos filas; celular y tablet: una fila que se desliza */}
        <div ref={filaRef} className="flex gap-2.5 lg:gap-2 overflow-x-auto no-scrollbar lg:flex-wrap lg:overflow-visible">
          {ofertas.length > 0 && (
            <a
              href="#ofertas"
              onClick={(e) => onCategoria(e, "ofertas")}
              className={estiloBase + " border-amber-400/70 bg-amber-400/10 text-amber-300 hover:bg-amber-400 hover:text-black"}
            >
              % Ofertas
            </a>
          )}

          <a
            href="#corte-semana"
            onClick={(e) => onCategoria(e, "corte-semana")}
            className={
              estiloBase +
              " border-brand-red bg-brand-red/15 text-brand-red-text hover:bg-brand-red hover:text-brand-cream hover:shadow-md hover:shadow-brand-red/30"
            }
          >
            ★ Corte de la semana
          </a>

          <a href="#calculadora" onClick={(e) => onCategoria(e, "calculadora")} className={estiloLink}>
            Calcula tu asado
          </a>

          {categorias.map((cat) => (
            <a key={cat.id} href={"#" + cat.id} onClick={(e) => onCategoria(e, cat.id)} className={estiloLink}>
              {cat.nombre}
            </a>
          ))}

          <span
            aria-disabled="true"
            className={
              estiloBase +
              " border-dashed border-brand-line bg-transparent text-brand-gray cursor-default flex items-center gap-2"
            }
          >
            Milanesa
            <span className="text-[10px] normal-case tracking-normal bg-brand-red/20 text-brand-red-text px-2 py-0.5 rounded-full">
              Próximamente
            </span>
          </span>
        </div>
        {hayMas && (
          <div className="absolute inset-y-0 right-0 flex items-center pl-10 bg-gradient-to-l from-brand-panel via-brand-panel/90 to-transparent pointer-events-none">
            <button
              type="button"
              onClick={() => filaRef.current.scrollBy({ left: filaRef.current.clientWidth * 0.8, behavior: "smooth" })}
              aria-label="Ver más categorías"
              className="pointer-events-auto w-8 h-8 rounded-full border border-brand-line bg-brand-panel-2 text-brand-cream hover:border-brand-red hover:text-brand-red-text flex items-center justify-center"
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
                <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
