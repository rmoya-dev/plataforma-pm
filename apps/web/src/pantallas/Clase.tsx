import type { SupabaseClient } from '@supabase/supabase-js';
import { Check, ChevronDown, Lock, LockOpen, Presentation, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { certificacionDeTema } from '../certificaciones.ts';
import { abrirCertificacion, avanceDelCurso, evaluacionTrasUnidad, type ResumenUnidad } from '../clase.ts';
import { seccionesDocente, type Perfil, type SeccionConConteo } from '../datos.ts';
import {
  abrirTemas,
  aperturasDeSecciones,
  cargarTemas,
  cerrarTemas,
  estadoApertura,
  NOMBRE_UNIDAD,
  porUnidad,
  textoEstado,
  type Actividad,
  type Apertura,
  type Tema,
} from '../temas.ts';
import { AvanceClase } from './AvanceClase.tsx';
import { Certificacion } from './Certificacion.tsx';
import { DejarTarea } from './DejarTarea.tsx';

type Vista = { tema: Tema; modo: 'avance' | 'proyectar'; desde: 'lista' | 'avance' };

/** El docente abre la certificación del día, la proyecta, ve cómo avanza cada estudiante y deja la tarea. */
export function Clase({ sb, perfil }: { sb: SupabaseClient; perfil: Perfil }) {
  const [datos, setDatos] = useState<{
    temas: Tema[];
    secciones: SeccionConConteo[];
    aperturas: (Apertura & { seccion_id: string })[];
    ahora: Date;
  } | null>(null);
  const [elegida, setElegida] = useState('');
  /** Unidades desplegadas; vacío hasta que el docente toque una: entonces se ve la que toca. */
  const [desplegadas, setDesplegadas] = useState<readonly number[] | null>(null);
  const [vista, setVista] = useState<Vista | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let vivo = true;
    async function cargar() {
      const [temas, secciones] = await Promise.all([cargarTemas(sb), seccionesDocente(sb, perfil.id)]);
      const aperturas = await aperturasDeSecciones(
        sb,
        secciones.map((s) => s.id),
      );
      return {
        temas: temas.filter((t) => certificacionDeTema(t.numero)),
        secciones,
        aperturas,
        ahora: new Date(),
      };
    }
    cargar().then(
      (d) => {
        if (vivo) setDatos(d);
      },
      () => {
        if (vivo) setError('No se pudo cargar. Revisa tu conexión y vuelve a intentarlo.');
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, perfil.id, version]);

  const seccion = datos?.secciones.find((s) => s.id === elegida) ?? datos?.secciones[0];

  if (vista?.modo === 'proyectar')
    return (
      <Certificacion
        tema={vista.tema}
        guardado={null}
        onVolver={() => setVista(vista.desde === 'avance' ? { ...vista, modo: 'avance' } : null)}
      />
    );

  const buscar = (t: Tema, actividad: Actividad = 'certificacion') =>
    datos?.aperturas.find((a) => a.seccion_id === seccion?.id && a.tema === t.numero && a.actividad === actividad);

  const estado = (t: Tema) => estadoApertura(buscar(t), datos?.ahora ?? new Date());
  // Antes de abrirla nadie puede tener avance.
  const yaAbrio = (t: Tema) => ['abierta', 'terminada'].includes(estado(t));

  const curso = avanceDelCurso(
    datos?.temas ?? [],
    datos?.aperturas.filter((a) => a.seccion_id === seccion?.id && a.actividad === 'certificacion') ?? [],
    datos?.ahora ?? new Date(),
  );
  const vistos = curso.unidades.reduce((n, u) => n + u.vistos, 0);
  const visibles = desplegadas ?? (curso.actual === null ? [] : [curso.actual]);

  async function cambiar(accion: (seccionId: string, ahora: Date) => Promise<void>): Promise<boolean> {
    if (!seccion) return false;
    // Abrir un tema puede cambiar la unidad en que vas: lo que estás viendo no debe plegarse.
    setDesplegadas(visibles);
    setOcupado(true);
    setError(null);
    try {
      await accion(seccion.id, new Date());
      setVersion((v) => v + 1);
      return true;
    } catch {
      setError('No se pudo guardar el cambio. Revisa tu conexión y vuelve a intentarlo.');
      return false;
    } finally {
      setOcupado(false);
    }
  }

  const alternar = (t: Tema) =>
    cambiar(async (id, ahora) => {
      const previa = buscar(t);
      if (previa && estadoApertura(previa, ahora) === 'abierta') await cerrarTemas(sb, id, [previa], ahora);
      else await abrirCertificacion(sb, id, t.numero, previa, ahora);
    });

  const proyectar = (t: Tema, desde: Vista['desde']) => (
    <button
      type="button"
      className="boton"
      aria-label={`Proyectar: ${t.titulo}`}
      onClick={() => setVista({ tema: t, modo: 'proyectar', desde })}
    >
      <Presentation /> Proyectar
    </button>
  );
  const abrirOCerrar = (t: Tema) => {
    const abierta = estado(t) === 'abierta';
    return (
      <button
        type="button"
        className="boton"
        disabled={ocupado}
        aria-label={`${abierta ? 'Cerrar' : 'Abrir'} certificación: ${t.titulo}`}
        onClick={() => void alternar(t)}
      >
        {abierta ? <Lock /> : <LockOpen />} {abierta ? 'Cerrar' : 'Abrir'} certificación
      </button>
    );
  };
  const tarea = (t: Tema) =>
    seccion && (
      <DejarTarea
        key={`${seccion.id}-${t.numero}`}
        titulo={t.titulo}
        previa={buscar(t, 'tutor')}
        ocupado={ocupado}
        onGuardar={(rango) => cambiar((id) => abrirTemas(sb, id, [t.numero], 'tutor', rango))}
        onCerrar={(previa) => cambiar((id, ahora) => cerrarTemas(sb, id, [previa], ahora))}
      />
    );
  const situacion = (t: Tema) =>
    (['certificacion', 'tutor'] as const).map((actividad) => {
      const a = buscar(t, actividad);
      const ahora = datos?.ahora ?? new Date();
      return (
        <span key={actividad} className={`nota bloque situacion situacion-${estadoApertura(a, ahora)}`}>
          {actividad === 'tutor' ? 'Tareas' : 'Certificación'}: <span>{textoEstado(a, ahora)}</span>
        </span>
      );
    });
  const aviso = error && (
    <p className="error" role="alert">
      {error}
    </p>
  );

  if (vista && seccion)
    return (
      <>
        <div className="acciones barra">
          <button type="button" className="boton" onClick={() => setVista(null)}>
            ← Todas las certificaciones
          </button>
        </div>
        <section className="tarjeta" aria-labelledby="titulo-avance-clase">
          <div className="encabezado">
            <div>
              <p className="nota nota-junta">
                {seccion.nombre} · Tema {vista.tema.numero}
              </p>
              <h2 id="titulo-avance-clase">{vista.tema.titulo}</h2>
              {situacion(vista.tema)}
            </div>
            <div className="acciones">
              {proyectar(vista.tema, 'avance')}
              {abrirOCerrar(vista.tema)}
              {tarea(vista.tema)}
            </div>
          </div>
          {aviso}
          <AvanceClase
            key={`${seccion.id}-${vista.tema.numero}`}
            sb={sb}
            seccionId={seccion.id}
            tema={vista.tema.numero}
          />
        </section>
      </>
    );

  return (
    <section className="tarjeta" aria-labelledby="titulo-clase">
      <div className="encabezado">
        <div>
          <h2 id="titulo-clase">Clase</h2>
          <p className="nota nota-junta">
            Abre la certificación del día, proyéctala, mira cómo avanza cada estudiante y deja la tarea. La
            certificación se abre sin fecha de cierre; para programarla, usa «Mis secciones», «Temas y fechas».
          </p>
        </div>
        {seccion && (
          <label className="nota">
            Sección
            <select
              className="campo"
              value={seccion.id}
              onChange={(e) => {
                setElegida(e.target.value);
                setDesplegadas(null);
              }}
            >
              {datos?.secciones.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nombre}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      {aviso}
      {!datos && !error && <p>Cargando…</p>}
      {datos && !seccion && (
        <p>Todavía no tienes secciones. Crea la primera en «Mis secciones» para abrir temas y ver el avance.</p>
      )}
      {seccion && curso.unidades.length > 0 && (
        <p className="curso-avance">
          <strong>
            {vistos} de {datos?.temas.length} temas vistos
          </strong>{' '}
          con {seccion.nombre}
        </p>
      )}
      <div role="list" aria-label="Certificaciones">
        {porUnidad(datos?.temas ?? []).map(([unidad, lista]) => {
          const evaluacion = seccion && evaluacionTrasUnidad(unidad, seccion.modalidad);
          const resumen = curso.unidades.find((u) => u.unidad === unidad);
          const abierta = visibles.includes(unidad);
          return (
            <div key={unidad} role="none" className={`unidad-clase ${abierta ? 'unidad-abierta' : ''}`}>
              <h3>
                <button
                  type="button"
                  className="unidad-boton"
                  aria-expanded={abierta}
                  aria-controls={`unidad-${unidad}`}
                  onClick={() => setDesplegadas(abierta ? visibles.filter((u) => u !== unidad) : [...visibles, unidad])}
                >
                  <span className="unidad-nombre">
                    Unidad {unidad}: {NOMBRE_UNIDAD[unidad]}
                  </span>
                  {seccion && resumen && <EstadoUnidad resumen={resumen} actual={unidad === curso.actual} />}
                  <ChevronDown className="unidad-flecha" />
                </button>
              </h3>
              <div id={`unidad-${unidad}`} role="none" hidden={!abierta}>
                <div className="lista rejilla rejilla-clase" role="none">
                  {lista.map((t) => (
                    <div key={t.numero} role="listitem" className={`lista-item tema-${estado(t)}`}>
                      <span className="nota">
                        Tema {t.numero}
                        {seccion &&
                          ` · Semana ${seccion.modalidad === 'presencial' ? t.semana_presencial : t.semana_semipresencial}`}
                      </span>
                      <span className="lista-titulo">{t.titulo}</span>
                      {seccion && situacion(t)}
                      <div className="acciones acciones-clase">
                        {yaAbrio(t) && (
                          <button
                            type="button"
                            className={`boton ${estado(t) === 'abierta' ? 'boton-principal' : ''}`}
                            aria-label={`Ver avance: ${t.titulo}`}
                            onClick={() => setVista({ tema: t, modo: 'avance', desde: 'lista' })}
                          >
                            <Users /> Ver avance
                          </button>
                        )}
                        {seccion && abrirOCerrar(t)}
                        {proyectar(t, 'lista')}
                        {tarea(t)}
                      </div>
                    </div>
                  ))}
                </div>
                {evaluacion && <p className="nota">{evaluacion}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** Un tramo por tema: lleno si ya se abrió. El texto dice lo mismo que el dibujo. */
function EstadoUnidad({ resumen, actual }: { resumen: ResumenUnidad; actual: boolean }) {
  const { temas, vistos, completa } = resumen;
  return (
    <span className="unidad-estado">
      <span className="tramos-unidad" aria-hidden="true">
        {Array.from({ length: temas }, (_, i) => (
          <span key={i} className={i < vistos ? 'tramo-hecho' : undefined} />
        ))}
      </span>
      <span className={completa ? 'unidad-completa' : undefined}>
        {completa && <Check />}
        {completa ? 'Completa' : vistos === 0 ? 'Sin empezar' : `${vistos} de ${temas} temas vistos`}
      </span>
      {actual && <span className="insignia">Vas aquí</span>}
    </span>
  );
}
