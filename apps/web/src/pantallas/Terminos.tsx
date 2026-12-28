import { X } from 'lucide-react';
import { createContext, use, useId, useRef, type ToggleEvent } from 'react';
import { partirTerminos, type Glosario } from '../../../../content/tipos.ts';
import { Texto } from '../Texto.tsx';

export const GlosarioActual = createContext<Glosario>({});

/** Texto con fórmulas y términos que se tocan para ampliar, escritos como `[[término]]` o `[[como se lee|término]]`. */
export function TextoAmpliable({ children }: { children: string }) {
  const glosario = use(GlosarioActual);
  return partirTerminos(children).map((p, i) =>
    p.clave && glosario[p.clave] ? (
      <Termino key={i} texto={p.texto} titulo={p.clave} definicion={glosario[p.clave] ?? ''} />
    ) : (
      <Texto key={i}>{p.texto}</Texto>
    ),
  );
}

/** Debajo de la palabra o, si no cabe, encima. Va en coordenadas de la página: al desplazar, acompaña al texto. */
function ubicar(tarjeta: HTMLElement, palabra: HTMLElement) {
  const margen = 8;
  const { clientWidth, clientHeight } = document.documentElement;
  const p = palabra.getBoundingClientRect();
  const { width, height } = tarjeta.getBoundingClientRect();
  const izquierda = Math.max(margen, Math.min(p.left, clientWidth - width - margen));
  const abajo = p.bottom + margen;
  const cabeAbajo = abajo + height <= clientHeight || p.top < height + margen;
  tarjeta.style.left = `${izquierda + scrollX}px`;
  tarjeta.style.top = `${(cabeAbajo ? abajo : p.top - height - margen) + scrollY}px`;
}

/** Tarjeta flotante del navegador: se cierra con Esc o tocando fuera, y el foco vuelve al término. */
function Termino({ texto, titulo, definicion }: { texto: string; titulo: string; definicion: string }) {
  const id = useId();
  const palabra = useRef<HTMLButtonElement>(null);
  // Se mide ya abierta; hasta ubicarla no se pinta, para que no salte.
  const alAbrir = (e: ToggleEvent<HTMLElement>) => {
    if (e.newState === 'open') e.currentTarget.style.visibility = 'hidden';
  };
  const abierta = (e: ToggleEvent<HTMLElement>) => {
    if (e.newState !== 'open' || !palabra.current) return;
    ubicar(e.currentTarget, palabra.current);
    e.currentTarget.style.visibility = '';
  };
  // Son `span` porque el término vive dentro de un párrafo.
  return (
    <>
      <button ref={palabra} type="button" className="termino" popoverTarget={id}>
        {texto}
      </button>
      <span
        id={id}
        popover="auto"
        className="termino-tarjeta"
        role="dialog"
        aria-label={titulo}
        onBeforeToggle={alAbrir}
        onToggle={abierta}
      >
        <span className="termino-cabeza">
          <strong>{titulo}</strong>
          <button type="button" className="boton" popoverTarget={id} popoverTargetAction="hide" aria-label="Cerrar">
            <X />
          </button>
        </span>
        <Texto>{definicion}</Texto>
      </span>
    </>
  );
}
