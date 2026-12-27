import { useEffect, useRef } from "react";

const ENFOCABLES = "a[href], button:not([disabled]), input:not([disabled]), select, textarea";

// Comportamiento de ventana para teclado y lectores de pantalla: al abrir lleva el foco
// adentro, Tab no se sale, Escape cierra, y al cerrar el foco vuelve a donde estaba.
// Uso: const ref = useDialogo(abierto, cerrar)  →  <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true">
export function useDialogo(abierto, cerrar) {
  const ref = useRef(null);

  useEffect(() => {
    if (!abierto) return;
    const anterior = document.activeElement;
    ref.current?.focus({ preventScroll: true });
    return () => {
      if (anterior?.isConnected) anterior.focus({ preventScroll: true });
    };
  }, [abierto]);

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e) => {
      if (e.key === "Escape") return cerrar();
      const caja = ref.current;
      if (e.key !== "Tab" || !caja) return;
      const lista = [...caja.querySelectorAll(ENFOCABLES)];
      if (!lista.length) return e.preventDefault();
      const primero = lista[0];
      const ultimo = lista[lista.length - 1];
      const actual = document.activeElement;
      if (e.shiftKey && (actual === primero || actual === caja || !caja.contains(actual))) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && (actual === ultimo || !caja.contains(actual))) {
        e.preventDefault();
        primero.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [abierto, cerrar]);

  return ref;
}
