import {
  evaluarPaso,
  mezclar,
  pausaTrasFallo,
  type ClavePaso,
  type ClaveReto,
  type Paso,
  type PasoClasificar,
  type Reto,
  type Respuesta,
  type Tabla,
} from '@pm/engine';
import { Sigma } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { numero } from '../../../../content/formato.ts';
import type { Dibujo } from '../../../../content/tipos.ts';
import { Grafica } from '../Grafica.tsx';
import { Texto } from '../Texto.tsx';
import { CampoNumero } from './CampoNumero.tsx';

/** Lo intentado en un paso. Vive fuera del reto: salir y volver a entrar no borra la espera. */
export interface Intento {
  fallos: number;
  descartadas: readonly string[];
  /** Hasta cuándo esperar, en milisegundos; 0 si no hay espera. */
  hasta: number;
}
export type Intentos = Map<string, Intento>;

/** Un reto con sus pasos. Si ya está resuelto, muestra las respuestas y explicaciones para repasar. */
export function RetoCertificacion({
  reto,
  clave,
  grafica,
  resuelto,
  intentos,
  conPausa,
  guiado = false,
  onResuelto,
}: {
  reto: Reto;
  clave: ClaveReto;
  grafica: Dibujo | undefined;
  resuelto: boolean;
  intentos: Intentos;
  /** El docente la recorre sin esperas. */
  conPausa: boolean;
  guiado?: boolean;
  onResuelto: () => void;
}) {
  const [hechos, setHechos] = useState(resuelto ? reto.pasos.length : 0);
  const varios = reto.pasos.length > 1;
  const completo = hechos >= reto.pasos.length;

  return (
    <article className="reto" aria-labelledby={`reto-${reto.clave}`}>
      <h4 id={`reto-${reto.clave}`}>
        {guiado ? 'Tu reto' : 'El caso'}
        {reto.jefe && <span className="insignia">Reto final</span>}
      </h4>
      <p>
        <Texto>{reto.relato}</Texto>
      </p>
      {reto.tabla && <TablaReto tabla={reto.tabla} />}
      {grafica && <Grafica dibujo={grafica} descripcion={`Gráfica del reto «${reto.titulo}»`} />}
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
            clavePropia={`${reto.clave}/${paso.clave}`}
            intentos={intentos}
            conPausa={conPausa}
            onResuelto={() => {
              setHechos(i + 1);
              if (i + 1 === reto.pasos.length) onResuelto();
            }}
          />
        );
      })}
      {completo && clave.alFinal && (
        <div className="cuadro cuadro-formula">
          <p className="cuadro-titulo">
            <Sigma /> Ahora, la fórmula
          </p>
          <p>
            <Texto>{clave.alFinal}</Texto>
          </p>
        </div>
      )}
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
  clavePropia,
  intentos,
  conPausa,
  onResuelto,
}: {
  paso: Paso;
  clave: ClavePaso;
  titulo: string | null;
  resuelto: boolean;
  clavePropia: string;
  intentos: Intentos;
  conPausa: boolean;
  onResuelto: () => void;
}) {
  const [previo] = useState(() => intentos.get(clavePropia));
  // El orden se decide una vez por visita: no cambia mientras el estudiante piensa.
  const [opciones] = useState(() => (paso.tipo === 'opciones' ? mezclar(paso.opciones) : []));
  const [descartadas, setDescartadas] = useState<readonly string[]>(previo?.descartadas ?? []);
  const [fallos, setFallos] = useState(previo?.fallos ?? 0);
  const [marcada, setMarcada] = useState<string | null>(null);
  const [hasta, setHasta] = useState(previo?.hasta ?? 0);
  const [aLaPrimera, setALaPrimera] = useState(false);
  const espera = useEspera(hasta);
  const [texto, setTexto] = useState('');
  const [aviso, setAviso] = useState<string | null>(null);
  const [errores, setErrores] = useState<readonly string[]>([]);

  function responder(respuesta: Respuesta) {
    // Al elegir, la pista sirve desde el primer error; en los números, desde el segundo.
    const r = evaluarPaso(paso, clave, respuesta, paso.tipo === 'numero' ? fallos : fallos + 1);
    if (r.estado === 'correcta') {
      setALaPrimera(fallos === 0);
      return onResuelto();
    }
    if (r.estado !== 'incorrecta') return setAviso('Escribe un número, por ejemplo 12.5.');
    const pausa = conPausa ? pausaTrasFallo(paso.tipo, fallos + 1) : 0;
    const intento: Intento = {
      fallos: fallos + 1,
      descartadas: respuesta.tipo === 'opciones' ? [...descartadas, respuesta.opcion] : descartadas,
      hasta: pausa === 0 ? 0 : Date.now() + pausa * 1000,
    };
    intentos.set(clavePropia, intento);
    setFallos(intento.fallos);
    setDescartadas(intento.descartadas);
    setHasta(intento.hasta);
    setMarcada(null);
    setErrores(r.errores);
    // Primero, qué pasó en ese error. La pista llega si con eso no bastó.
    const pista = r.pista && !(r.mensajes && fallos === 0) ? `Pista: ${r.pista}` : null;
    setAviso(
      r.mensajes || pista
        ? ['Todavía no.', ...(r.mensajes ?? []), ...(pista ? [pista] : [])].join(' ')
        : 'Todavía no. Revisa y vuelve a intentarlo.',
    );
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
        <>
          <div className="opciones" role="group" aria-label="Alternativas">
            {opciones.map((o) => {
              const correcta = resuelto && o.clave === clave.correcta;
              return (
                <button
                  key={o.clave}
                  type="button"
                  className={`boton alternativa ${correcta ? 'alternativa-correcta' : descartadas.includes(o.clave) ? 'alternativa-descartada' : marcada === o.clave ? 'alternativa-marcada' : ''}`}
                  aria-pressed={resuelto ? undefined : marcada === o.clave}
                  disabled={resuelto || descartadas.includes(o.clave)}
                  onClick={() => setMarcada(o.clave)}
                >
                  {correcta && <span aria-label="Correcta">✓ </span>}
                  <Texto>{o.texto}</Texto>
                </button>
              );
            })}
          </div>
          {!resuelto && (
            <Comprobar
              espera={espera}
              listo={marcada !== null}
              onClick={() => marcada && responder({ tipo: 'opciones', opcion: marcada })}
            />
          )}
        </>
      )}
      {paso.tipo === 'numero' &&
        clave.tipo === 'numero' &&
        (resuelto ? (
          <p>
            {paso.etiquetaCampo}: <strong>{numero(clave.valor, paso.decimales)}</strong>
          </p>
        ) : (
          <form onSubmit={enviar}>
            <label className="etiqueta" htmlFor={`paso-${paso.clave}`}>
              {paso.etiquetaCampo}
            </label>
            <div className="acciones">
              <CampoNumero
                id={`paso-${paso.clave}`}
                valor={texto}
                onCambio={(t) => {
                  setTexto(t);
                  setAviso(null);
                }}
              />
              <button type="submit" className="boton boton-principal">
                Comprobar
              </button>
            </div>
          </form>
        ))}
      {paso.tipo === 'clasificar' && clave.tipo === 'clasificar' && (
        <Clasificar
          paso={paso}
          correctas={resuelto ? clave.correctas : null}
          errores={errores}
          espera={espera}
          onComprobar={(elementos) => responder({ tipo: 'clasificar', elementos })}
        />
      )}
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
          <strong>{aLaPrimera ? 'Correcto a la primera.' : 'Correcto.'}</strong> <Texto>{clave.explicacion}</Texto>
        </p>
      )}
    </div>
  );
}

/** Segundos que faltan para poder volver a responder. */
function useEspera(hasta: number): number {
  const [ahora, setAhora] = useState(() => Date.now());
  useEffect(() => {
    if (hasta === 0) return;
    let reloj: ReturnType<typeof setTimeout>;
    const marcar = () => {
      const n = Date.now();
      setAhora(n);
      if (n < hasta) reloj = setTimeout(marcar, 250);
    };
    reloj = setTimeout(marcar);
    return () => clearTimeout(reloj);
  }, [hasta]);
  return Math.max(0, Math.ceil((hasta - ahora) / 1000));
}

function Comprobar({ espera, listo, onClick }: { espera: number; listo: boolean; onClick: () => void }) {
  return (
    <button type="button" className="boton boton-principal comprobar" disabled={!listo || espera > 0} onClick={onClick}>
      {espera > 0 ? `Lee el mensaje · ${espera} s` : 'Comprobar'}
    </button>
  );
}

function TablaReto({ tabla }: { tabla: Tabla }) {
  return (
    <div className="tabla-marco">
      <table className="tabla-reto">
        <thead>
          <tr>
            {[tabla.encabezado, ...tabla.columnas].map((c) => (
              <th key={c} scope="col">
                <Texto>{c}</Texto>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tabla.filas.map((f) => (
            <tr key={f.encabezado}>
              <th scope="row">
                <Texto>{f.encabezado}</Texto>
              </th>
              {f.valores.map((v, i) => (
                <td key={i}>
                  <Texto>{v}</Texto>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Asignar una categoría a cada elemento. Se comprueba todo junto y se marca lo que falta corregir. */
function Clasificar({
  paso,
  correctas,
  errores,
  espera,
  onComprobar,
}: {
  paso: PasoClasificar;
  /** Presente cuando ya está resuelto. */
  correctas: Readonly<Record<string, string>> | null;
  errores: readonly string[];
  espera: number;
  onComprobar: (elementos: Record<string, string>) => void;
}) {
  const [elementos] = useState(() => mezclar(paso.elementos));
  const [elegidas, setElegidas] = useState<Record<string, string>>({});
  const mostradas = correctas ?? elegidas;

  return (
    <>
      {elementos.map((e) => (
        <fieldset
          key={e.clave}
          className={`clasificar ${errores.includes(e.clave) && !correctas ? 'clasificar-mal' : ''}`}
        >
          <legend>
            <Texto>{e.texto}</Texto>
            {errores.includes(e.clave) && !correctas && <strong className="error"> Revisa esta</strong>}
          </legend>
          {paso.categorias.map((c) => (
            <label key={c.clave}>
              <input
                type="radio"
                name={`${paso.clave}-${e.clave}`}
                checked={mostradas[e.clave] === c.clave}
                disabled={correctas !== null}
                onChange={() => setElegidas((v) => ({ ...v, [e.clave]: c.clave }))}
              />
              <Texto>{c.texto}</Texto>
            </label>
          ))}
        </fieldset>
      ))}
      {!correctas && (
        <Comprobar
          espera={espera}
          listo={elementos.every((e) => elegidas[e.clave])}
          onClick={() => onComprobar(elegidas)}
        />
      )}
    </>
  );
}
