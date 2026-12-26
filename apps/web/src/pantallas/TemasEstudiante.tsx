import type { SupabaseClient } from '@supabase/supabase-js';
import { ArrowRight, Award, PencilLine } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cargarProgreso, certificacionDeTema, RETOS_POR_CERTIFICACION, type Progreso } from '../certificaciones.ts';
import { ejerciciosAbiertos, estadoEjercicio, misEntregas, type Entrega, type EstadoEjercicio } from '../entregas.ts';
import {
  cargarAperturas,
  cargarTemas,
  estadoApertura,
  fechaCorta,
  NOMBRE_ACTIVIDAD,
  NOMBRE_UNIDAD,
  porUnidad,
  type Actividad,
  type Apertura,
  type Tema,
} from '../temas.ts';
import { siguientePaso } from '../siguiente.ts';
import { Casillas } from './Casillas.tsx';

const ACTIVIDADES: readonly Actividad[] = ['certificacion', 'tutor'];

/** Temas que el docente ya abrió. Los demás ni siquiera llegan del servidor. */
export function TemasEstudiante({
  sb,
  seccionId,
  nombre,
  estudianteId,
  onAbrir,
  onConstancias,
  onUnidades,
}: {
  sb: SupabaseClient;
  seccionId: string;
  nombre: string;
  estudianteId: string;
  onAbrir: (tema: Tema, actividad: Actividad, ejercicio?: number) => void;
  onConstancias: () => void;
  /** Unidades con algo abierto ahora. */
  onUnidades: (unidades: ReadonlySet<number>) => void;
}) {
  const [carga, setCarga] = useState<{
    temas: Tema[];
    aperturas: Apertura[];
    progreso: ReadonlyMap<string, Progreso>;
    ejercicios: { id: string; tema: number }[];
    entregas: Entrega[];
    ahora: Date;
  } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let vivo = true;
    Promise.all([
      cargarTemas(sb),
      cargarAperturas(sb, seccionId),
      cargarProgreso(sb, seccionId, estudianteId),
      ejerciciosAbiertos(sb),
      misEntregas(sb, estudianteId, seccionId),
    ]).then(
      ([temas, aperturas, progreso, ejercicios, entregas]) => {
        if (!vivo) return;
        const ahora = new Date();
        setCarga({ temas, aperturas, progreso, ejercicios, entregas, ahora });
        const abiertos = new Set(aperturas.filter((a) => estadoApertura(a, ahora) === 'abierta').map((a) => a.tema));
        onUnidades(new Set(temas.filter((t) => abiertos.has(t.numero)).map((t) => t.unidad)));
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, seccionId, estudianteId, onUnidades]);

  if (error)
    return (
      <p className="tarjeta error" role="alert">
        No pudimos cargar tus temas. Revisa tu conexión y vuelve a abrir la página.
      </p>
    );
  if (!carga) return <p className="tarjeta">Cargando tus temas…</p>;

  const de = (tema: number, actividad: Actividad) =>
    carga.aperturas.find((a) => a.tema === tema && a.actividad === actividad);
  const estaAbierta = (a: Apertura | undefined) => estadoApertura(a, carga.ahora) === 'abierta';
  const conAlgo = (t: Tema) => ACTIVIDADES.some((a) => estaAbierta(de(t.numero, a)));
  const publicados = carga.temas.filter((t) => ACTIVIDADES.some((a) => de(t.numero, a)));
  const abiertos = publicados.filter(conAlgo);
  const cerrados = publicados.filter((t) => !conAlgo(t));

  const estadosDe = (tema: number) =>
    carga.ejercicios
      .filter((e) => e.tema === tema)
      .map((e) => estadoEjercicio(carga.entregas.find((x) => x.ejercicio_id === e.id)));
  const paso = siguientePaso(
    abiertos.map((t) => {
      const c = certificacionDeTema(t.numero);
      const enClase = de(t.numero, 'certificacion');
      const enCasa = de(t.numero, 'tutor');
      return {
        tema: t.numero,
        certificacion:
          c && enClase && estaAbierta(enClase)
            ? { cierra: enClase.cierra_en, completa: carga.progreso.get(c.clave)?.completa ?? false }
            : null,
        tareas: enCasa && estaAbierta(enCasa) ? { cierra: enCasa.cierra_en, estados: estadosDe(t.numero) } : null,
      };
    }),
  );
  const temaDelPaso = paso && abiertos.find((t) => t.numero === paso.tema);

  return (
    <>
      {abiertos.length > 0 && (
        <section className="tarjeta siguiente" aria-labelledby={`siguiente-${seccionId}`}>
          <div>
            <h2 id={`siguiente-${seccionId}`}>{paso ? 'Lo siguiente' : 'Estás al día'}</h2>
            <p className="nota-junta">
              {!paso || !temaDelPaso
                ? 'Terminaste todo lo que está abierto. Puedes repasar cuando quieras.'
                : `${paso.que === 'certificacion' ? 'Certificación' : paso.que === 'tareas' ? 'Tareas' : 'Confirma tu envío'} · ${temaDelPaso.titulo}`}
            </p>
            {paso?.cierra && <p className="nota nota-junta">Cierra el {fechaCorta(paso.cierra)}</p>}
          </div>
          {paso && temaDelPaso && (
            <button
              type="button"
              className="boton boton-principal"
              onClick={() =>
                onAbrir(temaDelPaso, paso.que === 'certificacion' ? 'certificacion' : 'tutor', paso.ejercicio)
              }
            >
              Ir ahora <ArrowRight />
            </button>
          )}
        </section>
      )}
      <section className="tarjeta" aria-label={`Temas de ${nombre}`}>
        <h2>Tus temas</h2>
        {publicados.length === 0 && <p>Tu docente todavía no abre ningún tema. Aparecerán aquí cuando lo haga.</p>}
        {publicados.length > 0 && abiertos.length === 0 && (
          <p>Ahora no tienes temas abiertos. Aparecerán aquí cuando tu docente abra el siguiente.</p>
        )}
        {porUnidad(abiertos).map(([unidad, lista]) => (
          <div key={unidad}>
            <h3>
              Unidad {unidad}: {NOMBRE_UNIDAD[unidad]}
            </h3>
            <ul className="lista rejilla rejilla-ancha">
              {lista.map((t) => {
                const certificacion = certificacionDeTema(t.numero);
                const avance = certificacion && carga.progreso.get(certificacion.clave);
                const completa = avance?.completa;
                const enClase = de(t.numero, 'certificacion');
                const enCasa = de(t.numero, 'tutor');
                const textoBoton =
                  completa === undefined
                    ? 'Empezar certificación'
                    : completa
                      ? 'Repasar certificación'
                      : 'Continuar certificación';
                return (
                  <li key={t.numero} className="lista-item tema">
                    <span className="nota">Tema {t.numero}</span>
                    <span className="lista-titulo tema-titulo">{t.titulo}</span>
                    <div className="actividades">
                      {certificacion && enClase && (
                        <div className="actividad">
                          <span className="actividad-titulo">
                            <Award /> Certificación
                            {completa && <span className="insignia">Completada</span>}
                          </span>
                          <span className="nota">
                            En clase, con tu docente · <Plazo apertura={enClase} abierta={estaAbierta(enClase)} />
                          </span>
                          {avance && !completa && (
                            <>
                              <progress
                                className="progreso"
                                max={RETOS_POR_CERTIFICACION}
                                value={avance.retos}
                                aria-label={`Avance de la certificación de ${t.titulo}`}
                              />
                              <span className="nota">
                                {avance.retos} de {RETOS_POR_CERTIFICACION} retos
                              </span>
                            </>
                          )}
                          {estaAbierta(enClase) && (
                            <button
                              type="button"
                              className="boton boton-principal"
                              aria-label={`${textoBoton} de ${t.titulo}`}
                              onClick={() => onAbrir(t, 'certificacion')}
                            >
                              {textoBoton}
                            </button>
                          )}
                          {completa && (
                            <button
                              type="button"
                              className="boton boton-suave"
                              aria-label={`Ver constancia de ${t.titulo}`}
                              onClick={onConstancias}
                            >
                              Ver constancia
                            </button>
                          )}
                        </div>
                      )}
                      {enCasa && (
                        <div className="actividad">
                          <span className="actividad-titulo">
                            <PencilLine /> Tareas
                          </span>
                          <span className="nota">
                            Por tu cuenta, con foto · <Plazo apertura={enCasa} abierta={estaAbierta(enCasa)} />
                          </span>
                          {estaAbierta(enCasa) && (
                            <Tareas
                              titulo={t.titulo}
                              estados={estadosDe(t.numero)}
                              principal={!certificacion || !estaAbierta(enClase)}
                              onAbrir={(ejercicio) => onAbrir(t, 'tutor', ejercicio)}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        {cerrados.length > 0 && (
          <details className="temas-cerrados">
            <summary>Temas cerrados ({cerrados.length})</summary>
            <ul className="lista">
              {cerrados.map((t) => (
                <li key={t.numero} className="lista-item">
                  <span className="lista-titulo">
                    {t.numero}. {t.titulo}
                  </span>
                  {ACTIVIDADES.filter((a) => de(t.numero, a)).map((a) => (
                    <span key={a} className="nota">
                      {NOMBRE_ACTIVIDAD[a]}: cerrado
                    </span>
                  ))}
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>
    </>
  );
}

function Plazo({ apertura, abierta }: { apertura: Apertura; abierta: boolean }) {
  if (!abierta) return <span>cerrado</span>;
  return (
    <span className="estado-ok">
      {apertura.cierra_en ? `abierto hasta el ${fechaCorta(apertura.cierra_en)}` : 'abierto'}
    </span>
  );
}

/** Un cuadro por ejercicio: se ve cuáles faltan y cada uno abre el suyo. */
function Tareas({
  titulo,
  estados,
  principal,
  onAbrir,
}: {
  titulo: string;
  estados: EstadoEjercicio[];
  principal: boolean;
  onAbrir: (ejercicio: number) => void;
}) {
  const enviados = estados.filter((e) => e !== 'pendiente').length;
  const porConfirmar = estados.filter((e) => e === 'entregado').length;
  const siguiente = Math.max(0, estados.indexOf('pendiente'));
  return (
    <>
      {estados.length > 0 && (
        <>
          <Casillas etiqueta={`Ejercicios de ${titulo}`} estados={estados} onElegir={onAbrir} />
          <span className="nota">
            {enviados} de {estados.length} {estados.length === 1 ? 'enviado' : 'enviados'}
            {porConfirmar > 0 && ` · ${porConfirmar} sin confirmar`}
          </span>
        </>
      )}
      <button
        type="button"
        className={`boton ${principal ? 'boton-principal' : ''}`}
        aria-label={`Ver ejercicios de ${titulo}`}
        onClick={() => onAbrir(siguiente)}
      >
        {estados.length === 0 || enviados === estados.length
          ? 'Ver ejercicios'
          : enviados > 0
            ? 'Continuar ejercicios'
            : 'Empezar ejercicios'}
      </button>
    </>
  );
}
