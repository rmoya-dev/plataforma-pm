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
  NOMBRE_ACTIVIDAD,
  NOMBRE_MODALIDAD,
  NOMBRE_UNIDAD,
  porUnidad,
  rangoDeDias,
  type Actividad,
  type Apertura,
  type Modalidad,
  type Tema,
} from '../temas.ts';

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
  modalidadInicial,
}: {
  sb: SupabaseClient;
  seccionId: string;
  modalidadInicial: Modalidad;
}) {
  const [temas, setTemas] = useState<Tema[] | null>(null);
  const [aperturas, setAperturas] = useState<Apertura[]>([]);
  const [modalidad, setModalidad] = useState(modalidadInicial);
  const [actividad, setActividad] = useState<Actividad>('tutor');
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
    setElegidos((previos) => {
      const n = new Set(previos);
      for (const x of numeros) {
        if (marcar) n.add(x);
        else n.delete(x);
      }
      return n;
    });
  }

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
    void guardar(
      () => abrirTemas(sb, seccionId, [...elegidos], actividad, rangoDeDias(abre, cierra)),
      'Fechas guardadas.',
    );
  }

  function cerrar() {
    const marcadas = aperturas.filter((a) => a.actividad === actividad && elegidos.has(a.tema));
    void guardar(() => cerrarTemas(sb, seccionId, marcadas, new Date()), 'Temas cerrados.');
  }

  async function elegirModalidad(nueva: Modalidad) {
    const anterior = modalidad;
    setModalidad(nueva);
    try {
      await cambiarModalidad(sb, seccionId, nueva);
    } catch (e) {
      setModalidad(anterior);
      setMensaje({ ok: false, texto: e instanceof Error ? e.message : 'No se pudo cambiar la modalidad.' });
    }
  }

  const buscar = (tema: number) => aperturas.find((a) => a.tema === tema && a.actividad === actividad);

  return (
    <section className="tarjeta" aria-labelledby="titulo-temas">
      <h3 id="titulo-temas">Temas y fechas</h3>
      <p className="nota">Tus estudiantes solo ven los temas que ya abriste.</p>

      <div className="fila-campos fila-campos-ancha">
        <div>
          <label htmlFor="modalidad" className="etiqueta">
            Modalidad
          </label>
          <select
            id="modalidad"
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
        </div>
        <div>
          <label htmlFor="actividad" className="etiqueta">
            Actividad
          </label>
          <select
            id="actividad"
            className="campo"
            value={actividad}
            onChange={(e) => setActividad(e.target.value as Actividad)}
          >
            {(Object.keys(NOMBRE_ACTIVIDAD) as Actividad[]).map((a) => (
              <option key={a} value={a}>
                {NOMBRE_ACTIVIDAD[a]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {temas === null ? (
        !mensaje && <p>Cargando…</p>
      ) : (
        <form onSubmit={abrir}>
          {porUnidad(temas).map(([unidad, lista]) => {
            const numeros = lista.map((t) => t.numero);
            const todos = numeros.every((n) => elegidos.has(n));
            return (
              <fieldset key={unidad} className="opciones">
                <legend className="etiqueta">
                  Unidad {unidad}: {NOMBRE_UNIDAD[unidad]}
                </legend>
                <label className="opcion">
                  <input type="checkbox" checked={todos} onChange={(e) => alternar(numeros, e.target.checked)} />
                  Toda la unidad {unidad}
                </label>
                {lista.map((t) => {
                  const a = buscar(t.numero);
                  const semana = modalidad === 'presencial' ? t.semana_presencial : t.semana_semipresencial;
                  return (
                    <label key={t.numero} className={`opcion ${elegidos.has(t.numero) ? 'opcion-elegida' : ''}`}>
                      <input
                        type="checkbox"
                        checked={elegidos.has(t.numero)}
                        onChange={(e) => alternar([t.numero], e.target.checked)}
                      />
                      <span className="opcion-texto">
                        <span className="lista-titulo">{t.titulo}</span>
                        <span className="nota">
                          Semana {semana} ·{' '}
                          <span className={estadoApertura(a, ahora) === 'abierta' ? 'estado-ok' : ''}>
                            {textoEstado(a, ahora)}
                          </span>
                        </span>
                      </span>
                    </label>
                  );
                })}
              </fieldset>
            );
          })}

          <div className="fila-campos">
            <div>
              <label htmlFor="abre" className="etiqueta">
                Se abre el
              </label>
              <input
                id="abre"
                type="date"
                className="campo"
                value={abre}
                onChange={(e) => setAbre(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="cierra" className="etiqueta">
                Se cierra el (opcional)
              </label>
              <input
                id="cierra"
                type="date"
                className="campo"
                value={cierra}
                min={abre}
                onChange={(e) => setCierra(e.target.value)}
              />
            </div>
          </div>

          <div className="acciones acciones-formulario">
            <button type="submit" className="boton boton-principal" disabled={guardando || elegidos.size === 0}>
              Abrir seleccionados ({elegidos.size})
            </button>
            <button type="button" className="boton" disabled={guardando || elegidos.size === 0} onClick={cerrar}>
              Cerrar ahora
            </button>
          </div>
        </form>
      )}
      {mensaje && (
        <p className={mensaje.ok ? 'exito' : 'error'} role={mensaje.ok ? 'status' : 'alert'}>
          {mensaje.texto}
        </p>
      )}
    </section>
  );
}
