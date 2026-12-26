import type { SupabaseClient } from '@supabase/supabase-js';
import { CalendarCheck, Check, ClipboardCheck, GraduationCap, UserPlus, type LucideIcon } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  crearSeccion,
  nombreCorto,
  periodos as cargarPeriodos,
  seccionesDocente,
  type Perfil,
  type Periodo,
  type SeccionConConteo,
} from '../datos.ts';
import { pendientesPorSeccion } from '../entregas.ts';
import { aperturasDeSecciones, estadoApertura, NOMBRE_MODALIDAD, type Modalidad } from '../temas.ts';
import { SeccionDetalle, type VistaSeccion } from './SeccionDetalle.tsx';

interface SeccionResumen extends SeccionConConteo {
  abiertos: number;
  pendientes: number;
}

async function cargarResumen(sb: SupabaseClient, docenteId: string) {
  const [secciones, periodos, pendientes] = await Promise.all([
    seccionesDocente(sb, docenteId),
    cargarPeriodos(sb),
    pendientesPorSeccion(sb, docenteId),
  ]);
  const aperturas = await aperturasDeSecciones(
    sb,
    secciones.map((s) => s.id),
  );
  const ahora = new Date();
  const abiertos = (id: string) =>
    new Set(aperturas.filter((a) => a.seccion_id === id && estadoApertura(a, ahora) === 'abierta').map((a) => a.tema))
      .size;
  return {
    periodos,
    secciones: secciones.map((s): SeccionResumen => ({
      ...s,
      abiertos: abiertos(s.id),
      pendientes: pendientes.get(s.id) ?? 0,
    })),
  };
}

const contar = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

export function InicioDocente({
  sb,
  perfil,
  onCalificar,
}: {
  sb: SupabaseClient;
  perfil: Perfil;
  onCalificar: () => void;
}) {
  const [datos, setDatos] = useState<{ secciones: SeccionResumen[]; periodos: Periodo[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);
  const recargar = () => setVersion((v) => v + 1);
  const [abierta, setAbierta] = useState<{ seccion: SeccionConConteo; vista: VistaSeccion } | null>(null);
  const [creando, setCreando] = useState(false);
  const nueva = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    let vivo = true;
    cargarResumen(sb, perfil.id).then(
      (d) => {
        if (!vivo) return;
        setDatos(d);
        setError(null);
      },
      (e: unknown) => {
        if (vivo) setError(e instanceof Error ? e.message : 'No se pudieron cargar tus secciones.');
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, perfil.id, version]);

  if (abierta) {
    return (
      <SeccionDetalle
        sb={sb}
        seccion={abierta.seccion}
        vistaInicial={abierta.vista}
        onVolver={() => {
          setAbierta(null);
          recargar();
        }}
      />
    );
  }

  const secciones = datos?.secciones ?? [];
  const periodos = datos?.periodos ?? [];
  const nombrePeriodo = (id: string) => periodos.find((p) => p.id === id)?.nombre ?? '';

  function irANueva() {
    setCreando(true);
    nueva.current?.scrollIntoView({ block: 'start' });
    nueva.current?.querySelector('summary')?.focus();
  }

  return (
    <>
      <section className="tarjeta" aria-labelledby="titulo-docente">
        <h2 id="titulo-docente">Hola, {nombreCorto(perfil)}</h2>
        <p className="nota nota-junta">
          {perfil.rol === 'administrador'
            ? 'Administradora'
            : perfil.responsable
              ? 'Docente y responsable de asignatura'
              : 'Docente'}
        </p>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        {datos ? (
          <Ruta
            secciones={secciones}
            periodos={periodos}
            onCrear={irANueva}
            onAbrir={(seccion, vista) => setAbierta({ seccion, vista })}
            onCalificar={onCalificar}
          />
        ) : (
          !error && <p>Cargando…</p>
        )}
      </section>

      {secciones.length > 0 && (
        <section className="tarjeta" aria-labelledby="titulo-secciones">
          <h3 id="titulo-secciones">Mis secciones</h3>
          <ul className="lista rejilla" aria-label="Mis secciones">
            {secciones.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  className="lista-item lista-boton"
                  onClick={() => setAbierta({ seccion: s, vista: s.estudiantes === 0 ? 'estudiantes' : 'temas' })}
                >
                  <span className="lista-titulo">{s.nombre}</span>
                  <span className="nota">{nombrePeriodo(s.periodo_id)}</span>
                  <span className="fichas">
                    <span className="dato">{contar(s.estudiantes, 'estudiante', 'estudiantes')}</span>
                    <span className="dato">{contar(s.abiertos, 'tema abierto', 'temas abiertos')}</span>
                    {s.pendientes > 0 && <span className="dato dato-pendiente">{s.pendientes} por calificar</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {datos && (
        <details
          ref={nueva}
          className="tarjeta plegable"
          open={creando || secciones.length === 0}
          onToggle={(e) => setCreando(e.currentTarget.open)}
        >
          <summary>
            <h3>Nueva sección</h3>
          </summary>
          <NuevaSeccion
            sb={sb}
            perfil={perfil}
            periodos={periodos}
            onCreada={() => {
              setCreando(true);
              recargar();
            }}
          />
        </details>
      )}
    </>
  );
}

/** Los cuatro pasos del trabajo con una sección. El primero sin terminar es el que toca. */
function Ruta({
  secciones,
  periodos,
  onCrear,
  onAbrir,
  onCalificar,
}: {
  secciones: SeccionResumen[];
  periodos: Periodo[];
  onCrear: () => void;
  onAbrir: (s: SeccionConConteo, vista: VistaSeccion) => void;
  onCalificar: () => void;
}) {
  // Las secciones de periodos anteriores no generan tareas.
  const activo = periodos.find((p) => p.activo)?.id;
  const actuales = activo ? secciones.filter((s) => s.periodo_id === activo) : secciones;
  const sinLista = actuales.filter((s) => s.estudiantes === 0);
  const sinTemas = actuales.filter((s) => s.abiertos === 0);
  const pendientes = secciones.reduce((n, s) => n + s.pendientes, 0);
  const hay = actuales.length > 0;

  const pasos: { titulo: string; detalle: string; hecho: boolean; Icono: LucideIcon; ir: (() => void) | null }[] = [
    {
      titulo: 'Crea tu sección',
      detalle: hay ? contar(actuales.length, 'sección en este periodo', 'secciones en este periodo') : 'Empieza aquí',
      hecho: hay,
      Icono: GraduationCap,
      ir: onCrear,
    },
    {
      titulo: 'Agrega a tus estudiantes',
      detalle: !hay
        ? 'Con la lista de Moodle o uno por uno'
        : sinLista.length > 0
          ? contar(sinLista.length, 'sección sin estudiantes', 'secciones sin estudiantes')
          : contar(
              actuales.reduce((n, s) => n + s.estudiantes, 0),
              'estudiante',
              'estudiantes',
            ),
      hecho: hay && sinLista.length === 0,
      Icono: UserPlus,
      ir: hay ? () => abrir(sinLista[0] ?? actuales[0], 'estudiantes') : null,
    },
    {
      titulo: 'Abre temas con fechas',
      detalle: !hay
        ? 'Tus estudiantes ven solo lo que abras'
        : sinTemas.length > 0
          ? contar(sinTemas.length, 'sección sin temas abiertos', 'secciones sin temas abiertos')
          : 'Hay temas abiertos',
      hecho: hay && sinTemas.length === 0,
      Icono: CalendarCheck,
      ir: hay ? () => abrir(sinTemas[0] ?? actuales[0], 'temas') : null,
    },
    {
      titulo: 'Revisa las entregas',
      detalle: pendientes > 0 ? contar(pendientes, 'espera tu nota', 'esperan tu nota') : 'Nada pendiente',
      hecho: false,
      Icono: ClipboardCheck,
      ir: hay || pendientes > 0 ? onCalificar : null,
    },
  ];
  function abrir(s: SeccionConConteo | undefined, vista: VistaSeccion) {
    if (s) onAbrir(s, vista);
  }
  const siguiente = pasos.findIndex((p, i) => !p.hecho && (i < 3 || pendientes > 0));

  return (
    <ol className="ruta" aria-label="Pasos para trabajar con tu sección">
      {pasos.map((p, i) => (
        <li key={p.titulo}>
          <button
            type="button"
            className={`ruta-paso ${p.hecho ? 'ruta-hecho' : ''}`}
            aria-current={i === siguiente ? 'step' : undefined}
            disabled={!p.ir}
            onClick={() => p.ir?.()}
          >
            <span className="ruta-icono">{p.hecho ? <Check /> : <p.Icono />}</span>
            <span>
              <strong className="bloque">
                {i + 1}. {p.titulo}
              </strong>
              <span className="nota">{p.detalle}</span>
              {p.hecho && <span className="solo-lector">, listo</span>}
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}

function NuevaSeccion({
  sb,
  perfil,
  periodos,
  onCreada,
}: {
  sb: SupabaseClient;
  perfil: Perfil;
  periodos: Periodo[];
  onCreada: () => void;
}) {
  const [nombre, setNombre] = useState('');
  const [periodoId, setPeriodoId] = useState('');
  const [modalidad, setModalidad] = useState<Modalidad>('presencial');
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState<{ ok: boolean; texto: string } | null>(null);

  const elegido = periodoId || periodos.find((p) => p.activo)?.id || periodos[0]?.id || '';

  async function crear(e: FormEvent) {
    e.preventDefault();
    if (!nombre.trim() || !elegido) return;
    setGuardando(true);
    setMensaje(null);
    try {
      await crearSeccion(sb, { periodo_id: elegido, docente_id: perfil.id, nombre, modalidad });
      setMensaje({ ok: true, texto: `Sección «${nombre.trim()}» creada.` });
      setNombre('');
      onCreada();
    } catch (err) {
      setMensaje({ ok: false, texto: err instanceof Error ? err.message : 'No se pudo crear la sección.' });
    } finally {
      setGuardando(false);
    }
  }

  if (periodos.length === 0) {
    return <p className="nota">Todavía no hay periodos. La administradora debe crear el periodo del semestre.</p>;
  }

  return (
    <form onSubmit={(e) => void crear(e)}>
      <div className="fila-campos fila-campos-ancha">
        <div>
          <label htmlFor="periodo" className="etiqueta">
            Periodo
          </label>
          <select id="periodo" className="campo" value={elegido} onChange={(e) => setPeriodoId(e.target.value)}>
            {periodos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="modalidad-nueva" className="etiqueta">
            Modalidad
          </label>
          <select
            id="modalidad-nueva"
            className="campo"
            value={modalidad}
            onChange={(e) => setModalidad(e.target.value as Modalidad)}
          >
            {(Object.keys(NOMBRE_MODALIDAD) as Modalidad[]).map((m) => (
              <option key={m} value={m}>
                {NOMBRE_MODALIDAD[m]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <label htmlFor="nombre-seccion" className="etiqueta">
        Nombre de la sección
      </label>
      <input
        id="nombre-seccion"
        className="campo"
        placeholder="Por ejemplo, NRC o «Derecho A»"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        maxLength={80}
        required
      />
      {mensaje && (
        <p className={mensaje.ok ? 'exito' : 'error'} role={mensaje.ok ? 'status' : 'alert'}>
          {mensaje.texto}
        </p>
      )}
      <button type="submit" className="boton boton-principal" disabled={guardando || !nombre.trim()}>
        {guardando ? 'Creando…' : 'Crear sección'}
      </button>
    </form>
  );
}
