import { useEffect } from 'react';

const marcada = () => (history.state as { capa?: boolean } | null)?.capa === true;
const marcar = () => history.pushState({ capa: true }, '');

/**
 * El botón «Atrás» del celular o del navegador cierra lo que está abierto, en vez de salir de la plataforma.
 * Mientras haya una capa abierta se deja una entrada en el historial, que «Atrás» consume.
 *
 * @param capa Lo que está abierto encima del inicio; `null` si no hay nada.
 * @param cerrar Qué hacer al retroceder; `null` si no debe pasar nada, como durante un reto en vivo.
 */
export function useAtras(capa: string | null, cerrar: (() => void) | null): void {
  useEffect(() => {
    if (capa !== null && !marcada()) marcar();
    // Se cerró con su propio botón: se retira la entrada, para que «Atrás» no quede sin efecto una vez.
    if (capa === null && marcada()) history.back();
  }, [capa]);

  useEffect(() => {
    if (capa === null) return;
    const alRetroceder = () => {
      if (cerrar) cerrar();
      else marcar();
    };
    window.addEventListener('popstate', alRetroceder);
    return () => window.removeEventListener('popstate', alRetroceder);
  }, [capa, cerrar]);
}
