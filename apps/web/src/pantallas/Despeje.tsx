import { ArrowRight, Check, Undo2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { leerNumero } from '@pm/engine';
import { describir, enTex, operar, resuelta, type Operacion } from '../../../../content/despeje.ts';
import type { EcuacionLineal } from '../../../../content/tipos.ts';
import { Formula } from '../Formula.tsx';
import { Texto } from '../Texto.tsx';

/** El estudiante elige qué hacer en los dos lados y ve cómo queda la ecuación. No da XP ni se guarda. */
export function Despeje({ ecuaciones }: { ecuaciones: readonly EcuacionLineal[] }) {
  const [cual, setCual] = useState(0);
  const inicio = ecuaciones[cual % ecuaciones.length];
  const [pasos, setPasos] = useState<readonly { hecho: string; queda: EcuacionLineal }[]>([]);
  const [hacer, setHacer] = useState<Operacion['hacer']>('restar');
  const [texto, setTexto] = useState('');
  const [conX, setConX] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  if (!inicio) return null;
  const actual = pasos.at(-1)?.queda ?? inicio;
  const lista = resuelta(actual);

  function aplicar(e: FormEvent) {
    e.preventDefault();
    // Con la casilla de x marcada, un campo vacío vale 1x.
    const n = leerNumero(texto.trim() === '' && conX && hacer !== 'dividir' ? '1' : texto);
    if (n === null || n <= 0) return setAviso('Escribe un número mayor que cero.');
    const o: Operacion = hacer === 'dividir' ? { hacer, numero: n } : { hacer, numero: n, conX };
    const queda = operar(actual, o);
    if (!queda) return;
    setPasos((p) => [...p, { hecho: describir(o), queda }]);
    setTexto('');
    setConX(false);
    setAviso(null);
  }

  return (
    <>
      <p className="nota nota-junta">
        Deja sola la incógnita: elige qué hacer en los dos lados. Si algo se complica, deshaz y prueba otra cosa.
      </p>
      <ol className="despeje" aria-label="Pasos" aria-live="polite">
        <li>
          <Formula tex={enTex(inicio)} />
        </li>
        {pasos.map((p, i) => (
          <li key={i}>
            <span className="nota">
              <Texto>{p.hecho}</Texto>
            </span>
            <Formula tex={enTex(p.queda)} />
          </li>
        ))}
      </ol>
      {lista ? (
        <p className="aviso aviso-ok" role="status">
          <Check /> <strong>¡Quedó sola!</strong> Reemplaza ese valor en la primera ecuación y comprueba que los dos
          lados dan lo mismo.
        </p>
      ) : (
        <form onSubmit={aplicar}>
          <div className="modos modos-3" role="group" aria-label="Qué hacer en los dos lados">
            {(['sumar', 'restar', 'dividir'] as const).map((h) => (
              <button key={h} type="button" aria-pressed={hacer === h} onClick={() => setHacer(h)}>
                {h === 'sumar' ? 'Sumar' : h === 'restar' ? 'Restar' : 'Dividir'}
              </button>
            ))}
          </div>
          <div className="acciones">
            <input
              className="campo campo-nota"
              inputMode="decimal"
              autoComplete="off"
              aria-label="Número para los dos lados"
              value={texto}
              onChange={(e) => {
                setTexto(e.target.value);
                setAviso(null);
              }}
            />
            {hacer !== 'dividir' && (
              <label className="con-x">
                <input
                  type="checkbox"
                  aria-label="Con la incógnita"
                  checked={conX}
                  onChange={(e) => setConX(e.target.checked)}
                />{' '}
                con <Formula tex="x" />
              </label>
            )}
            <button type="submit" className="boton boton-principal">
              Aplicar
            </button>
          </div>
          {aviso && (
            <p className="error" role="alert">
              {aviso}
            </p>
          )}
        </form>
      )}
      <div className="acciones">
        <button
          type="button"
          className="boton"
          disabled={pasos.length === 0}
          onClick={() => setPasos((p) => p.slice(0, -1))}
        >
          <Undo2 /> Deshacer
        </button>
        {ecuaciones.length > 1 && (
          <button
            type="button"
            className="boton"
            onClick={() => {
              setCual((c) => c + 1);
              setPasos([]);
            }}
          >
            Otra ecuación <ArrowRight />
          </button>
        )}
      </div>
    </>
  );
}
