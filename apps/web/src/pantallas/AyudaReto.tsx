import { BookOpen, ChevronDown, Lightbulb, PencilLine, Sigma, TriangleAlert } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import type { Ampliacion, Apoyo, FormulaLeida, Teoria } from '../../../../content/tipos.ts';
import { Formula } from '../Formula.tsx';
import { Texto } from '../Texto.tsx';
import { EjemploCompletar } from './EjemploCompletar.tsx';
import { TextoAmpliable } from './Terminos.tsx';

/** Lo que hace falta para este reto y un ejemplo parecido, que se va descubriendo paso a paso. */
export function AyudaReto({ apoyo, abierta }: { apoyo: Apoyo; abierta: boolean }) {
  const { ejemplo, pistas } = apoyo;
  const resuelto = ejemplo.completar ? (
    <EjemploCompletar situacion={ejemplo.situacion} pasos={ejemplo.completar} />
  ) : (
    <EjemploResuelto {...ejemplo} />
  );
  return (
    <details className="teoria" open={abierta}>
      <summary>
        <PencilLine />{' '}
        <span className="lista-titulo">
          Para este reto: <Texto>{apoyo.titulo}</Texto>
        </span>
      </summary>
      {apoyo.parrafos.map((p) => (
        <p key={p}>
          <TextoAmpliable>{p}</TextoAmpliable>
        </p>
      ))}
      <EnSimbolos formulas={apoyo.formulas} />
      {pistas ? <Pistas pistas={pistas}>{resuelto}</Pistas> : resuelto}
      <p className="aviso aviso-pista">
        <TriangleAlert /> <strong>Ten cuidado:</strong> <Texto>{apoyo.cuidado}</Texto>
      </p>
      <Ampliar explicaciones={apoyo.ampliar} />
    </details>
  );
}

function EjemploResuelto({ situacion, pasos }: { situacion: string; pasos: readonly string[] }) {
  const [vistos, setVistos] = useState(0);
  const quedan = pasos.length - vistos;
  return (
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
  );
}

/** Para integrar lo aprendido: pistas de una en una, y el ejemplo solo si hace falta. */
function Pistas({ pistas, children }: { pistas: readonly string[]; children: ReactNode }) {
  const [vistas, setVistas] = useState(0);
  const [conEjemplo, setConEjemplo] = useState(false);
  return (
    <div className="pistas">
      <p>Ya tienes lo necesario para resolverlo. Inténtalo primero; si te trabas, abre una pista.</p>
      <ol className="ejemplo-pasos" aria-label="Pistas" aria-live="polite">
        {pistas.slice(0, vistas).map((p) => (
          <li key={p}>
            <Texto>{p}</Texto>
          </li>
        ))}
      </ol>
      <div className="acciones">
        {vistas < pistas.length && (
          <button type="button" className="boton" onClick={() => setVistas((v) => v + 1)}>
            <Lightbulb /> {vistas === 0 ? 'Ver una pista' : 'Ver otra pista'}
          </button>
        )}
        {!conEjemplo && (
          <button type="button" className="boton boton-suave" onClick={() => setConEjemplo(true)}>
            Necesito ver el ejemplo
          </button>
        )}
      </div>
      {conEjemplo && children}
    </div>
  );
}

/** Teoría general de la fase, siempre antes de la ayuda del reto. */
export function TeoriaFase({ teoria, abierta }: { teoria: Teoria; abierta: boolean }) {
  return (
    <details className="teoria" open={abierta}>
      <summary>
        <BookOpen /> <span className="lista-titulo">Teoría: {teoria.titulo}</span>
      </summary>
      {teoria.parrafos.map((p) => (
        <p key={p}>
          <TextoAmpliable>{p}</TextoAmpliable>
        </p>
      ))}
      <EnSimbolos formulas={teoria.formulas} />
      <ul>
        {teoria.puntos.map((p) => (
          <li key={p}>
            <TextoAmpliable>{p}</TextoAmpliable>
          </li>
        ))}
      </ul>
      <p className="aviso idea">
        <Lightbulb /> <strong>Idea clave:</strong> <TextoAmpliable>{teoria.idea}</TextoAmpliable>
      </p>
      <Ampliar explicaciones={teoria.ampliar} />
    </details>
  );
}

function EnSimbolos({ formulas }: { formulas: readonly FormulaLeida[] | undefined }) {
  if (!formulas) return null;
  return (
    <div className="cuadro cuadro-formula">
      <p className="cuadro-titulo">
        <Sigma /> En símbolos
      </p>
      {formulas.map((f) => (
        <div key={f.tex}>
          <Formula bloque tex={f.tex} />
          <p>
            <TextoAmpliable>{f.lectura}</TextoAmpliable>
          </p>
        </div>
      ))}
    </div>
  );
}

function Ampliar({ explicaciones }: { explicaciones: readonly Ampliacion[] | undefined }) {
  return explicaciones?.map((a) => (
    <details key={a.titulo} className="ampliar">
      <summary>{a.titulo}</summary>
      {a.parrafos.map((p) => (
        <p key={p}>
          <TextoAmpliable>{p}</TextoAmpliable>
        </p>
      ))}
    </details>
  ));
}
