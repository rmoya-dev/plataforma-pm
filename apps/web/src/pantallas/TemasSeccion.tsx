import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState, type FormEvent } from 'react';
import {
  abrirTemas,
  cambiarModalidad,
  cargarAperturas,
  cargarTemas,
  cerrarTemas,
  diaPeru,
  estadoApertura,
  fechaCorta,
  NOMBRE_MODALIDAD,
  NOMBRE_UNIDAD,
  porUnidad,
  rangoDeDias,
  type Actividad,
  type Apertura,
  type Modalidad,
  type Tema,
} from '../temas.ts';
import { Selector } from './Selector.tsx';

const ACTIVIDADES: readonly Actividad[] = ['tutor', 'certificacion'];
const NOMBRE_BREVE: Record<Actividad, string> = { tutor: 'Tareas', certificacion: 'Certificación' };

function textoEstado(a: Apertura | undefined, ahora: Date): string {
  switch (estadoApertura(a, ahora)) {
    case 'cerrada':
      return 'Cerrado';
    case 'programada':
      return `Se abre el ${fechaCorta(a?.abre_en ?? '')}`;
    case 'terminada':
      return `Cerró el ${fechaCorta(a?.cierra_en ?? '')}`;
    case 'abierta':
      return a?.cierra_en ? `Abierto hasta el ${fechaCorta(a.cierra_en)}` : 'Abierto sin fecha de cierre';
  }
}

/** El docente elige qué temas ve su sección y durante cuánto tiempo. */
export function TemasSeccion({
  sb,
  seccionId,
  modalidad,
  onModalidad,
}: {
  sb: SupabaseClient;
  seccionId: string;
  modalidad: Modalidad;
  onModalidad: (m: Modalidad) => void;
}) {
  const [temas, setTemas] = useState<Tema[] | null>(null);
  const [aperturas, setAperturas] = useState<Apertura[]>([]);
  const [que, setQue] = useState<Actividad | 'ambas'>('tutor');
  const [elegidos, setElegidos] = useState<ReadonlySet<number>>(new Set());
  const [abre, setAbre] = useState(() => diaPeru(new Date()));
  const [cierra, setCierra] = useState(() => diaPeru(new Date(), 14));
  const [ahora, setAhora] = useState(() => new Date());
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState<{ ok: boolean; texto: string } | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let vivo = true;
    Promise.all([cargarTemas(sb), cargarAperturas(sb, seccionId)]).then(
      ([t, a]) => {
        if (!vivo) return;
        setTemas(t);
        setAperturas(a);
        setAhora(new Date());
      },
      (e: unknown) => {
        if (vivo) setMensaje({ ok: false, texto: e instanceof Error ? e.message : 'No se pudieron cargar los temas.' });
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, seccionId, version]);

  function alternar(numeros: number[], marcar: boolean) {
    setMensaje(null);
    setElegidos((previos) => {
      const n = new Set(previos);
      for (const x of numeros) {
        if (marcar) n.add(x);
        else n.delete(x);
      }
      return n;
    });
  }

  const actividades = que === 'ambas' ? ACTIVIDADES : [que];

  async function guardar(accion: () => Promise<void>, exito: string) {
    setGuardando(true);
    setMensaje(null);
    try {
      await accion();
      setMensaje({ ok: true, texto: exito });
      setElegidos(new Set());
      setVersion((v) => v + 1);
    } catch (e) {
      setMensaje({ ok: false, texto: e instanceof Error ? e.message : 'No se pudo guardar.' });
    } finally {
      setGuardando(false);
    }
  }

  function abrir(e: FormEvent) {
    e.preventDefault();
    if (cierra && cierra < abre) {
      setMensaje({ ok: false, texto: 'La fecha de cierre debe ser posterior a la de apertura.' });
      return;
    }
    void guardar(async () => {
      for (const a of actividades) await abrirTemas(sb, seccionId, [...elegidos], a, rangoDeDias(abre, cierra));
    }, 'Fechas guardadas.');
  }

  function cerrar() {
    const marcadas = aperturas.filter((a) => actividades.includes(a.actividad) && elegidos.has(a.tema));
    void guardar(() => cerrarTemas(sb, seccionId, marcadas, new Date()), 'Temas cerrados.');
  }

  async function elegirModalidad(nueva: Modalidad) {
    const anterior = modalidad;
    onModalidad(nueva);
    try {
      await cambiarModalidad(sb, seccionId, nueva);
    } catch (e) {
      onModalidad(anterior);
      setMensaje({ ok: false, texto: e instanceof Error ? e.message : 'No se pudo cambiar la modalidad.' });
    }
  }

  const vacia = elegidos.size === 0;

  return (
    <section className="tarjeta" aria-labelledby="titulo-temas">
      <div className="encabezado">
        <div>
          <h3 id="titulo-temas">Temas y fechas</h3>
          <p className="nota nota-junta">Marca uno o más temas y ponles fecha. Tus estudiantes ven solo lo abierto.</p>
        </div>
        <label className="nota">
          Modalidad
          <select
            className="campo"
            value={modalidad}
            onChange={(e) => void elegirModalidad(e.target.value as Modalidad)}
          >
            {(Object.keys(NOMBRE_MODALIDAD) as Modalidad[]).map((m) => (
              <option key={m} value={m}>
                {NOMBRE_MODALIDAD[m]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {temas === null ? (
        !mensaje && <p>Cargando…</p>
      ) : (
        <form className="temas-docente" onSubmit={abrir}>
          <div className="unidades">
            {porUnidad(temas).map(([unidad, lista]) => {
              const numeros = lista.map((t) => t.numero);
              const todos = numeros.every((n) => elegidos.has(n));
              return (
                <fieldset key={unidad} className="unidad">
                  <legend className="solo-lector">Unidad {unidad}</legend>
                  <label className="unidad-titulo">
                    <input
                      type="checkbox"
                      checked={todos}
                      aria-label={`Toda la unidad ${unidad}`}
                      onChange={(e) => alternar(numeros, e.target.checked)}
                    />
                    <span>
                      <span className="nota bloque">Unidad {unidad}</span>
                      {NOMBRE_UNIDAD[unidad]}
                    </span>
                  </label>
                  {lista.map((t) => (
                    <label key={t.numero} className={`opcion ${elegidos.has(t.numero) ? 'opcion-elegida' : ''}`}>
                      <input
                        type="checkbox"
                        checked={elegidos.has(t.numero)}
                        onChange={(e) => alternar([t.numero], e.target.checked)}
                      />
                      <span className="opcion-texto">
                        <span className="lista-titulo">{t.titulo}</span>
                        <span className="nota">
                          Semana {modalidad === 'presencial' ? t.semana_presencial : t.semana_semipresencial}
                        </span>
                        {ACTIVIDADES.map((act) => {
                          const a = aperturas.find((x) => x.tema === t.numero && x.actividad === act);
                          return (
                            <span key={act} className={`nota situacion situacion-${estadoApertura(a, ahora)}`}>
                              {NOMBRE_BREVE[act]}: <span>{textoEstado(a, ahora)}</span>
                            </span>
                          );
                        })}
                      </span>
                    </label>
                  ))}
                </fieldset>
              );
            })}
          </div>

          <div className={`barra-fechas ${vacia ? 'barra-vacia' : ''} ${vacia && !mensaje ? 'barra-oculta' : ''}`}>
            <p className="barra-cuenta" aria-live="polite">
              {vacia
                ? 'Marca los temas que quieres abrir o cerrar.'
                : elegidos.size === 1
                  ? '1 tema marcado'
                  : `${elegidos.size} temas marcados`}
            </p>
            <Selector
              etiqueta="Actividad"
              valor={que}
              onElegir={setQue}
              opciones={[
                { valor: 'tutor', texto: 'Tareas' },
                { valor: 'certificacion', texto: 'Certificación' },
                { valor: 'ambas', texto: 'Ambas' },
              ]}
            />
            <div className="barra-dias">
              <label className="nota">
                Se abre el
                <input type="date" className="campo" value={abre} onChange={(e) => setAbre(e.target.value)} required />
              </label>
              <label className="nota">
                Se cierra el (opcional)
                <input
                  type="date"
                  className="campo"
                  value={cierra}
                  min={abre}
                  onChange={(e) => setCierra(e.target.value)}
                />
              </label>
            </div>
            <div className="barra-botones">
              <button type="submit" className="boton boton-principal" disabled={guardando || vacia}>
                Abrir seleccionados ({elegidos.size})
              </button>
              <button type="button" className="boton" disabled={guardando || vacia} onClick={cerrar}>
                Cerrar ahora
              </button>
            </div>
            {mensaje && (
              <p className={mensaje.ok ? 'exito' : 'error'} role={mensaje.ok ? 'status' : 'alert'}>
                {mensaje.texto}
              </p>
            )}
          </div>
        </form>
      )}
      {temas === null && mensaje && (
        <p className="error" role="alert">
          {mensaje.texto}
        </p>
      )}
    </section>
  );
}
