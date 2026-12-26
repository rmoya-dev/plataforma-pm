import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type FocusEvent, type FormEvent } from 'react';
import {
  avisosDeFormulas,
  CLAVE_VACIA,
  erroresDeEjercicio,
  NOMBRE_CLAVE,
  NOMBRE_DIFICULTAD,
  textosDeEjercicio,
  type CarreraEjercicio,
  type Clave,
  type ContenidoEjercicio,
  type Dificultad,
  type Ejercicio,
} from '../ejercicios.ts';
import { formulasConError } from '../formulas.ts';
import { insertarFormula, type Plantilla } from '../insertar.ts';
import type { Tema } from '../temas.ts';
import { Texto } from '../Texto.tsx';
import { BarraFormulas } from './BarraFormulas.tsx';
import { ElegirDestino } from './ElegirDestino.tsx';
import { VistaEjercicio } from './VistaEjercicio.tsx';

const PASOS = ['El caso', 'Las preguntas', 'La clave (opcional)'] as const;

/** Campos que admiten fórmulas. El primero de cada paso recibe los botones si aún no se eligió otro. */
type CampoConFormulas = 'ej-enunciado' | 'ej-preguntas' | `ej-clave-${keyof Clave}`;
const PRINCIPAL: readonly CampoConFormulas[] = ['ej-enunciado', 'ej-preguntas', 'ej-clave-datos'];

function nombreDe(campo: CampoConFormulas): string {
  if (campo === 'ej-enunciado') return 'Enunciado';
  if (campo === 'ej-preguntas') return 'Preguntas';
  return NOMBRE_CLAVE[campo.slice('ej-clave-'.length) as keyof Clave];
}

/** Agrega o edita un ejercicio en tres pasos. Se puede ir a cualquiera y guardar desde todos. */
export function FormularioEjercicio({
  ejercicio,
  inicial,
  soloCorregir = false,
  temas,
  temaInicial,
  esAdmin,
  onGuardar,
  onCancelar,
}: {
  ejercicio: Ejercicio | null;
  /** Con qué empieza un ejercicio nuevo: una copia o uno pegado. */
  inicial?: ContenidoEjercicio | undefined;
  /** El ejercicio pegado todavía no va al banco: aquí solo se corrige. */
  soloCorregir?: boolean;
  temas: Tema[];
  temaInicial: number;
  esAdmin: boolean;
  onGuardar: (datos: ContenidoEjercicio, enBase: boolean) => Promise<void>;
  onCancelar: () => void;
}) {
  const [datos, setDatos] = useState<ContenidoEjercicio>(
    () =>
      inicial ??
      (ejercicio
        ? {
            tema: ejercicio.tema,
            carrera: ejercicio.carrera,
            dificultad: ejercicio.dificultad,
            titulo: ejercicio.titulo,
            referencia: ejercicio.referencia,
            enunciado: ejercicio.enunciado,
            preguntas: ejercicio.preguntas,
            clave: ejercicio.clave,
          }
        : {
            tema: temaInicial,
            carrera: null,
            dificultad: 'basico',
            titulo: '',
            referencia: '',
            enunciado: '',
            preguntas: [],
            clave: CLAVE_VACIA,
          }),
  );
  const [enBase, setEnBase] = useState(false);
  const [cambiado, setCambiado] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [errores, setErrores] = useState<string[]>([]);

  const delBancoBase = ejercicio !== null && ejercicio.docente_id === null;
  const avisos = avisosDeFormulas(textosDeEjercicio(datos));
  if (formulasConError(textosDeEjercicio(datos)).length > 0)
    avisos.push('Hay una fórmula mal escrita: se ve en rojo en la vista previa.');

  const [paso, setPaso] = useState(0);
  const [campo, setCampo] = useState<CampoConFormulas>('ej-enunciado');
  /** Qué dejar seleccionado después de insertar una fórmula. */
  const [seleccion, setSeleccion] = useState<{ inicio: number; fin: number } | null>(null);
  const tituloPaso = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!seleccion) return;
    const area = document.getElementById(campo) as HTMLTextAreaElement | null;
    area?.focus();
    area?.setSelectionRange(seleccion.inicio, seleccion.fin);
  }, [seleccion, campo]);

  function ir(i: number) {
    setPaso(i);
    setCampo(PRINCIPAL[i] ?? 'ej-enunciado');
    setSeleccion(null);
    requestAnimationFrame(() => tituloPaso.current?.focus());
  }

  function enfocar(e: FocusEvent<HTMLTextAreaElement>) {
    if (e.target.id !== campo) {
      setSeleccion(null);
      setCampo(e.target.id as CampoConFormulas);
    }
  }

  function insertar(plantilla: Plantilla) {
    const area = document.getElementById(campo) as HTMLTextAreaElement | null;
    if (!area) return;
    const r = insertarFormula(area.value, area.selectionStart, area.selectionEnd, plantilla);
    if (campo === 'ej-enunciado') cambiar({ enunciado: r.texto });
    else if (campo === 'ej-preguntas') cambiar({ preguntas: r.texto.split('\n') });
    else cambiar({ clave: { ...datos.clave, [campo.slice('ej-clave-'.length)]: r.texto } });
    setSeleccion({ inicio: r.inicio, fin: r.fin });
  }

  // Al crear, lo natural es seguir al otro paso; al editar o corregir, guardar.
  const sigue = !ejercicio && !soloCorregir && paso < PASOS.length - 1;
  const barra = <BarraFormulas destino={nombreDe(campo)} onInsertar={insertar} />;

  function cambiar(parte: Partial<ContenidoEjercicio>) {
    setDatos((d) => ({ ...d, ...parte }));
    setCambiado(true);
    setErrores([]);
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    const faltas = erroresDeEjercicio(datos);
    if (datos.tema === 0) faltas.unshift('Elige el tema.');
    setErrores(faltas);
    if (faltas.length > 0) {
      // Lleva al paso donde está lo primero que falta.
      if (datos.tema === 0 || !datos.titulo.trim() || !datos.enunciado.trim()) ir(0);
      else if (!datos.preguntas.some((p) => p.trim())) ir(1);
      return;
    }
    setGuardando(true);
    try {
      await onGuardar(datos, enBase);
    } catch (err) {
      setErrores([err instanceof Error ? err.message : 'No se pudo guardar el ejercicio.']);
      setGuardando(false);
    }
  }

  function cancelar() {
    if (!cambiado || window.confirm('Hay cambios sin guardar. ¿Salir de todos modos?')) onCancelar();
  }

  return (
    <section className="tarjeta" aria-labelledby="titulo-formulario">
      <h2 id="titulo-formulario">
        {soloCorregir ? 'Corregir ejercicio' : ejercicio ? 'Editar ejercicio' : 'Agregar ejercicio'}
      </h2>
      {delBancoBase && !esAdmin && (
        <p className="nota">Es un ejercicio del banco base. Al guardar se crea tu versión, solo para tus secciones.</p>
      )}
      <ol className="pasos-editor" aria-label="Pasos">
        {PASOS.map((p, i) => (
          <li key={p}>
            <button
              type="button"
              className="boton"
              aria-current={i === paso ? 'step' : undefined}
              onClick={() => ir(i)}
            >
              {i + 1}. {p}
            </button>
          </li>
        ))}
      </ol>
      <form className="editor" onSubmit={(e) => void enviar(e)}>
        <div className="editor-campos">
          <h3 ref={tituloPaso} tabIndex={-1}>
            {PASOS[paso]}
          </h3>
          {paso === 0 && (
            <>
              <div className="fila-campos fila-campos-ancha">
                <div>
                  <label htmlFor="ej-tema" className="etiqueta">
                    Tema
                  </label>
                  <select
                    id="ej-tema"
                    className="campo"
                    value={datos.tema}
                    onChange={(e) => cambiar({ tema: Number(e.target.value) })}
                  >
                    {datos.tema === 0 && <option value={0}>Elige un tema</option>}
                    {temas.map((t) => (
                      <option key={t.numero} value={t.numero}>
                        {t.numero}. {t.titulo}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="ej-carrera" className="etiqueta">
                    Carrera
                  </label>
                  <select
                    id="ej-carrera"
                    className="campo"
                    value={datos.carrera ?? ''}
                    onChange={(e) => cambiar({ carrera: (e.target.value || null) as CarreraEjercicio | null })}
                  >
                    <option value="">Ambas carreras</option>
                    <option value="derecho">Derecho</option>
                    <option value="psicologia">Psicología</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="ej-dificultad" className="etiqueta">
                    Dificultad
                  </label>
                  <select
                    id="ej-dificultad"
                    className="campo"
                    value={datos.dificultad}
                    onChange={(e) => cambiar({ dificultad: e.target.value as Dificultad })}
                  >
                    {(Object.keys(NOMBRE_DIFICULTAD) as Dificultad[]).map((d) => (
                      <option key={d} value={d}>
                        {NOMBRE_DIFICULTAD[d]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <label htmlFor="ej-titulo" className="etiqueta">
                Título
              </label>
              <input
                id="ej-titulo"
                className="campo"
                value={datos.titulo}
                maxLength={200}
                onChange={(e) => cambiar({ titulo: e.target.value })}
              />

              {barra}
              <label htmlFor="ej-enunciado" className="etiqueta">
                Enunciado
              </label>
              <textarea
                id="ej-enunciado"
                className="campo"
                rows={6}
                value={datos.enunciado}
                onChange={(e) => cambiar({ enunciado: e.target.value })}
                onFocus={enfocar}
              />

              <label htmlFor="ej-referencia" className="etiqueta">
                Referencia (opcional)
              </label>
              <input
                id="ej-referencia"
                className="campo"
                value={datos.referencia}
                onChange={(e) => cambiar({ referencia: e.target.value })}
              />
            </>
          )}
          {paso === 1 && (
            <>
              {barra}
              <label htmlFor="ej-preguntas" className="etiqueta">
                Preguntas (una por línea)
              </label>
              <textarea
                id="ej-preguntas"
                className="campo"
                rows={5}
                value={datos.preguntas.join('\n')}
                onChange={(e) => cambiar({ preguntas: e.target.value.split('\n') })}
                onFocus={enfocar}
              />
            </>
          )}
          {paso === 2 && (
            <>
              <p className="nota">Te servirá para calificar. Tus estudiantes no pueden verla.</p>

              {barra}
              {(Object.keys(NOMBRE_CLAVE) as (keyof Clave)[]).map((c) => (
                <div key={c}>
                  <label htmlFor={`ej-clave-${c}`} className="etiqueta">
                    {NOMBRE_CLAVE[c]}
                  </label>
                  <textarea
                    id={`ej-clave-${c}`}
                    className="campo"
                    rows={2}
                    value={datos.clave[c]}
                    onChange={(e) => cambiar({ clave: { ...datos.clave, [c]: e.target.value } })}
                    onFocus={enfocar}
                  />
                </div>
              ))}
            </>
          )}
          {esAdmin && (!ejercicio || delBancoBase) && <ElegirDestino enBase={enBase} onCambio={setEnBase} />}

          {avisos.map((a) => (
            <p key={a} className="nota aviso-formula">
              {a}
            </p>
          ))}
          {errores.length > 0 && (
            <div className="error" role="alert">
              {errores.map((x) => (
                <p key={x}>{x}</p>
              ))}
            </div>
          )}
          <div className="acciones acciones-formulario">
            {paso < PASOS.length - 1 && (
              <button
                type="button"
                className={`boton ${sigue ? 'boton-principal' : ''}`}
                disabled={guardando}
                onClick={() => ir(paso + 1)}
              >
                Siguiente <ArrowRight />
              </button>
            )}
            <button type="submit" className={`boton ${sigue ? '' : 'boton-principal'}`} disabled={guardando}>
              {guardando ? 'Guardando…' : soloCorregir ? 'Listo' : 'Guardar ejercicio'}
            </button>
            <button type="button" className="boton" disabled={guardando} onClick={cancelar}>
              Cancelar
            </button>
          </div>
        </div>
        <section className="editor-previa" aria-label="Vista previa">
          <h3>Vista previa</h3>
          <div className="previa">
            {textosDeEjercicio(datos).some((t) => t.trim()) ? (
              <>
                <p className="lista-titulo">
                  <Texto>{datos.titulo}</Texto>
                </p>
                <VistaEjercicio ejercicio={datos} />
              </>
            ) : (
              <p className="nota">Aquí verás el ejercicio mientras lo escribes.</p>
            )}
          </div>
        </section>
      </form>
    </section>
  );
}
