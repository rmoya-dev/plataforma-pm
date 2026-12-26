import type { SupabaseClient } from '@supabase/supabase-js';
import { Lock, LockOpen, Presentation, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { certificacionDeTema } from '../certificaciones.ts';
import { abrirCertificacion, evaluacionTrasUnidad } from '../clase.ts';
import { seccionesDocente, type Perfil, type SeccionConConteo } from '../datos.ts';
import {
  aperturasDeSecciones,
  cargarTemas,
  cerrarTemas,
  estadoApertura,
  NOMBRE_UNIDAD,
  porUnidad,
  textoEstado,
  type Apertura,
  type Tema,
} from '../temas.ts';
import { AvanceClase } from './AvanceClase.tsx';
import { Certificacion } from './Certificacion.tsx';

type Vista = { tema: Tema; modo: 'avance' | 'proyectar'; desde: 'lista' | 'avance' };

/** El docente abre la certificación del día, la proyecta y ve cómo avanza cada estudiante. */
export function Clase({ sb, perfil }: { sb: SupabaseClient; perfil: Perfil }) {
  const [datos, setDatos] = useState<{
    temas: Tema[];
    secciones: SeccionConConteo[];
    aperturas: (Apertura & { seccion_id: string })[];
    ahora: Date;
  } | null>(null);
  const [elegida, setElegida] = useState('');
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
        aperturas: aperturas.filter((a) => a.actividad === 'certificacion'),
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

  const buscar = (t: Tema) => datos?.aperturas.find((a) => a.seccion_id === seccion?.id && a.tema === t.numero);

  const estado = (t: Tema) => estadoApertura(buscar(t), datos?.ahora ?? new Date());
  // Antes de abrirla nadie puede tener avance.
  const yaAbrio = (t: Tema) => ['abierta', 'terminada'].includes(estado(t));

  async function alternar(t: Tema) {
    if (!seccion) return;
    const previa = buscar(t);
    const ahora = new Date();
    setOcupado(true);
    setError(null);
    try {
      if (previa && estadoApertura(previa, ahora) === 'abierta') await cerrarTemas(sb, seccion.id, [previa], ahora);
      else await abrirCertificacion(sb, seccion.id, t.numero, previa, ahora);
      setVersion((v) => v + 1);
    } catch {
      setError('No se pudo guardar el cambio. Revisa tu conexión y vuelve a intentarlo.');
    } finally {
      setOcupado(false);
    }
  }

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
        aria-label={`${abierta ? 'Cerrar' : 'Abrir'}: ${t.titulo}`}
        onClick={() => void alternar(t)}
      >
        {abierta ? <Lock /> : <LockOpen />} {abierta ? 'Cerrar' : 'Abrir'}
      </button>
    );
  };
  const situacion = (t: Tema) => {
    const texto = textoEstado(buscar(t), datos?.ahora ?? new Date());
    return <span className={`nota situacion situacion-${estado(t)}`}>{texto}</span>;
  };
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
            Abre la certificación del día, proyéctala y mira cómo avanza cada estudiante. Se abre sin fecha de cierre;
            para programarla, usa «Mis secciones», «Temas y fechas».
          </p>
        </div>
        {seccion && (
          <label className="nota">
            Sección
            <select className="campo" value={seccion.id} onChange={(e) => setElegida(e.target.value)}>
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
      <div role="list" aria-label="Certificaciones">
        {porUnidad(datos?.temas ?? []).map(([unidad, lista]) => {
          const evaluacion = seccion && evaluacionTrasUnidad(unidad, seccion.modalidad);
          return (
            <div key={unidad} role="none">
              <h3>
                Unidad {unidad}: {NOMBRE_UNIDAD[unidad]}
              </h3>
              <div className="lista rejilla rejilla-clase" role="none">
                {lista.map((t) => (
                  <div key={t.numero} role="listitem" className="lista-item">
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
                    </div>
                  </div>
                ))}
              </div>
              {evaluacion && <p className="nota">{evaluacion}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
