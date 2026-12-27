import { useEffect, useRef } from 'react';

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
  const previa = useRef<string | null>(null);

  useEffect(() => {
    if (capa !== null && !marcada()) marcar();
    if (capa === null && marcada()) {
      // Se cerró con su propio botón: se retira la entrada, para que «Atrás» no quede sin efecto una vez.
      if (previa.current !== null) history.back();
      // La marca viene de antes de recargar la página: retroceder volvería a cargarla, así que solo se borra.
      else history.replaceState(null, '');
    }
    previa.current = capa;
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
