import { ArrowRight, Check, RotateCcw, Undo2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { leerNumero } from '@pm/engine';
import { acerca, describir, enTex, operar, resuelta, solucion, type Operacion } from '../../../../content/despeje.ts';
import type { EcuacionLineal } from '../../../../content/tipos.ts';
import { num } from '../../../../content/formato.ts';
import { Formula } from '../Formula.tsx';
import { Texto } from '../Texto.tsx';
import { CampoNumero } from './CampoNumero.tsx';

/** El estudiante elige qué hacer en los dos lados y ve cómo queda la ecuación. No da XP ni se guarda. */
export function Despeje({
  ecuaciones,
  hechas,
  onHechas,
}: {
  ecuaciones: readonly EcuacionLineal[];
  /** Cuántas ya resolvió: al volver sigue en la que falta. */
  hechas: number;
  onHechas: (n: number) => void;
}) {
  const [cual, setCual] = useState(hechas);
  const inicio = ecuaciones[cual];
  const [pasos, setPasos] = useState<readonly { hecho: string; queda: EcuacionLineal }[]>([]);
  const [hacer, setHacer] = useState<Operacion['hacer']>('restar');
  const [texto, setTexto] = useState('');
  const [conX, setConX] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);

  function abrir(n: number) {
    setCual(n);
    setPasos([]);
    setAviso(null);
  }

  if (!inicio)
    return (
      <>
        <div className="meta meta-lograda" role="status">
          <Check />
          <span>
            <strong>Resolviste las {ecuaciones.length} ecuaciones.</strong> Ahora, resuelve tu reto.
          </span>
        </div>
        <button type="button" className="boton boton-suave" onClick={() => abrir(0)}>
          <RotateCcw /> Repetir las ecuaciones
        </button>
      </>
    );
  const actual = pasos.at(-1)?.queda ?? inicio;
  const lista = resuelta(actual);

  function aplicar(e: FormEvent) {
    e.preventDefault();
    // Con la casilla de x marcada, un campo vacío vale 1x.
    const n = leerNumero(texto.trim() === '' && conX && hacer !== 'dividir' ? '1' : texto);
    if (n === null || n === 0) return setAviso('Escribe un número distinto de cero.');
    const o: Operacion = hacer === 'dividir' ? { hacer, numero: n } : { hacer, numero: n, conX };
    const queda = operar(actual, o);
    if (!queda) return;
    setPasos((p) => [...p, { hecho: describir(o), queda }]);
    setTexto('');
    setConX(false);
    if (resuelta(queda)) onHechas(Math.max(hechas, cual + 1));
    // Es válido, pero no ayuda: se dice sin borrarlo, para que decida si lo deshace.
    setAviso(
      acerca(actual, queda) || resuelta(queda)
        ? null
        : 'La igualdad sigue siendo cierta, pero la $x$ todavía no está más sola. ¿Qué número la acompaña?',
    );
  }

  return (
    <>
      <p className="nota nota-junta">
        Ecuación {cual + 1} de {ecuaciones.length}
      </p>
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
        <Comprobacion key={cual} ecuacion={inicio} x={solucion(inicio)} />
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
            <CampoNumero
              etiqueta="Número para los dos lados"
              valor={texto}
              onCambio={(t) => {
                setTexto(t);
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
            <p className="aviso aviso-pista" role="alert">
              <Texto>{aviso}</Texto>
            </p>
          )}
        </form>
      )}
      <div className="acciones">
        <button
          type="button"
          className="boton"
          disabled={pasos.length === 0}
          onClick={() => {
            setPasos((p) => p.slice(0, -1));
            setAviso(null);
          }}
        >
          <Undo2 /> Deshacer
        </button>
        {lista && (
          <button type="button" className="boton" onClick={() => abrir(cual + 1)}>
            {cual + 1 < ecuaciones.length ? 'Siguiente ecuación' : 'Terminar'} <ArrowRight />
          </button>
        )}
      </div>
    </>
  );
}

/** El estudiante escribe cuánto da cada lado de la primera ecuación: así comprueba de verdad. */
function Comprobacion({ ecuacion: { a, b, c, d }, x }: { ecuacion: EcuacionLineal; x: number }) {
  const lados = [
    { nombre: 'izquierdo', tex: enTex({ a, b, c, d }).split('=')[0] ?? '', valor: a * x + b },
    { nombre: 'derecho', tex: enTex({ a, b, c, d }).split('=')[1] ?? '', valor: c * x + d },
  ];
  const [textos, setTextos] = useState(['', '']);
  const [mal, setMal] = useState<readonly string[] | null>(null);
  const bien = mal?.length === 0;

  function comprobar(e: FormEvent) {
    e.preventDefault();
    setMal(lados.filter((l, i) => leerNumero(textos[i] ?? '') !== l.valor).map((l) => l.nombre));
  }

  return (
    <div className="comprobacion">
      <p className="aviso aviso-ok" role="status">
        <Check /> <strong>¡Quedó sola!</strong>{' '}
        <Texto>{`Ahora comprueba: pon $x=${num(x)}$ en la primera ecuación. ¿Cuánto da cada lado?`}</Texto>
      </p>
      <form onSubmit={comprobar}>
        <div className="comprobacion-lados">
          {lados.map((l, i) => (
            <div key={l.nombre}>
              <p className="etiqueta">
                Lado {l.nombre}: <Formula tex={l.tex} />
              </p>
              <CampoNumero
                etiqueta={`Valor del lado ${l.nombre}`}
                valor={textos[i] ?? ''}
                onCambio={(t) => {
                  setTextos((v) => v.map((otro, j) => (j === i ? t : otro)));
                  setMal(null);
                }}
              />
            </div>
          ))}
        </div>
        {!bien && (
          <button type="submit" className="boton boton-principal">
            Comprobar
          </button>
        )}
      </form>
      <div role="status">
        {bien && (
          <p className="aviso aviso-ok">
            <Check /> <Texto>{`Los dos lados dan ${lados[0]?.valor ?? ''}. $x=${num(x)}$ es la solución.`}</Texto>
          </p>
        )}
        {mal && !bien && (
          <p className="aviso aviso-pista">
            Revisa {mal.length === 2 ? 'los dos lados' : `el lado ${mal[0] ?? ''}`}.{' '}
            <Texto>{`Escribe ${num(x)} en lugar de $x$: primero multiplica y después suma o resta.`}</Texto>
          </p>
        )}
      </div>
    </div>
  );
}
