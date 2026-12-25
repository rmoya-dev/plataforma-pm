import { evaluarPaso, mezclar, type ClavePaso, type ClaveReto, type Paso, type Reto, type Respuesta } from '@pm/engine';
import { useState, type FormEvent } from 'react';
import type { Curva } from '../../../../content/tipos.ts';
import { Grafica } from '../Grafica.tsx';
import { Texto } from '../Texto.tsx';

/** Un reto con sus pasos. Si ya está resuelto, muestra las respuestas y explicaciones para repasar. */
export function RetoCertificacion({
  reto,
  clave,
  curva,
  resuelto,
  onResuelto,
}: {
  reto: Reto;
  clave: ClaveReto;
  curva: Curva | undefined;
  resuelto: boolean;
  onResuelto: () => void;
}) {
  const [hechos, setHechos] = useState(resuelto ? reto.pasos.length : 0);
  const varios = reto.pasos.length > 1;
  const completo = hechos >= reto.pasos.length;

  return (
    <article className="reto" aria-labelledby={`reto-${reto.clave}`}>
      <h4 id={`reto-${reto.clave}`}>
        {reto.titulo}
        {reto.jefe && <span className="insignia">Reto final</span>}
      </h4>
      <p>
        <Texto>{reto.relato}</Texto>
      </p>
      {curva && <Grafica curva={curva} descripcion={`Gráfica del reto «${reto.titulo}»`} />}
      {reto.pasos.slice(0, hechos + 1).map((paso, i) => {
        const clavePaso = clave.pasos[paso.clave];
        if (!clavePaso) return null;
        return (
          <PasoReto
            key={paso.clave}
            paso={paso}
            clave={clavePaso}
            titulo={varios ? `Paso ${i + 1} de ${reto.pasos.length}: ${paso.etiqueta ?? ''}` : null}
            resuelto={i < hechos}
            onResuelto={() => {
              setHechos(i + 1);
              if (i + 1 === reto.pasos.length) onResuelto();
            }}
          />
        );
      })}
      {completo && clave.dictamen && (
        <div className="aviso aviso-ok">
          <strong>Dictamen</strong>
          <p>
            <Texto>{clave.dictamen}</Texto>
          </p>
        </div>
      )}
    </article>
  );
}

function PasoReto({
  paso,
  clave,
  titulo,
  resuelto,
  onResuelto,
}: {
  paso: Paso;
  clave: ClavePaso;
  titulo: string | null;
  resuelto: boolean;
  onResuelto: () => void;
}) {
  // El orden se decide una vez por visita: no cambia mientras el estudiante piensa.
  const [opciones] = useState(() => (paso.tipo === 'opciones' ? mezclar(paso.opciones) : []));
  const [descartadas, setDescartadas] = useState<readonly string[]>([]);
  const [fallos, setFallos] = useState(0);
  const [texto, setTexto] = useState('');
  const [aviso, setAviso] = useState<string | null>(null);

  function responder(respuesta: Respuesta) {
    // Con pocas alternativas la pista sirve desde el primer error; en los números, desde el segundo.
    const r = evaluarPaso(paso, clave, respuesta, paso.tipo === 'opciones' ? fallos + 1 : fallos);
    if (r.estado === 'correcta') return onResuelto();
    if (r.estado !== 'incorrecta') return setAviso('Escribe un número, por ejemplo 12.5.');
    setFallos((f) => f + 1);
    if (respuesta.tipo === 'opciones') setDescartadas((d) => [...d, respuesta.opcion]);
    setAviso(r.pista ? `Todavía no. Pista: ${r.pista}` : 'Todavía no. Revisa y vuelve a intentarlo.');
  }

  function enviar(e: FormEvent) {
    e.preventDefault();
    responder({ tipo: 'numero', texto });
  }

  return (
    <div className="paso">
      {titulo && <p className="nota">{titulo}</p>}
      <p className="pregunta">
        <Texto>{paso.enunciado}</Texto>
      </p>
      {paso.tipo === 'opciones' && clave.tipo === 'opciones' && (
        <div className="opciones" role="group" aria-label="Alternativas">
          {opciones.map((o) => {
            const correcta = resuelto && o.clave === clave.correcta;
            return (
              <button
                key={o.clave}
                type="button"
                className={`boton alternativa ${correcta ? 'alternativa-correcta' : descartadas.includes(o.clave) ? 'alternativa-descartada' : ''}`}
                disabled={resuelto || descartadas.includes(o.clave)}
                onClick={() => responder({ tipo: 'opciones', opcion: o.clave })}
              >
                {correcta && <span aria-label="Correcta">✓ </span>}
                <Texto>{o.texto}</Texto>
              </button>
            );
          })}
        </div>
      )}
      {paso.tipo === 'numero' &&
        clave.tipo === 'numero' &&
        (resuelto ? (
          <p>
            {paso.etiquetaCampo}: <strong>{clave.valor.toFixed(paso.decimales)}</strong>
          </p>
        ) : (
          <form onSubmit={enviar}>
            <label className="etiqueta" htmlFor={`paso-${paso.clave}`}>
              {paso.etiquetaCampo}
            </label>
            <div className="acciones">
              <input
                id={`paso-${paso.clave}`}
                className="campo campo-nota"
                inputMode="decimal"
                autoComplete="off"
                value={texto}
                onChange={(e) => {
                  setTexto(e.target.value);
                  setAviso(null);
                }}
              />
              <button type="submit" className="boton boton-principal">
                Comprobar
              </button>
            </div>
          </form>
        ))}
      {!resuelto && aviso && (
        <p className="aviso aviso-pista" role="alert">
          <Texto>{aviso}</Texto>
        </p>
      )}
      {!resuelto && fallos >= 2 && clave.guia && (
        <details open>
          <summary>Paso a paso</summary>
          <ol>
            {clave.guia.map((g) => (
              <li key={g}>
                <Texto>{g}</Texto>
              </li>
            ))}
          </ol>
        </details>
      )}
      {resuelto && (
        <p className="explicacion">
          <strong>Correcto.</strong> <Texto>{clave.explicacion}</Texto>
        </p>
      )}
    </div>
  );
}
