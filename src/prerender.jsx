// Versión del sitio para generar HTML al compilar (la usa scripts/prerender.mjs).
// En el navegador no se carga: ahí parte main.jsx.
/* eslint-disable react-refresh/only-export-components -- no es una pantalla: solo corre al compilar */
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { ShopProvider } from "./context/ShopContext.jsx";
import { CatalogoProvider } from "./context/CatalogoContext.jsx";
import { parseCSV } from "./data/catalogo";

export { PLANILLA_URL } from "./data/negocio";

// csv: texto de la planilla, o null para usar productos.js
export function render(csv) {
  return renderToString(
    <CatalogoProvider filasIniciales={csv ? parseCSV(csv) : null}>
      <ShopProvider>
        <App />
      </ShopProvider>
    </CatalogoProvider>
  );
}
