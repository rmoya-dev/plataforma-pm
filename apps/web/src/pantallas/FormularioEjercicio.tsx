import { useState, type FormEvent } from 'react';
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
import type { Tema } from '../temas.ts';
import { ElegirDestino } from './ElegirDestino.tsx';
import { VistaEjercicio } from './VistaEjercicio.tsx';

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
    if (faltas.length > 0) return;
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
      <form onSubmit={(e) => void enviar(e)}>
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

        <label htmlFor="ej-enunciado" className="etiqueta">
          Enunciado
        </label>
        <textarea
          id="ej-enunciado"
          className="campo"
          rows={6}
          value={datos.enunciado}
          onChange={(e) => cambiar({ enunciado: e.target.value })}
          aria-describedby="ayuda-formulas"
        />
        <p id="ayuda-formulas" className="nota">
          Escribe las fórmulas entre signos de dólar. Ejemplo:{' '}
          <code>
            {'$'}x{'\u005e'}2 + 3x = 10{'$'}
          </code>
        </p>

        <label htmlFor="ej-preguntas" className="etiqueta">
          Preguntas (una por línea)
        </label>
        <textarea
          id="ej-preguntas"
          className="campo"
          rows={5}
          value={datos.preguntas.join('\n')}
          onChange={(e) => cambiar({ preguntas: e.target.value.split('\n') })}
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

        <h3>Clave de respuestas</h3>
        <p className="nota">Te servirá para calificar. Tus estudiantes no pueden verla.</p>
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
            />
          </div>
        ))}

        {esAdmin && (!ejercicio || delBancoBase) && <ElegirDestino enBase={enBase} onCambio={setEnBase} />}

        {(datos.enunciado.trim() || datos.preguntas.some((p) => p.trim())) && (
          <section aria-label="Vista previa">
            <h3>Vista previa</h3>
            <div className="previa">
              <VistaEjercicio ejercicio={datos} />
            </div>
          </section>
        )}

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
          <button type="submit" className="boton boton-principal" disabled={guardando}>
            {guardando ? 'Guardando…' : soloCorregir ? 'Listo' : 'Guardar ejercicio'}
          </button>
          <button type="button" className="boton" disabled={guardando} onClick={cancelar}>
            Cancelar
          </button>
        </div>
      </form>
    </section>
  );
}
