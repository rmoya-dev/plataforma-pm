import { useEffect, useMemo, useRef, useState } from 'react';
import {
  avisosDeFormulas,
  buscarRepetidos,
  leerEjerciciosPegados,
  NOMBRE_DIFICULTAD,
  nombreCarreraEjercicio,
  textosDeEjercicio,
  type ContenidoEjercicio,
  type EjercicioLeido,
} from '../ejercicios.ts';
import { formulasConError } from '../formulas.ts';
import type { Tema } from '../temas.ts';
import { Texto } from '../Texto.tsx';
import { ElegirDestino } from './ElegirDestino.tsx';
import { FormularioEjercicio } from './FormularioEjercicio.tsx';
import { PromptIA } from './PromptIA.tsx';
import { VistaEjercicio } from './VistaEjercicio.tsx';

const MAXIMO = 300;
const EJEMPLO = `Semana: 1
Carrera: Derecho
Dificultad: básico
Título: Escribe aquí el título
Escenario: Escribe aquí el caso
Preguntas:
a) Primera pregunta
b) Segunda pregunta
Datos: …
Variables: …
Ecuación: …
Interpretación: …
===
Semana: 1
…`;

type Item = EjercicioLeido & { id: number };

const contar = (n: number) => (n === 1 ? '1 ejercicio' : `${n} ejercicios`);

/** Agrega varios ejercicios a la vez: se pegan, se revisan uno por uno y se guardan los que están listos. */
export function PegarEjercicios({
  temas,
  temaInicial,
  conIA,
  existentes,
  esAdmin,
  onGuardar,
  onTerminar,
  onCancelar,
}: {
  temas: Tema[];
  temaInicial: number;
  /** Muestra antes el paso para preparar el prompt. */
  conIA: boolean;
  /** Lo que ya está en el banco, para avisar si algo se repite. */
  existentes: readonly ContenidoEjercicio[];
  esAdmin: boolean;
  onGuardar: (lista: ContenidoEjercicio[], enBase: boolean) => Promise<void>;
  onTerminar: (guardados: number, enBase: boolean) => void;
  onCancelar: () => void;
}) {
  const [texto, setTexto] = useState('');
  const [items, setItems] = useState<Item[] | null>(null);
  const [corrigiendo, setCorrigiendo] = useState<number | null>(null);
  const [guardados, setGuardados] = useState(0);
  const [enBase, setEnBase] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const [yaGuardados, setYaGuardados] = useState<ContenidoEjercicio[]>([]);
  const repetidos = useMemo(
    () =>
      buscarRepetidos(
        (items ?? []).map((e) => e.contenido),
        [...existentes, ...yaGuardados],
      ),
    [items, existentes, yaGuardados],
  );
  const revisando = items !== null;

  // Al pasar a la revisión o volver de corregir, la lista empieza a la vista.
  useEffect(() => {
    if (revisando && corrigiendo === null) titulo.current?.focus();
  }, [revisando, corrigiendo]);

  function revisar() {
    const leidos = leerEjerciciosPegados(texto, temas);
    if (leidos.length === 0 || leidos.length > MAXIMO) {
      setError(leidos.length === 0 ? 'No encontramos ejercicios en el texto.' : `Pega como máximo ${MAXIMO} a la vez.`);
      return;
    }
    setError(null);
    setItems(leidos.map((e, id) => ({ ...e, id })));
  }

  const listos = items?.filter((e) => e.motivos.length === 0) ?? [];
  const pendientes = items?.filter((e) => e.motivos.length > 0) ?? [];

  async function guardar() {
    setGuardando(true);
    setError(null);
    try {
      await onGuardar(
        listos.map((e) => e.contenido),
        enBase,
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudieron guardar los ejercicios.');
      setGuardando(false);
      return;
    }
    const total = guardados + listos.length;
    if (pendientes.length === 0) {
      onTerminar(total, enBase);
      return;
    }
    setGuardados(total);
    setYaGuardados((previos) => [...previos, ...listos.map((e) => e.contenido)]);
    setItems(pendientes);
    // Lo ya guardado no debe poder pegarse otra vez por accidente.
    setTexto('');
    setGuardando(false);
  }

  function quitar(id: number) {
    const quedan = (items ?? []).filter((e) => e.id !== id);
    if (quedan.length > 0) setItems(quedan);
    else if (guardados > 0) onTerminar(guardados, enBase);
    else setItems(null);
  }

  function volverAPegar() {
    if (window.confirm('Se descartarán los ejercicios sin guardar de esta lista. ¿Continuar?')) {
      setItems(null);
      setError(null);
    }
  }

  function cancelar() {
    const hayAlgo = items !== null || texto.trim() !== '';
    if (hayAlgo && !window.confirm('Hay ejercicios sin guardar. ¿Salir de todos modos?')) return;
    if (guardados > 0) onTerminar(guardados, enBase);
    else onCancelar();
  }

  const enCorreccion = items?.find((e) => e.id === corrigiendo);
  if (enCorreccion) {
    return (
      <FormularioEjercicio
        ejercicio={null}
        inicial={enCorreccion.contenido}
        soloCorregir
        temas={temas}
        temaInicial={temaInicial}
        esAdmin={false}
        onGuardar={(contenido) => {
          setItems((lista) => lista?.map((e) => (e.id === corrigiendo ? { ...e, contenido, motivos: [] } : e)) ?? null);
          setCorrigiendo(null);
          return Promise.resolve();
        }}
        onCancelar={() => setCorrigiendo(null)}
      />
    );
  }

  return (
    <section className="tarjeta" aria-labelledby="titulo-pegar">
      <h2 id="titulo-pegar">{conIA ? 'Crear con ayuda de IA' : 'Pegar varios ejercicios'}</h2>

      {!items && (
        <>
          {conIA && (
            <>
              <h3>1. Prepara el prompt</h3>
              <PromptIA temas={temas} temaInicial={temaInicial} />
              <h3>2. Pega la respuesta</h3>
              <p className="nota">Copia todo lo que respondió la IA y pégalo aquí. No tienes que ordenarlo.</p>
            </>
          )}
          {!conIA && (
            <>
              <p className="nota">
                Usa el mismo formato del Tutor PM. Separa los ejercicios con una línea <code>===</code>. La semana es la
                de la modalidad presencial (1 a 15). El «StarterPrompt» no se guarda.
              </p>
              <details>
                <summary>Ver el formato</summary>
                <pre className="formato">{EJEMPLO}</pre>
              </details>
            </>
          )}
          <label htmlFor="texto-pegado" className="etiqueta">
            {conIA ? 'Respuesta de la IA' : 'Ejercicios'}
          </label>
          <textarea
            id="texto-pegado"
            className="campo"
            rows={conIA ? 8 : 12}
            value={texto}
            onChange={(e) => {
              setTexto(e.target.value);
              setError(null);
            }}
          />
        </>
      )}

      {items && (
        <>
          <h3 ref={titulo} tabIndex={-1}>
            {conIA && '3. '}Revisa y guarda
          </h3>
          {guardados > 0 && (
            <p className="exito" role="status">
              {guardados === 1 ? 'Se guardó 1 ejercicio.' : `Se guardaron ${guardados} ejercicios.`}
            </p>
          )}
          <p>
            Listos: {listos.length} de {items.length}.{pendientes.length > 0 && ' Corrige o quita los demás.'}
          </p>
          {conIA && (
            <p className="aviso aviso-pista">
              La IA puede equivocarse en los cálculos. Abre cada ejercicio y revisa la clave antes de guardar.
            </p>
          )}
          <ul className="lista" aria-label="Ejercicios por revisar">
            {items.map((e, i) => (
              <Revision
                key={e.id}
                item={e}
                numero={i + 1}
                repetido={repetidos[i] ?? null}
                tema={temas.find((t) => t.numero === e.contenido.tema)}
                ocupado={guardando}
                onCorregir={() => setCorrigiendo(e.id)}
                onQuitar={() => quitar(e.id)}
              />
            ))}
          </ul>
          {esAdmin && <ElegirDestino enBase={enBase} onCambio={setEnBase} />}
        </>
      )}

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <div className="acciones acciones-formulario">
        {items ? (
          <>
            {listos.length > 0 && (
              <button
                type="button"
                className="boton boton-principal"
                disabled={guardando}
                onClick={() => void guardar()}
              >
                {guardando ? 'Guardando…' : `Guardar ${contar(listos.length)}`}
              </button>
            )}
            <button type="button" className="boton" disabled={guardando} onClick={volverAPegar}>
              Pegar otro texto
            </button>
          </>
        ) : (
          <button type="button" className="boton boton-principal" disabled={!texto.trim()} onClick={revisar}>
            Revisar
          </button>
        )}
        <button type="button" className="boton" disabled={guardando} onClick={cancelar}>
          Cancelar
        </button>
      </div>
    </section>
  );
}

function Revision({
  item: { contenido: e, motivos },
  numero,
  repetido,
  tema,
  ocupado,
  onCorregir,
  onQuitar,
}: {
  item: Item;
  numero: number;
  /** Título del ejercicio al que se parece demasiado. */
  repetido: string | null;
  tema: Tema | undefined;
  ocupado: boolean;
  onCorregir: () => void;
  onQuitar: () => void;
}) {
  const nombre = e.titulo || `Ejercicio ${numero}`;
  const textos = textosDeEjercicio(e);
  const avisos = avisosDeFormulas(textos);
  if (formulasConError(textos).length > 0) avisos.push('Hay una fórmula mal escrita: se ve en rojo en el ejercicio.');
  const listo = motivos.length === 0;
  return (
    <li className="lista-item">
      <details>
        <summary>
          <span className="lista-titulo">
            <Texto>{nombre}</Texto>
          </span>{' '}
          <span className={`insignia ${listo ? '' : 'insignia-falta'}`}>{listo ? 'Listo' : 'Por corregir'}</span>
          <span className="nota bloque">
            {tema ? `${tema.numero}. ${tema.titulo}` : 'Sin tema'} · {nombreCarreraEjercicio(e.carrera)} ·{' '}
            {NOMBRE_DIFICULTAD[e.dificultad]}
          </span>
        </summary>
        <VistaEjercicio ejercicio={e} />
      </details>
      {motivos.length > 0 && <p className="error">{motivos.join(' ')}</p>}
      {avisos.map((a) => (
        <p key={a} className="nota aviso-formula">
          {a}
        </p>
      ))}
      {repetido !== null && (
        <p className="aviso aviso-pista">
          Puede estar repetido: se parece a «<Texto>{repetido}</Texto>». Si es otra variante, guárdalo sin problema.
        </p>
      )}
      <div className="acciones">
        <button
          type="button"
          className="boton"
          disabled={ocupado}
          aria-label={`${listo ? 'Editar' : 'Corregir'} ${nombre}`}
          onClick={onCorregir}
        >
          {listo ? 'Editar' : 'Corregir'}
        </button>
        <button type="button" className="boton" disabled={ocupado} aria-label={`Quitar ${nombre}`} onClick={onQuitar}>
          Quitar
        </button>
      </div>
    </li>
  );
}
