import { ArrowRight, Check, ChevronRight, ListChecks } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { leerNumero } from '@pm/engine';
import type { PreguntaBase } from '../../../../content/tipos.ts';
import { guardarTexto, leerTexto } from '../enDispositivo.ts';
import { Texto } from '../Texto.tsx';
import { CampoNumero } from './CampoNumero.tsx';

/** Repaso antes del primer reto. No da XP ni nota: la explicación sale en el acto, se acierte o no. */
export function RevisaTuBase({
  preguntas,
  claveLocal,
}: {
  preguntas: readonly PreguntaBase[];
  claveLocal: string | null;
}) {
  const [hecha, setHecha] = useState(() => leerTexto(claveLocal) !== null);
  const [n, setN] = useState(0);
  const [texto, setTexto] = useState('');
  const [resultado, setResultado] = useState<'bien' | 'mal' | null>(null);
  const [aviso, setAviso] = useState(false);
  const [aciertos, setAciertos] = useState(0);
  const pregunta = preguntas[n];

  function comprobar(e: FormEvent) {
    e.preventDefault();
    const valor = leerNumero(texto);
    if (valor === null) return setAviso(true);
    // «18 %» también es 0.18, pero aquí se pide el decimal.
    const bien = !texto.includes('%') && Math.abs(valor - (pregunta?.valor ?? NaN)) < 1e-9;
    setResultado(bien ? 'bien' : 'mal');
    if (bien) setAciertos((a) => a + 1);
    if (n + 1 === preguntas.length) guardarTexto(claveLocal, 'hecha');
  }

  function seguir() {
    setTexto('');
    setResultado(null);
    if (n + 1 === preguntas.length) {
      setHecha(true);
      setN(0);
    } else setN(n + 1);
  }

  if (hecha || !pregunta)
    return (
      <section className="tarjeta base base-hecha" aria-label="Revisa tu base">
        <p>
          <Check /> <strong>Revisaste tu base.</strong>
          {aciertos > 0 && ` Acertaste ${aciertos} de ${preguntas.length}.`} Sigue con la fase 1.
        </p>
        <button
          type="button"
          className="boton boton-suave"
          onClick={() => {
            setHecha(false);
            setAciertos(0);
          }}
        >
          Repasar otra vez
        </button>
      </section>
    );

  return (
    <section className="tarjeta base" aria-labelledby="titulo-base">
      <h3 id="titulo-base">
        <ListChecks /> Revisa tu base
      </h3>
      <p className="nota nota-junta">
        Tres preguntas rápidas. No llevan nota: sirven para saber qué repasar antes de empezar.
      </p>
      <form onSubmit={comprobar}>
        <p className="pregunta">
          <span className="nota">
            {n + 1} de {preguntas.length}
          </span>{' '}
          <Texto>{pregunta.pregunta}</Texto>
        </p>
        <div className="acciones">
          <CampoNumero
            etiqueta="Tu respuesta"
            valor={texto}
            onCambio={(t) => {
              setTexto(t);
              setAviso(false);
            }}
          />
          {!resultado && (
            <button type="submit" className="boton boton-principal">
              Comprobar
            </button>
          )}
        </div>
      </form>
      <div role="status">
        {aviso && <p className="aviso aviso-pista">Escribe un número, por ejemplo 12.5.</p>}
        {resultado && (
          <p className={`aviso ${resultado === 'bien' ? 'aviso-ok' : 'aviso-pista'}`}>
            {resultado === 'bien' && <Check />} <strong>{resultado === 'bien' ? 'Correcto.' : 'Para repasar:'}</strong>{' '}
            <Texto>{resultado === 'bien' ? pregunta.siAcierta : pregunta.siFalla}</Texto>
          </p>
        )}
      </div>
      {resultado ? (
        <button type="button" className="boton boton-principal" onClick={seguir}>
          {n + 1 < preguntas.length ? 'Siguiente pregunta' : 'Terminar'} <ArrowRight />
        </button>
      ) : (
        n === 0 && (
          <p className="nota base-saltar">
            <ChevronRight /> Si prefieres, sigue directo con la fase 1.
          </p>
        )
      )}
    </section>
  );
}
