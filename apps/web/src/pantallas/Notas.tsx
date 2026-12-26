import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState, type FormEvent } from 'react';
import { NOMBRE_CARRERA, nombrePropio, seccionesDocente, type Perfil, type SeccionConConteo } from '../datos.ts';
import {
  cargarRegistro,
  conUnDecimal,
  csvDeRegistro,
  guardarMeta,
  leerMeta,
  nombreDeArchivo,
  unidadActual,
  type FilaRegistro,
  type Metas,
} from '../notas.ts';
import { diaPeru, NOMBRE_UNIDAD } from '../temas.ts';

const UNIDADES = [1, 2, 3, 4] as const;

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
  const [version, setVersion] = useState(0);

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

  const unidad = elegida ?? unidadActual(filas);
  const pendientes = filas.reduce((n, f) => {
    const u = f.unidades.find((x) => x.unidad === unidad);
    return n + (u ? u.entregados - u.calificados : 0);
  }, 0);

  function descargar() {
    const enlace = document.createElement('a');
    const url = URL.createObjectURL(new Blob([csvDeRegistro(filas)], { type: 'text/csv;charset=utf-8' }));
    enlace.href = url;
    enlace.download = nombreDeArchivo(seccion.nombre, diaPeru(new Date()));
    enlace.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }

  return (
    <>
      <div className="notas-campo">
        <label htmlFor="unidad-notas" className="etiqueta">
          Unidad
        </label>
        <select id="unidad-notas" className="campo" value={unidad} onChange={(e) => setElegida(Number(e.target.value))}>
          {UNIDADES.map((u) => (
            <option key={u} value={u}>
              {u}. {NOMBRE_UNIDAD[u]}
            </option>
          ))}
        </select>
      </div>

      <Meta
        key={`${unidad}-${metas[unidad] ?? ''}`}
        sb={sb}
        seccionId={seccion.id}
        unidad={unidad}
        meta={metas[unidad] ?? null}
        onGuardada={() => setVersion((v) => v + 1)}
      />

      <details>
        <summary>Cómo se calcula la nota ajustada</summary>
        <p>
          Es el promedio de lo calificado multiplicado por el avance de la unidad. Por ejemplo, con promedio 16 y la
          mitad de los ejercicios, la nota ajustada es 8.
        </p>
        <p>
          Solo cuentan los ejercicios que ya calificaste. Las certificaciones se muestran como avance y no cambian la
          nota.
        </p>
      </details>

      {pendientes > 0 && (
        <p className="aviso aviso-pendiente">
          {pendientes === 1 ? 'Falta calificar 1 entrega' : `Faltan calificar ${pendientes} entregas`} de esta unidad.
          Las notas cambiarán al calificarlas.
        </p>
      )}

      <h3>Estudiantes ({filas.length})</h3>
      <ul className="lista rejilla rejilla-ancha" aria-label={`Notas de la unidad ${unidad}`}>
        {filas.map((f) => (
          <Estudiante key={f.matricula_id} fila={f} unidad={unidad} />
        ))}
      </ul>

      <h3>Descargar el registro</h3>
      <p className="nota">
        Incluye las cuatro unidades y se abre en Excel o Google Sheets. Contiene nombres, correos y notas: guárdalo en
        un lugar seguro y no lo compartas con estudiantes.
      </p>
      <button type="button" className="boton boton-principal" onClick={descargar}>
        Descargar notas (CSV)
      </button>
    </>
  );
}

function Estudiante({ fila, unidad }: { fila: FilaRegistro; unidad: number }) {
  const u = fila.unidades.find((x) => x.unidad === unidad);
  const porCalificar = u ? u.entregados - u.calificados : 0;
  return (
    <li className="lista-item fila-nota">
      <div>
        <span className="lista-titulo">{nombrePropio(fila.nombre)}</span>
        <span className="nota bloque">
          {fila.estudiante_id ? (fila.carrera ? NOMBRE_CARRERA[fila.carrera] : 'Sin elegir carrera') : 'Aún no ingresa'}
        </span>
        {fila.estudiante_id && u && (
          <>
            {u.avance === null ? (
              <span className="nota bloque">Sin ejercicios abiertos</span>
            ) : (
              <>
                <progress max={100} value={u.avance} aria-label={`Avance de ${fila.nombre}`} />
                <span className="bloque">
                  Avance {u.avance} % ({u.calificados} de {u.exigidos}) · Promedio {conUnDecimal(u.promedio)}
                </span>
              </>
            )}
            {porCalificar > 0 && <span className="nota bloque">{porCalificar} por calificar</span>}
            {u.certificaciones > 0 && (
              <span className="nota bloque">
                Certificaciones completas: {u.certificaciones_completas} de {u.certificaciones}
              </span>
            )}
          </>
        )}
      </div>
      {fila.estudiante_id && (
        <p className="nota-ajustada">
          <strong>{conUnDecimal(u?.nota_ajustada ?? null)}</strong>
          <span className="nota">Nota ajustada</span>
        </p>
      )}
    </li>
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
