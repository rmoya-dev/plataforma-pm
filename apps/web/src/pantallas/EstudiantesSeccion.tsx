import type { SupabaseClient } from '@supabase/supabase-js';
import { FileUp, UserPlus } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  agregarEstudiante,
  correoPermitido,
  elegirCarrera,
  NOMBRE_CARRERA,
  quitarMatricula,
  type Carrera,
  type EstudianteSeccion,
} from '../datos.ts';
import { DOMINIOS_PERMITIDOS } from '../supabase.ts';
import { ImportarMoodle } from './ImportarMoodle.tsx';

type Panel = 'agregar' | 'importar';

/** Con pocos estudiantes, buscar estorba más de lo que ayuda. */
const MINIMO_PARA_BUSCAR = 8;

const sinTildes = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function EstudiantesSeccion({
  sb,
  seccionId,
  estudiantes,
  error,
  onError,
  onCambio,
}: {
  sb: SupabaseClient;
  seccionId: string;
  estudiantes: EstudianteSeccion[] | null;
  error: string | null;
  onError: (mensaje: string | null) => void;
  onCambio: () => void;
}) {
  const [elegido, setElegido] = useState<Panel | null>(null);
  const [busqueda, setBusqueda] = useState('');
  const panel = elegido ?? (estudiantes?.length === 0 ? 'importar' : null);
  const ingresaron = estudiantes?.filter((e) => e.estudianteId).length ?? 0;
  const visibles = estudiantes?.filter((e) =>
    sinTildes(`${e.nombre} ${e.correo}`).includes(sinTildes(busqueda.trim())),
  );

  async function hacer(accion: () => Promise<void>, siFalla: string) {
    onError(null);
    try {
      await accion();
      onCambio();
    } catch (e) {
      onError(e instanceof Error ? e.message : siFalla);
    }
  }

  function quitar(est: EstudianteSeccion) {
    if (window.confirm(`¿Quitar a ${est.nombre} de la sección?`))
      void hacer(() => quitarMatricula(sb, est.matriculaId), 'No se pudo quitar al estudiante.');
  }

  const alternar = (p: Panel) => setElegido(panel === p ? null : p);

  return (
    <section className="tarjeta" aria-labelledby="titulo-estudiantes">
      <div className="encabezado">
        <div>
          <h3 id="titulo-estudiantes">Estudiantes {estudiantes && `(${estudiantes.length})`}</h3>
          {!!estudiantes?.length && (
            <p className="nota nota-junta">
              {ingresaron} de {estudiantes.length} ya ingresaron a la plataforma.
            </p>
          )}
        </div>
        <div className="acciones">
          <button
            type="button"
            className="boton"
            aria-expanded={panel === 'agregar'}
            onClick={() => alternar('agregar')}
          >
            <UserPlus /> Agregar estudiante
          </button>
          <button
            type="button"
            className="boton"
            aria-expanded={panel === 'importar'}
            onClick={() => alternar('importar')}
          >
            <FileUp /> Importar de Moodle
          </button>
        </div>
      </div>

      {panel === 'agregar' && <Agregar sb={sb} seccionId={seccionId} onAgregado={onCambio} />}
      {panel === 'importar' && (
        <ImportarMoodle
          sb={sb}
          seccionId={seccionId}
          onImportado={() => {
            // Con la lista ya cargada, el panel sigue abierto para leer el resumen.
            setElegido('importar');
            onCambio();
          }}
        />
      )}

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {!estudiantes || !visibles ? (
        !error && <p>Cargando…</p>
      ) : estudiantes.length === 0 ? (
        <p>Todavía no hay estudiantes. Importa la lista de Moodle o agrégalos uno por uno.</p>
      ) : (
        <>
          {estudiantes.length >= MINIMO_PARA_BUSCAR && (
            <>
              <label htmlFor="buscar-estudiante" className="etiqueta">
                Buscar por nombre o correo
              </label>
              <input
                id="buscar-estudiante"
                type="search"
                className="campo"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
              {visibles.length === 0 && <p role="status">Nadie coincide con esa búsqueda.</p>}
            </>
          )}
          <ul className="filas" aria-label="Estudiantes de la sección">
            {visibles.map((est) => (
              <li key={est.matriculaId} className="fila-estudiante">
                <span className="fila-persona">
                  <span className="lista-titulo">{est.nombre}</span>
                  <span className="nota correo">{est.correo}</span>
                </span>
                <span className={`nota ${est.estudianteId ? 'estado-ok' : ''}`}>
                  {est.estudianteId ? 'Ya ingresó' : 'Aún no ingresa'}
                  {est.grupo && ` · ${est.grupo}`}
                </span>
                {est.estudianteId ? (
                  <select
                    className="campo campo-corto"
                    value={est.carrera ?? ''}
                    onChange={(e) => {
                      const { estudianteId } = est;
                      const carrera = e.target.value as Carrera;
                      if (estudianteId)
                        void hacer(() => elegirCarrera(sb, estudianteId, carrera), 'No se pudo cambiar la carrera.');
                    }}
                    aria-label={`Carrera de ${est.nombre}`}
                  >
                    {!est.carrera && (
                      <option value="" disabled>
                        Carrera sin elegir
                      </option>
                    )}
                    {(Object.keys(NOMBRE_CARRERA) as Carrera[]).map((c) => (
                      <option key={c} value={c}>
                        {NOMBRE_CARRERA[c]}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span />
                )}
                <button type="button" className="boton boton-suave" onClick={() => quitar(est)}>
                  Quitar<span className="solo-lector"> a {est.nombre}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

function Agregar({ sb, seccionId, onAgregado }: { sb: SupabaseClient; seccionId: string; onAgregado: () => void }) {
  const [correo, setCorreo] = useState('');
  const [nombres, setNombres] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState<{ ok: boolean; texto: string } | null>(null);

  async function agregar(e: FormEvent) {
    e.preventDefault();
    if (!correoPermitido(correo, DOMINIOS_PERMITIDOS)) {
      setMensaje({ ok: false, texto: `Escribe un correo institucional (@${DOMINIOS_PERMITIDOS.join(', @')}).` });
      return;
    }
    setGuardando(true);
    setMensaje(null);
    try {
      const resultado = await agregarEstudiante(sb, seccionId, { correo, nombres });
      setMensaje(resultado);
      if (resultado.ok) {
        setCorreo('');
        setNombres('');
        onAgregado();
      }
    } catch (err) {
      setMensaje({ ok: false, texto: err instanceof Error ? err.message : 'No se pudo agregar al estudiante.' });
    } finally {
      setGuardando(false);
    }
  }

  return (
    <form className="panel" aria-label="Agregar estudiante" onSubmit={(e) => void agregar(e)} noValidate>
      <div className="fila-campos fila-campos-ancha">
        <div>
          <label htmlFor="correo-estudiante" className="etiqueta">
            Correo institucional
          </label>
          <input
            id="correo-estudiante"
            type="email"
            className="campo"
            autoComplete="off"
            value={correo}
            onChange={(e) => {
              setCorreo(e.target.value);
              setMensaje(null);
            }}
          />
        </div>
        <div>
          <label htmlFor="nombre-estudiante" className="etiqueta">
            Nombres y apellidos (opcional)
          </label>
          <input
            id="nombre-estudiante"
            className="campo"
            autoComplete="off"
            maxLength={160}
            value={nombres}
            onChange={(e) => setNombres(e.target.value)}
          />
        </div>
      </div>
      {mensaje && (
        <p className={mensaje.ok ? 'exito' : 'error'} role={mensaje.ok ? 'status' : 'alert'}>
          {mensaje.texto}
        </p>
      )}
      <button type="submit" className="boton boton-principal" disabled={guardando || !correo.trim()}>
        {guardando ? 'Agregando…' : 'Agregar a la sección'}
      </button>
    </form>
  );
}
