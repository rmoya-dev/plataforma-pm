import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { correoPermitido, pareceCorreoDeEstudiante, periodosCompletos, type PeriodoCompleto } from '../datos.ts';
import {
  asignarCargo,
  cerrarAcceso,
  fechaDeDia,
  fechaDeInstante,
  hoyEnLima,
  NOMBRE_CARGO,
  quitarAdministrador,
  quitarResponsable,
  seguimientoDocentes,
  textoPeriodoDeCargo,
  textoUltimoUso,
  type CargoDocente,
  type FichaDocente,
  type ResultadoCargo,
  type SeccionSeguimiento,
} from '../docentes.ts';
import { DOMINIOS_PERMITIDOS } from '../supabase.ts';

const mensajeDe = (e: unknown, porDefecto: string) => (e instanceof Error ? e.message : porDefecto);
const contar = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

/** Docentes, sus cargos y su actividad. El responsable de asignatura solo agrega docentes y mira. */
export function Docentes({ sb, esAdmin }: { sb: SupabaseClient; esAdmin: boolean }) {
  const [docentes, setDocentes] = useState<FichaDocente[] | null>(null);
  const [periodos, setPeriodos] = useState<PeriodoCompleto[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);
  const [correo, setCorreo] = useState('');
  const formulario = useRef<HTMLElement>(null);
  const recargar = () => setVersion((v) => v + 1);

  useEffect(() => {
    let vivo = true;
    Promise.all([seguimientoDocentes(sb), periodosCompletos(sb)]).then(
      ([d, p]) => {
        if (!vivo) return;
        setDocentes(d);
        setPeriodos(p.filter((x) => x.fin >= hoyEnLima()));
        setError(null);
      },
      (e: unknown) => {
        if (vivo) setError(mensajeDe(e, 'No se pudo cargar la lista de docentes.'));
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, version]);

  async function hacer(pregunta: string, accion: () => Promise<unknown>) {
    if (!window.confirm(pregunta)) return;
    try {
      await accion();
      recargar();
    } catch (e) {
      setError(mensajeDe(e, 'No se pudo guardar el cambio.'));
    }
  }

  function cambiarRol(d: FichaDocente) {
    setCorreo(d.correo);
    formulario.current?.scrollIntoView({ block: 'start' });
    formulario.current?.querySelector('select')?.focus();
  }

  const quien = (d: FichaDocente) => d.nombre || d.correo;
  const actuales = docentes?.filter((d) => d.estado !== 'cerrado') ?? [];
  const cerrados = docentes?.filter((d) => d.estado === 'cerrado') ?? [];

  return (
    <>
      <section className="tarjeta" aria-labelledby="titulo-docentes">
        <h2 id="titulo-docentes">Docentes</h2>
        <p className="nota">
          {esAdmin
            ? 'Quién enseña, desde cuándo y cómo va cada sección. Del uso se guarda solo el último día.'
            : 'Docentes del curso y totales de sus secciones en tu periodo. No incluye notas ni nombres de estudiantes.'}
        </p>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        {docentes === null ? (
          !error && <p>Cargando…</p>
        ) : actuales.length === 0 ? (
          <p>Todavía no hay docentes.</p>
        ) : (
          <ul className="lista" aria-label="Docentes">
            {actuales.map((d) => (
              <li key={d.correo} className="lista-item">
                <Datos d={d} />
                {esAdmin && !d.soy_yo && (
                  <div className="acciones">
                    {d.rol === 'administrador' ? (
                      <button
                        type="button"
                        className="boton boton-suave"
                        onClick={() =>
                          void hacer(`¿Quitar el rol de administrador a ${quien(d)}? Seguirá como docente.`, () =>
                            quitarAdministrador(sb, d.correo),
                          )
                        }
                      >
                        Quitar administración
                      </button>
                    ) : (
                      <>
                        <button type="button" className="boton" onClick={() => cambiarRol(d)}>
                          Cambiar rol
                        </button>
                        {d.responsable_de.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            className="boton boton-suave"
                            onClick={() =>
                              void hacer(
                                `¿${quien(d)} deja de ser responsable de ${p.nombre}? Seguirá como docente.`,
                                () => quitarResponsable(sb, p.id),
                              )
                            }
                          >
                            {d.responsable_de.length > 1 ? `Quitar encargo de ${p.nombre}` : 'Quitar encargo'}
                          </button>
                        ))}
                        <button
                          type="button"
                          className="boton boton-suave"
                          onClick={() =>
                            void hacer(
                              d.estado === 'pendiente'
                                ? `¿Anular la invitación de ${d.correo}?`
                                : `¿Cerrar el acceso de docente a ${quien(d)}? Sus secciones y su historial se conservan.`,
                              () => cerrarAcceso(sb, d.correo),
                            )
                          }
                        >
                          {d.estado === 'pendiente' ? 'Anular invitación' : 'Cerrar acceso'}
                        </button>
                      </>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
        {cerrados.length > 0 && (
          <details className="plegable">
            <summary>
              <h3>Accesos cerrados ({cerrados.length})</h3>
            </summary>
            <ul className="lista" aria-label="Accesos cerrados">
              {cerrados.map((d) => (
                <li key={d.correo} className="lista-item">
                  <Datos d={d} />
                  <div className="acciones">
                    <button
                      type="button"
                      className="boton"
                      onClick={() =>
                        void hacer(`¿Reabrir el acceso de docente a ${quien(d)}?`, () =>
                          asignarCargo(sb, d.correo, 'docente', ''),
                        )
                      }
                    >
                      Reabrir acceso
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>
      <section className="tarjeta" aria-labelledby="titulo-autorizar" ref={formulario}>
        <h3 id="titulo-autorizar">{esAdmin ? 'Agregar o cambiar rol' : 'Agregar docente'}</h3>
        <FormularioCargo
          sb={sb}
          esAdmin={esAdmin}
          periodos={periodos}
          docentes={docentes ?? []}
          correo={correo}
          onCorreo={setCorreo}
          onAsignado={recargar}
        />
      </section>
    </>
  );
}

function Datos({ d }: { d: FichaDocente }) {
  const vigentes = d.secciones.filter((s) => s.vigente);
  const pasadas = d.secciones.length - vigentes.length;
  return (
    <>
      <span className="lista-titulo">
        {d.nombre || d.correo}
        {d.soy_yo && ' (tú)'}
      </span>
      {d.nombre && <span className="nota correo">{d.correo}</span>}
      <span className="fichas">
        {d.estado !== 'cerrado' && d.rol !== 'estudiante' && (
          <span className="dato dato-cargo">{NOMBRE_CARGO[d.rol]}</span>
        )}
        {d.responsable_de.map((p) => (
          <span key={p.id} className="dato dato-cargo">
            Responsable de {p.nombre}, hasta {fechaDeDia(p.fin)}
          </span>
        ))}
        {d.estado === 'pendiente' && <span className="dato dato-pendiente">Pendiente: aún no ingresa</span>}
      </span>
      {d.estado !== 'pendiente' && (
        <span className="nota">
          {d.desde && `Desde ${fechaDeInstante(d.desde)} · `}
          {textoUltimoUso(d.ultimo_dia, hoyEnLima())}
        </span>
      )}
      {vigentes.length > 0 && (
        <ul className="filas filas-juntas" aria-label={`Secciones de ${d.nombre || d.correo}`}>
          {vigentes.map((s) => (
            <Seccion key={s.id} s={s} />
          ))}
        </ul>
      )}
      {d.estado === 'activo' && vigentes.length === 0 && <span className="nota">Sin secciones en curso</span>}
      {pasadas > 0 && (
        <span className="nota">
          {contar(pasadas, 'sección de un periodo terminado', 'secciones de periodos terminados')}
        </span>
      )}
      {d.historial.length > 0 && (
        <details className="plegable">
          <summary className="nota">Historial de cargos</summary>
          <ul className="filas filas-juntas">
            {d.historial.map((c, i) => (
              <li key={i} className="nota">
                <strong>
                  {NOMBRE_CARGO[c.cargo]}
                  {c.periodo && ` (${c.periodo})`}
                </strong>
                : {textoPeriodoDeCargo(c)}
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  );
}

function Seccion({ s }: { s: SeccionSeguimiento }) {
  return (
    <li className="fila-seguimiento">
      <span>
        {s.nombre} <span className="nota">· {s.periodo}</span>
      </span>
      <span className="fichas">
        <span className="dato">
          {s.estudiantes === 0
            ? 'Sin estudiantes'
            : `${s.ingresaron} de ${contar(s.estudiantes, 'estudiante ingresó', 'estudiantes ingresaron')}`}
        </span>
        <span className="dato">{contar(s.temas_abiertos, 'tema abierto', 'temas abiertos')}</span>
        <span className="dato">{contar(s.retos_en_vivo, 'reto en vivo', 'retos en vivo')}</span>
        {s.por_calificar > 0 && <span className="dato dato-pendiente">{s.por_calificar} por calificar</span>}
      </span>
    </li>
  );
}

const BOTON: Record<CargoDocente, string> = {
  docente: 'Agregar docente',
  responsable: 'Nombrar responsable',
  administrador: 'Nombrar administrador',
};

const PERMISOS: Record<CargoDocente, string> = {
  docente: 'Trabaja solo con sus propias secciones y estudiantes.',
  responsable:
    'Además de enseñar, agrega docentes, edita el banco base y ve los totales de las secciones. El encargo termina con el periodo.',
  administrador: 'Ve y cambia todo, incluidas las notas de todos los estudiantes, y nombra a otros administradores.',
};

function textoResultado(cargo: CargoDocente, r: ResultadoCargo): string {
  if (r === 'ya_era_docente') return 'ya tenía acceso de docente.';
  if (r === 'ya_era_responsable') return 'ya era responsable de ese periodo.';
  const rol = cargo === 'responsable' ? 'responsable de asignatura' : cargo;
  return r === 'invitado' ? `será ${rol} cuando ingrese por primera vez.` : `desde ahora es ${rol}.`;
}

function FormularioCargo({
  sb,
  esAdmin,
  periodos,
  docentes,
  correo,
  onCorreo,
  onAsignado,
}: {
  sb: SupabaseClient;
  esAdmin: boolean;
  periodos: PeriodoCompleto[];
  docentes: FichaDocente[];
  correo: string;
  onCorreo: (correo: string) => void;
  onAsignado: () => void;
}) {
  const [cargo, setCargo] = useState<CargoDocente>('docente');
  const [periodoId, setPeriodoId] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState<{ ok: boolean; texto: string } | null>(null);
  const dominio = DOMINIOS_PERMITIDOS[0] ?? 'continental.edu.pe';
  const periodo = periodos.find((p) => p.id === periodoId) ?? periodos.find((p) => p.activo) ?? periodos[0];
  const sinPeriodo = cargo === 'responsable' && !periodo;

  async function asignar(e: FormEvent) {
    e.preventDefault();
    const limpio = correo.trim().toLowerCase();
    if (!correoPermitido(limpio, DOMINIOS_PERMITIDOS)) {
      setMensaje({ ok: false, texto: `Usa un correo institucional (@${dominio}).` });
      return;
    }
    const avisos: string[] = [];
    if (pareceCorreoDeEstudiante(limpio)) avisos.push('Ese correo tiene forma de correo de estudiante (DNI).');
    if (cargo === 'administrador') avisos.push(`${limpio} podrá ver y cambiar todo, incluidas las notas.`);
    const anterior = docentes.find((d) => d.responsable_de.some((p) => p.id === periodo?.id));
    if (cargo === 'responsable' && anterior && anterior.correo !== limpio)
      avisos.push(`Reemplazará a ${anterior.nombre || anterior.correo} como responsable de ${periodo?.nombre}.`);
    if (avisos.length > 0 && !window.confirm(`${avisos.join(' ')} ¿Continuar?`)) return;

    setGuardando(true);
    setMensaje(null);
    try {
      const r = await asignarCargo(sb, limpio, cargo, periodo?.id ?? '');
      setMensaje({ ok: true, texto: `${limpio} ${textoResultado(cargo, r)}` });
      onCorreo('');
      setCargo('docente');
      onAsignado();
    } catch (err) {
      setMensaje({ ok: false, texto: mensajeDe(err, 'No se pudo guardar.') });
    } finally {
      setGuardando(false);
    }
  }

  return (
    <form onSubmit={(e) => void asignar(e)}>
      <label htmlFor="docente-correo" className="etiqueta">
        Correo del docente
      </label>
      <input
        id="docente-correo"
        className="campo"
        type="email"
        inputMode="email"
        autoComplete="off"
        placeholder={`nombre@${dominio}`}
        value={correo}
        onChange={(e) => onCorreo(e.target.value)}
        required
      />
      {esAdmin && (
        <div className="fila-campos fila-campos-ancha">
          <div>
            <label htmlFor="docente-rol" className="etiqueta">
              Rol
            </label>
            <select
              id="docente-rol"
              className="campo"
              aria-describedby="docente-permisos"
              value={cargo}
              onChange={(e) => setCargo(e.target.value as CargoDocente)}
            >
              {(['docente', 'responsable', 'administrador'] as const).map((c) => (
                <option key={c} value={c}>
                  {NOMBRE_CARGO[c]}
                </option>
              ))}
            </select>
          </div>
          {cargo === 'responsable' && periodo && (
            <div>
              <label htmlFor="docente-periodo" className="etiqueta">
                Periodo a cargo
              </label>
              <select
                id="docente-periodo"
                className="campo"
                value={periodo.id}
                onChange={(e) => setPeriodoId(e.target.value)}
              >
                {periodos.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nombre} (hasta {fechaDeDia(p.fin)})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}
      <p className="nota" id="docente-permisos">
        {PERMISOS[cargo]}
      </p>
      {sinPeriodo && <p className="error">No hay un periodo en curso o futuro. Créalo primero en «Periodos».</p>}
      {mensaje && (
        <p className={mensaje.ok ? 'exito' : 'error'} role={mensaje.ok ? 'status' : 'alert'}>
          {mensaje.texto}
        </p>
      )}
      <button
        type="submit"
        className="boton boton-principal boton-ancho"
        disabled={guardando || !correo.trim() || sinPeriodo}
      >
        {guardando ? 'Guardando…' : BOTON[cargo]}
      </button>
    </form>
  );
}
