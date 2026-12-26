import { X } from 'lucide-react';
import { createContext, use, useId } from 'react';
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

/** Tarjeta flotante del navegador: se cierra con Esc o tocando fuera, y el foco vuelve al término. */
function Termino({ texto, titulo, definicion }: { texto: string; titulo: string; definicion: string }) {
  const id = useId();
  // Son `span` porque el término vive dentro de un párrafo.
  return (
    <>
      <button type="button" className="termino" popoverTarget={id}>
        {texto}
      </button>
      <span id={id} popover="auto" className="termino-tarjeta" role="dialog" aria-label={titulo}>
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
