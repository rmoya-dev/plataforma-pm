import type { SupabaseClient } from '@supabase/supabase-js';
import { Download } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { NOMBRE_CARRERA, nombrePropio, seccionesDocente, type Perfil, type SeccionConConteo } from '../datos.ts';
import {
  cargarRegistro,
  conUnDecimal,
  excelDeRegistro,
  guardarMeta,
  leerMeta,
  nombreDeArchivo,
  cumpleFiltro,
  empezada,
  FILTROS,
  POCO_AVANCE,
  ultimaEmpezada,
  type FilaRegistro,
  type Filtro,
  type Metas,
} from '../notas.ts';
import { diaPeru, NOMBRE_UNIDAD } from '../temas.ts';
import { BotonesUnidad } from './BotonesUnidad.tsx';

const TEXTO_FILTRO: Record<Filtro, string> = {
  todos: 'Todos',
  'por-calificar': 'Por calificar',
  'poco-avance': 'Con poco avance',
  'sin-ingresar': 'Aún no ingresa',
};

/** Avance y nota ajustada por unidad de cada sección, con descarga del registro. */
export function Notas({ sb, perfil }: { sb: SupabaseClient; perfil: Perfil }) {
  const [secciones, setSecciones] = useState<SeccionConConteo[] | null>(null);
  const [elegida, setElegida] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let vivo = true;
    seccionesDocente(sb, perfil.id).then(
      (s) => {
        if (vivo) setSecciones(s);
      },
      (e: unknown) => {
        if (vivo) setError(e instanceof Error ? e.message : 'No se pudieron cargar tus secciones.');
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, perfil.id]);

  const seccion = secciones?.find((s) => s.id === elegida) ?? secciones?.[0];

  return (
    <section className="tarjeta notas" aria-labelledby="titulo-notas">
      <h2 id="titulo-notas">Avance y notas</h2>
      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : !secciones ? (
        <p>Cargando…</p>
      ) : !seccion ? (
        <p>Todavía no tienes secciones. Crea la primera en «Mis secciones».</p>
      ) : (
        <>
          <div className="notas-campo">
            <label htmlFor="seccion-notas" className="etiqueta">
              Sección
            </label>
            <select
              id="seccion-notas"
              className="campo"
              value={seccion.id}
              onChange={(e) => setElegida(e.target.value)}
            >
              {secciones.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nombre}
                </option>
              ))}
            </select>
          </div>
          <Registro key={seccion.id} sb={sb} seccion={seccion} />
        </>
      )}
    </section>
  );
}

function Registro({ sb, seccion }: { sb: SupabaseClient; seccion: SeccionConConteo }) {
  const [registro, setRegistro] = useState<{ filas: FilaRegistro[]; metas: Metas } | null>(null);
  const [elegida, setElegida] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filtro, setFiltro] = useState<Filtro>('todos');
  const [version, setVersion] = useState(0);
  const [descarga, setDescarga] = useState<'lista' | 'preparando' | 'error'>('lista');

  useEffect(() => {
    let vivo = true;
    cargarRegistro(sb, seccion.id).then(
      (r) => {
        if (!vivo) return;
        setRegistro(r);
        setError(null);
      },
      (e: unknown) => {
        if (vivo) setError(e instanceof Error ? e.message : 'No se pudieron cargar las notas.');
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, seccion.id, version]);

  if (error)
    return (
      <p className="error" role="alert">
        {error}
      </p>
    );
  if (!registro) return <p>Cargando…</p>;
  const { filas, metas } = registro;
  if (filas.length === 0) return <p>Esta sección no tiene estudiantes. Importa la lista en «Mis secciones».</p>;

  const unidad = elegida ?? ultimaEmpezada(filas.flatMap((f) => f.unidades));
  const de = (f: FilaRegistro) => f.unidades.find((x) => x.unidad === unidad);
  const pendientes = filas.reduce((n, f) => n + (de(f)?.entregados ?? 0) - (de(f)?.calificados ?? 0), 0);
  const ingresaron = filas.filter((f) => f.estudiante_id).length;
  const conNota = filas.filter((f) => (de(f)?.nota_ajustada ?? null) !== null).length;
  const visibles = filas.filter((f) => cumpleFiltro(f, unidad, filtro));

  async function descargar() {
    setDescarga('preparando');
    try {
      const url = URL.createObjectURL(await excelDeRegistro(filas));
      const enlace = document.createElement('a');
      enlace.href = url;
      enlace.download = nombreDeArchivo(seccion.nombre, diaPeru(new Date()));
      enlace.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setDescarga('lista');
    } catch {
      setDescarga('error');
    }
  }

  return (
    <>
      <div className="notas-campo notas-descarga">
        <button type="button" className="boton" disabled={descarga === 'preparando'} onClick={() => void descargar()}>
          <Download /> {descarga === 'preparando' ? 'Preparando…' : 'Descargar Excel'}
        </button>
        <p className="nota nota-junta">Las cuatro unidades. Contiene datos personales: no lo compartas.</p>
      </div>
      {descarga === 'error' && (
        <p className="error" role="alert">
          No se pudo preparar el archivo. Revisa tu conexión y vuelve a intentarlo.
        </p>
      )}

      <BotonesUnidad
        valor={unidad}
        detalle={(n) => {
          const abierta = filas.some((f) => f.unidades.some((u) => u.unidad === n && empezada(u)));
          return { texto: abierta ? 'Abierta' : '—', lectura: abierta ? 'abierta' : 'sin abrir' };
        }}
        onElegir={setElegida}
      />
      <h3>
        Unidad {unidad}: {NOMBRE_UNIDAD[unidad]}
      </h3>

      <dl className="resumen-notas">
        <div>
          <dt>Ingresaron</dt>
          <dd>
            {ingresaron} de {filas.length}
          </dd>
        </div>
        <div>
          <dt>Por calificar</dt>
          <dd>{pendientes}</dd>
        </div>
        <div>
          <dt>Con nota</dt>
          <dd>
            {conNota} de {filas.length}
          </dd>
        </div>
      </dl>

      <details className="plegable">
        <summary>
          <h3>Ajustes de la unidad</h3>
        </summary>
        <Meta
          key={`${unidad}-${metas[unidad] ?? ''}`}
          sb={sb}
          seccionId={seccion.id}
          unidad={unidad}
          meta={metas[unidad] ?? null}
          onGuardada={() => setVersion((v) => v + 1)}
        />
        <p>
          <strong>Nota ajustada:</strong> es el promedio de lo calificado multiplicado por el avance de la unidad. Por
          ejemplo, con promedio 16 y la mitad de los ejercicios, la nota ajustada es 8.
        </p>
        <p>
          Solo cuentan los ejercicios que ya calificaste. Las certificaciones se muestran como avance y no cambian la
          nota.
        </p>
      </details>

      <div className="filtros-notas" role="group" aria-label="Mostrar estudiantes">
        {FILTROS.map((x) => (
          <button key={x} type="button" className="boton" aria-pressed={x === filtro} onClick={() => setFiltro(x)}>
            {TEXTO_FILTRO[x]} ({filas.filter((f) => cumpleFiltro(f, unidad, x)).length})
          </button>
        ))}
      </div>
      {filtro === 'poco-avance' && <p className="nota nota-junta">Menos de {POCO_AVANCE} % de la unidad.</p>}

      {visibles.length === 0 ? (
        <p>No hay estudiantes en este grupo.</p>
      ) : (
        // En el celular cada fila se ve como una tarjeta; los «role» conservan la tabla para el lector de pantalla.
        <table className="tabla-notas" role="table" aria-label={`Notas de la unidad ${unidad}`}>
          <thead role="rowgroup">
            <tr role="row">
              {['Estudiante', 'Avance', 'Promedio', 'Certificaciones', 'Nota ajustada'].map((t) => (
                <th key={t} role="columnheader" scope="col">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {visibles.map((f) => (
              <Estudiante key={f.matricula_id} fila={f} unidad={unidad} />
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

function Estudiante({ fila, unidad }: { fila: FilaRegistro; unidad: number }) {
  const u = fila.unidades.find((x) => x.unidad === unidad);
  const porCalificar = u ? u.entregados - u.calificados : 0;
  const quien = (
    <th role="rowheader" scope="row">
      <span className="lista-titulo">{nombrePropio(fila.nombre)}</span>
      {fila.estudiante_id && (
        <span className="nota bloque">{fila.carrera ? NOMBRE_CARRERA[fila.carrera] : 'Sin elegir carrera'}</span>
      )}
      {porCalificar > 0 && <span className="por-calificar">{porCalificar} por calificar</span>}
    </th>
  );
  if (!fila.estudiante_id || !u)
    return (
      <tr role="row">
        {quien}
        <td role="cell" colSpan={4} className="nota celda-ancha">
          Aún no ingresa
        </td>
      </tr>
    );
  return (
    <tr role="row">
      {quien}
      <td role="cell" className="celda-avance">
        {u.avance === null ? (
          <span className="nota">Sin tareas abiertas</span>
        ) : (
          <>
            <progress max={100} value={u.avance} aria-hidden="true" />
            <span className="nota">
              {u.avance} % · {u.calificados} de {u.exigidos}
            </span>
          </>
        )}
      </td>
      <td role="cell" data-titulo="Promedio">
        {conUnDecimal(u.promedio)}
      </td>
      <td role="cell" data-titulo="Certificaciones">
        {u.certificaciones > 0 ? `${u.certificaciones_completas} de ${u.certificaciones}` : '—'}
      </td>
      <td role="cell" className="celda-nota" data-titulo="Nota ajustada">
        <strong>{conUnDecimal(u.nota_ajustada)}</strong>
      </td>
    </tr>
  );
}

function Meta({
  sb,
  seccionId,
  unidad,
  meta,
  onGuardada,
}: {
  sb: SupabaseClient;
  seccionId: string;
  unidad: number;
  meta: number | null;
  onGuardada: () => void;
}) {
  const [texto, setTexto] = useState(meta === null ? '' : String(meta));
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lectura = leerMeta(texto);
  const cambio = !lectura.ok || lectura.meta !== meta;

  async function guardar(e: FormEvent) {
    e.preventDefault();
    if (!lectura.ok) {
      setError('Escribe un número entero de 1 a 100, o deja el campo vacío.');
      return;
    }
    setGuardando(true);
    setError(null);
    try {
      await guardarMeta(sb, seccionId, unidad, lectura.meta);
      onGuardada();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar.');
    } finally {
      setGuardando(false);
    }
  }

  return (
    <form onSubmit={(e) => void guardar(e)} noValidate>
      <label htmlFor="meta-unidad" className="etiqueta">
        Ejercicios para llegar al 100 %
      </label>
      <p id="ayuda-meta" className="nota nota-junta">
        {meta === null
          ? 'Ahora cuentan todos los que abriste en la unidad. Si solo pides algunos, escribe cuántos.'
          : `Pides ${meta}. Si dejas el campo vacío, contarán todos los que abriste.`}
      </p>
      <div className="acciones">
        <input
          id="meta-unidad"
          className="campo campo-numero"
          inputMode="numeric"
          placeholder="Todos"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          aria-describedby="ayuda-meta"
          aria-invalid={error !== null}
        />
        <button type="submit" className="boton" disabled={guardando || !cambio}>
          {guardando ? 'Guardando…' : 'Guardar'}
        </button>
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
