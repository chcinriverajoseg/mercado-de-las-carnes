// Escribe el catálogo dentro de dist/index.html, para que Google y otros buscadores
// lean productos y precios sin ejecutar JavaScript. Corre solo con "npm run build".
// En el navegador la app parte igual que siempre y actualiza los precios desde la planilla.
// Si algo falla, el sitio se publica igual, solo que sin este HTML extra.
import { readFile, rm, writeFile } from "node:fs/promises";
import { build } from "vite";

const TEMPORAL = "node_modules/.prerender";
const HUECO = '<div id="root"></div>';

async function leerPlanilla(url) {
  if (!url) return null;
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const texto = await r.text();
    const titulos = texto.split("\n")[0].toLowerCase().split(",");
    if (!titulos.some((t) => t.replace(/[^a-z]/g, "") === "id")) throw new Error("no tiene la columna id");
    return texto;
  } catch (e) {
    console.warn("[prerender] No se pudo leer la planilla, uso productos.js:", e.message);
    return null;
  }
}

try {
  await build({
    logLevel: "warn",
    build: { ssr: "src/prerender.jsx", outDir: TEMPORAL, emptyOutDir: true, copyPublicDir: false },
  });
  const { render, PLANILLA_URL } = await import(new URL(`../${TEMPORAL}/prerender.js`, import.meta.url));
  const csv = await leerPlanilla(PLANILLA_URL);
  const html = await readFile("dist/index.html", "utf8");
  if (!html.includes(HUECO)) throw new Error("dist/index.html no tiene " + HUECO);
  // Función en replace: los precios llevan "$", que en un texto tendría significado especial.
  await writeFile("dist/index.html", html.replace(HUECO, () => `<div id="root">${render(csv)}</div>`));
  console.log(`✔ Catálogo incluido en el HTML (precios de ${csv ? "la planilla" : "productos.js"}).`);
} catch (e) {
  console.warn("[prerender] Se publica sin el catálogo en el HTML:", e);
} finally {
  await rm(TEMPORAL, { recursive: true, force: true });
}
