import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NEGOCIO, LEGAL, FORMAS_PAGO, waLink } from "../data/negocio";
import { formatCLP } from "../utils/format";

// Páginas legales que se abren sobre el sitio con #terminos, #privacidad o #cambios.
// IMPORTANTE: texto base orientativo. Debe revisarlo una persona con conocimientos legales
// y completarse con los datos de LEGAL en negocio.js antes del lanzamiento.

const PAGINAS = ["terminos", "privacidad", "cambios"];

const empresa = [LEGAL.razonSocial, LEGAL.rut && `RUT ${LEGAL.rut}`].filter(Boolean).join(", ");
const quien = `${NEGOCIO.nombre}${empresa ? ` (${empresa})` : ""}`;
const contacto = LEGAL.correo
  ? `por WhatsApp o al correo ${LEGAL.correo}`
  : "por WhatsApp o directamente en el local";
const direccion = `${NEGOCIO.direccion}, ${NEGOCIO.comuna}`;

function Seccion({ titulo, children }) {
  return (
    <section className="mb-7">
      <h3 className="font-semibold text-brand-cream mb-2">{titulo}</h3>
      <div className="space-y-2 text-sm leading-relaxed text-brand-cream-dim">{children}</div>
    </section>
  );
}

function Terminos() {
  return (
    <>
      <Seccion titulo="1. Quiénes somos">
        <p>
          Este sitio es operado por {quien}, con local en {direccion}. Puedes contactarnos {contacto}.
        </p>
      </Seccion>
      <Seccion titulo="2. Cómo funcionan los pedidos">
        <p>
          El sitio funciona como catálogo: armas tu pedido y lo envías por WhatsApp. El pedido queda confirmado
          solo cuando te respondemos confirmando disponibilidad, monto final y horario de entrega o retiro.
        </p>
        <p>
          Los precios publicados son por kilo o por unidad según se indica, incluyen IVA y pueden cambiar sin
          aviso previo. Se respeta el precio vigente al momento de confirmar el pedido.
        </p>
      </Seccion>
      <Seccion titulo="3. Peso de los productos">
        <p>
          Los cortes se preparan al momento, por lo que el peso final puede variar levemente respecto a lo
          pedido. Te informamos el peso y el monto exacto antes de entregar.
        </p>
      </Seccion>
      <Seccion titulo="4. Despacho y retiro">
        <p>
          Despachamos en {NEGOCIO.zonaDespacho}. El pedido mínimo para despacho es{" "}
          {formatCLP(NEGOCIO.pedidoMinimo)}
          {NEGOCIO.despachoGratisDesde > 0 &&
            ` y el despacho es gratis en compras sobre ${formatCLP(NEGOCIO.despachoGratisDesde)}`}
          . Bajo ese monto, el costo depende de la distancia y se informa antes de confirmar.
        </p>
        <p>También puedes retirar sin costo en nuestro local, en el horario que acordemos.</p>
      </Seccion>
      <Seccion titulo="5. Pagos">
        <p>Aceptamos: {FORMAS_PAGO.join(", ")}. El pago se coordina al confirmar el pedido.</p>
      </Seccion>
      <Seccion titulo="6. Stock y fotos">
        <p>
          El stock mostrado es referencial y se confirma al tomar el pedido. Las fotos son ilustrativas: cada
          corte es natural y puede variar en forma y tamaño.
        </p>
      </Seccion>
      <Seccion titulo="7. Tus derechos">
        <p>
          Estos términos no limitan los derechos que te otorga la Ley N° 19.496 sobre Protección de los
          Derechos de los Consumidores. Ante cualquier problema, escríbenos primero para solucionarlo; también
          puedes acudir al SERNAC.
        </p>
      </Seccion>
    </>
  );
}

function Privacidad() {
  return (
    <>
      <Seccion titulo="Qué datos usamos">
        <p>
          Este sitio no tiene registro de usuarios ni guarda tus datos en un servidor. Cuando envías un pedido,
          tu nombre, dirección e indicaciones viajan en el mensaje de WhatsApp que tú mismo envías.
        </p>
        <p>
          Tu carrito y tus datos de entrega se guardan solo en tu propio navegador, para que no tengas que
          escribirlos de nuevo. Puedes borrarlos vaciando el carrito o los datos de navegación.
        </p>
      </Seccion>
      <Seccion titulo="Para qué los usamos">
        <p>
          Solo para preparar, despachar y cobrar tu pedido, y para contactarte sobre él. No vendemos ni
          compartimos tus datos con terceros con fines comerciales.
        </p>
      </Seccion>
      <Seccion titulo="Estadísticas de visitas">
        <p>
          Usamos estadísticas anónimas de visitas (sin cookies ni datos personales) para saber cuántas
          personas usan el sitio y mejorarlo.
        </p>
      </Seccion>
      <Seccion titulo="Tus derechos">
        <p>
          Puedes pedir que revisemos, corrijamos o eliminemos los datos de tus pedidos escribiéndonos {contacto},
          conforme a la legislación chilena de protección de datos personales.
        </p>
      </Seccion>
    </>
  );
}

function Cambios() {
  return (
    <>
      <Seccion titulo="Revisa tu pedido al recibirlo">
        <p>
          Te pedimos revisar los productos al momento de la entrega o del retiro. Si algo no está bien (corte
          equivocado, falta un producto o un problema de calidad), avísanos ese mismo día {contacto}, idealmente
          con una foto.
        </p>
      </Seccion>
      <Seccion titulo="Cómo lo solucionamos">
        <p>
          Si el problema es nuestro, te ofrecemos reponer el producto, cambiarlo por otro o devolverte el dinero
          de ese producto, según prefieras.
        </p>
      </Seccion>
      <Seccion titulo="Productos perecibles">
        <p>
          Por tratarse de alimentos frescos y perecibles, por higiene y seguridad no podemos recibir productos
          que ya salieron de la cadena de frío o fueron manipulados, salvo que tengan un problema de calidad.
        </p>
      </Seccion>
      <Seccion titulo="Garantía legal">
        <p>
          Lo anterior no reemplaza tus derechos de garantía según la Ley N° 19.496 del Consumidor.
        </p>
      </Seccion>
    </>
  );
}

const CONTENIDO = {
  terminos: { titulo: "Términos y condiciones", Cuerpo: Terminos },
  privacidad: { titulo: "Política de privacidad", Cuerpo: Privacidad },
  cambios: { titulo: "Cambios y devoluciones", Cuerpo: Cambios },
};

const leerHash = () => {
  if (typeof window === "undefined") return null; // al generar el HTML no hay navegador
  const h = window.location.hash.replace("#", "");
  return PAGINAS.includes(h) ? h : null;
};

export default function Legal() {
  const [pagina, setPagina] = useState(leerHash);

  useEffect(() => {
    const onHash = () => setPagina(leerHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!pagina) return;
    const onKey = (e) => e.key === "Escape" && cerrar();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pagina]);

  function cerrar() {
    // Quita el #… de la URL sin saltar al inicio de la página.
    history.replaceState(null, "", window.location.pathname + window.location.search);
    setPagina(null);
  }

  const actual = pagina && CONTENIDO[pagina];

  return (
    <AnimatePresence>
      {actual && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/70 z-[95]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={cerrar}
          />
          <div className="fixed inset-0 z-[96] flex items-end sm:items-center justify-center sm:p-4 pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={actual.titulo}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "tween", duration: 0.22 }}
              className="pointer-events-auto w-full sm:max-w-2xl max-h-[90vh] flex flex-col bg-brand-panel border border-brand-line rounded-t-2xl sm:rounded-2xl shadow-2xl shadow-black/60"
            >
              <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-brand-line">
                <div>
                  <h2 className="font-display text-2xl">{actual.titulo}</h2>
                  <p className="text-xs text-brand-gray mt-1">Última actualización: {LEGAL.actualizado}</p>
                </div>
                <button onClick={cerrar} aria-label="Cerrar" className="text-brand-gray hover:text-brand-red-text text-2xl leading-none">
                  ×
                </button>
              </div>

              <div className="overflow-y-auto px-6 py-6">
                <nav className="flex flex-wrap gap-2 mb-7" aria-label="Documentos legales">
                  {PAGINAS.map((p) => (
                    <a
                      key={p}
                      href={"#" + p}
                      className={
                        "text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors " +
                        (p === pagina
                          ? "border-brand-red bg-brand-red/15 text-brand-cream"
                          : "border-brand-line text-brand-cream-dim hover:border-brand-red/60")
                      }
                    >
                      {CONTENIDO[p].titulo}
                    </a>
                  ))}
                </nav>
                <actual.Cuerpo />
                <p className="text-xs text-brand-gray border-t border-brand-line pt-5">
                  ¿Dudas?{" "}
                  <a href={waLink("Hola, tengo una consulta")} target="_blank" rel="noopener" className="text-brand-red-text hover:underline">
                    Escríbenos por WhatsApp
                  </a>
                  .
                </p>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
