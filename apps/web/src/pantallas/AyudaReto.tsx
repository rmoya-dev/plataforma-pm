import { BookOpen, ChevronDown, Lightbulb, TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import type { Apoyo, Teoria } from '../../../../content/tipos.ts';
import { Texto } from '../Texto.tsx';

/** Lo que hace falta para este reto y un ejemplo parecido, que se va descubriendo paso a paso. */
export function AyudaReto({ apoyo }: { apoyo: Apoyo }) {
  const { pasos, situacion } = apoyo.ejemplo;
  const [vistos, setVistos] = useState(0);
  const quedan = pasos.length - vistos;
  return (
    <section aria-label="Aprende">
      <h4 className="apoyo-titulo">
        <Texto>{apoyo.titulo}</Texto>
      </h4>
      {apoyo.parrafos.map((p) => (
        <p key={p}>
          <Texto>{p}</Texto>
        </p>
      ))}
      <div className="ejemplo">
        <p className="ejemplo-titulo">Ejemplo resuelto</p>
        <p>
          <Texto>{situacion}</Texto>
        </p>
        <ol className="ejemplo-pasos" aria-live="polite">
          {pasos.slice(0, vistos).map((p) => (
            <li key={p}>
              <Texto>{p}</Texto>
            </li>
          ))}
        </ol>
        {quedan > 0 && (
          <div className="acciones">
            <button type="button" className="boton" onClick={() => setVistos((v) => v + 1)}>
              <ChevronDown /> {vistos === 0 ? 'Ver el primer paso' : `Ver el paso ${vistos + 1} de ${pasos.length}`}
            </button>
            {vistos > 0 && quedan > 1 && (
              <button type="button" className="boton boton-suave" onClick={() => setVistos(pasos.length)}>
                Ver todos
              </button>
            )}
          </div>
        )}
      </div>
      <p className="aviso aviso-pista">
        <TriangleAlert /> <strong>Ten cuidado:</strong> <Texto>{apoyo.cuidado}</Texto>
      </p>
    </section>
  );
}

/** Teoría de toda la fase. Queda plegada cuando el reto tiene su propia ayuda. */
export function TeoriaFase({ teoria, abierta }: { teoria: Teoria; abierta: boolean }) {
  return (
    <details className="teoria" open={abierta}>
      <summary>
        <BookOpen /> <span className="lista-titulo">Teoría: {teoria.titulo}</span>
      </summary>
      {teoria.parrafos.map((p) => (
        <p key={p}>
          <Texto>{p}</Texto>
        </p>
      ))}
      <ul>
        {teoria.puntos.map((p) => (
          <li key={p}>
            <Texto>{p}</Texto>
          </li>
        ))}
      </ul>
      <p className="aviso idea">
        <Lightbulb /> <strong>Idea clave:</strong> <Texto>{teoria.idea}</Texto>
      </p>
    </details>
  );
}
