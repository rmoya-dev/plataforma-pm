import type { SupabaseClient } from '@supabase/supabase-js';
import { ArrowRight, Award, Check, ChevronDown, Circle, Minus, PencilLine } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cargarProgreso, certificacionDeTema, RETOS_POR_CERTIFICACION, type Progreso } from '../certificaciones.ts';
import { ejerciciosAbiertos, estadoEjercicio, misEntregas, type Entrega, type EstadoEjercicio } from '../entregas.ts';
import {
  cargarAperturas,
  cargarTemas,
  estadoApertura,
  fechaCorta,
  NOMBRE_UNIDAD,
  type Actividad,
  type Apertura,
  type Tema,
} from '../temas.ts';
import { resumenTema, siguientePaso, type ResumenTema } from '../siguiente.ts';
import { BotonesUnidad } from './BotonesUnidad.tsx';
import { Casillas } from './Casillas.tsx';

const ACTIVIDADES: readonly Actividad[] = ['certificacion', 'tutor'];

const ICONO_ESTADO = { completo: Check, pendiente: Circle, neutro: Minus } as const;

/**
 * Arriba, lo único que toca hacer ahora. Debajo, los temas de una unidad a la vez, cada uno en una línea
 * que se despliega: la pantalla no crece con el curso. Solo se ve lo abierto; lo que se hizo en un tema ya
 * cerrado queda en «Mis notas» y «Constancias».
 */
export function TemasEstudiante({
  sb,
  seccionId,
  nombre,
  estudianteId,
  onAbrir,
  onConstancias,
}: {
  sb: SupabaseClient;
  seccionId: string;
  nombre: string;
  estudianteId: string;
  onAbrir: (tema: Tema, actividad: Actividad, ejercicio?: number) => void;
  onConstancias: () => void;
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
  const [elegida, setElegida] = useState<number | null>(null);

  useEffect(() => {
    let vivo = true;
    let cargado = false;
    const recargar = () => {
      Promise.all([
        cargarTemas(sb),
        cargarAperturas(sb, seccionId),
        cargarProgreso(sb, seccionId, estudianteId),
        ejerciciosAbiertos(sb),
        misEntregas(sb, estudianteId, seccionId),
      ]).then(
        ([temas, aperturas, progreso, ejercicios, entregas]) => {
          if (!vivo) return;
          cargado = true;
          setError(false);
          setCarga({ temas, aperturas, progreso, ejercicios, entregas, ahora: new Date() });
        },
        () => {
          // Si falla al volver, se queda lo que ya se veía.
          if (vivo && !cargado) setError(true);
        },
      );
    };
    recargar();
    // Mientras no miraba, el docente pudo abrir o cerrar un tema.
    const volver = () => {
      if (!document.hidden) recargar();
    };
    window.addEventListener('online', volver);
    document.addEventListener('visibilitychange', volver);
    return () => {
      vivo = false;
      window.removeEventListener('online', volver);
      document.removeEventListener('visibilitychange', volver);
    };
  }, [sb, seccionId, estudianteId]);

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
  const abiertos = carga.temas.filter((t) => ACTIVIDADES.some((a) => estaAbierta(de(t.numero, a))));

  const completa = (tema: number) => carga.progreso.get(certificacionDeTema(tema)?.clave ?? '')?.completa ?? false;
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
          c && enClase && estaAbierta(enClase) ? { cierra: enClase.cierra_en, completa: completa(t.numero) } : null,
        tareas: enCasa && estaAbierta(enCasa) ? { cierra: enCasa.cierra_en, estados: estadosDe(t.numero) } : null,
      };
    }),
  );
  const temaDelPaso = paso && abiertos.find((t) => t.numero === paso.tema);

  const resumenes = new Map<number, ResumenTema>(
    abiertos.map((t) => {
      const c = certificacionDeTema(t.numero);
      const enClase = de(t.numero, 'certificacion');
      const enCasa = de(t.numero, 'tutor');
      return [
        t.numero,
        resumenTema({
          certificacion: c && enClase ? { abierta: estaAbierta(enClase), completa: completa(t.numero) } : null,
          tareas: enCasa ? { abierta: estaAbierta(enCasa), estados: estadosDe(t.numero) } : null,
        }),
      ];
    }),
  );
  const deUnidad = (n: number) => abiertos.filter((t) => t.unidad === n);
  const unidad = elegida ?? temaDelPaso?.unidad ?? Math.max(1, ...abiertos.map((t) => t.unidad));
  const IconoPaso = !paso ? Check : paso.que === 'certificacion' ? Award : PencilLine;

  return (
    <>
      {abiertos.length > 0 && (
        <section className={`tarjeta siguiente ${paso ? '' : 'al-dia'}`} aria-labelledby={`siguiente-${seccionId}`}>
          <span className="disco">
            <IconoPaso />
          </span>
          <div className="siguiente-texto">
            <h2 id={`siguiente-${seccionId}`}>{paso ? 'Lo siguiente' : 'Estás al día'}</h2>
            <p>
              {!paso || !temaDelPaso
                ? 'Terminaste todo lo que está abierto.'
                : `${paso.que === 'certificacion' ? 'Certificación' : paso.que === 'tareas' ? 'Tareas' : 'Confirma tu envío'} · ${temaDelPaso.titulo}`}
            </p>
            {paso?.cierra && <p className="nota">Cierra el {fechaCorta(paso.cierra)}</p>}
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
        {abiertos.length === 0 ? (
          <p>
            {carga.aperturas.some((x) => estadoApertura(x, carga.ahora) === 'terminada')
              ? 'No hay temas abiertos ahora. Lo que hiciste sigue en «Mis notas» y «Constancias».'
              : 'Tu docente todavía no abre ningún tema. Aparecerán aquí cuando lo haga.'}
          </p>
        ) : (
          <>
            <BotonesUnidad
              valor={unidad}
              detalle={(n) => {
                const suyos = deUnidad(n);
                const faltan = suyos.filter((t) => resumenes.get(t.numero)?.estado === 'pendiente').length;
                if (suyos.length === 0) return { texto: '—', lectura: 'sin temas abiertos' };
                if (faltan === 0) return { texto: 'Al día', lectura: 'al día', tono: 'ok' };
                return {
                  texto: `${faltan === 1 ? 'Falta' : 'Faltan'} ${faltan}`,
                  lectura: `${faltan} ${faltan === 1 ? 'tema pendiente' : 'temas pendientes'}`,
                  tono: 'pendiente',
                };
              }}
              onElegir={setElegida}
            />
            <h3>
              Unidad {unidad}: {NOMBRE_UNIDAD[unidad]}
            </h3>
            {deUnidad(unidad).length === 0 && <p>No hay temas abiertos en esta unidad.</p>}
            <ul className="lista">
              {deUnidad(unidad).map((t) => {
                const resumen = resumenes.get(t.numero) ?? { estado: 'neutro', texto: '' };
                const Icono = ICONO_ESTADO[resumen.estado];
                const certificacion = certificacionDeTema(t.numero);
                const enClase = de(t.numero, 'certificacion');
                const enCasa = de(t.numero, 'tutor');
                return (
                  <li key={t.numero}>
                    {/* Con el mismo `name`, al desplegar un tema se pliega el anterior. */}
                    <details name={`temas-${seccionId}`} className="desplegable">
                      <summary>
                        <span className={`disco disco-${resumen.estado}`}>
                          <Icono />
                        </span>
                        <span className="desplegable-texto">
                          <span className="lista-titulo">
                            {t.numero}. {t.titulo}
                          </span>
                          <span className={`tono-${resumen.estado}`}>{resumen.texto}</span>
                        </span>
                        <ChevronDown className="desplegable-flecha" />
                      </summary>
                      <div className="actividades">
                        {/* De lo cerrado solo queda la certificación completa, por su constancia. */}
                        {certificacion && enClase && (estaAbierta(enClase) || completa(t.numero)) && (
                          <EnClase
                            titulo={t.titulo}
                            apertura={enClase}
                            abierta={estaAbierta(enClase)}
                            avance={carga.progreso.get(certificacion.clave)}
                            onAbrir={() => onAbrir(t, 'certificacion')}
                            onConstancias={onConstancias}
                          />
                        )}
                        {enCasa && estaAbierta(enCasa) && (
                          <div className="actividad">
                            <span className="actividad-titulo">
                              <PencilLine /> Tareas
                            </span>
                            <span className="nota">
                              Por tu cuenta, con foto · <Plazo apertura={enCasa} />
                            </span>
                            <Tareas
                              titulo={t.titulo}
                              estados={estadosDe(t.numero)}
                              onAbrir={(ejercicio) => onAbrir(t, 'tutor', ejercicio)}
                            />
                          </div>
                        )}
                      </div>
                    </details>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>
    </>
  );
}

function EnClase({
  titulo,
  apertura,
  abierta,
  avance,
  onAbrir,
  onConstancias,
}: {
  titulo: string;
  apertura: Apertura;
  abierta: boolean;
  avance: Progreso | undefined;
  onAbrir: () => void;
  onConstancias: () => void;
}) {
  const completa = avance?.completa ?? false;
  const accion = avance ? 'Continuar certificación' : 'Empezar certificación';
  return (
    <div className="actividad">
      <span className="actividad-titulo">
        <Award /> Certificación
        {completa && <span className="insignia">Completada</span>}
      </span>
      {!completa && (
        <span className="nota">
          En clase, con tu docente · <Plazo apertura={apertura} />
        </span>
      )}
      {avance && !completa && (
        <>
          <progress
            className="progreso"
            max={RETOS_POR_CERTIFICACION}
            value={avance.retos}
            aria-label={`Avance de la certificación de ${titulo}`}
          />
          <span className="nota">
            {avance.retos} de {RETOS_POR_CERTIFICACION} retos
          </span>
        </>
      )}
      {completa ? (
        <div className="acciones">
          <button type="button" className="boton" aria-label={`Ver constancia de ${titulo}`} onClick={onConstancias}>
            Ver constancia
          </button>
          {abierta && (
            <button
              type="button"
              className="boton boton-suave"
              aria-label={`Ver de nuevo la certificación de ${titulo}`}
              onClick={onAbrir}
            >
              Ver de nuevo
            </button>
          )}
        </div>
      ) : (
        <button type="button" className="boton" aria-label={`${accion} de ${titulo}`} onClick={onAbrir}>
          {accion}
        </button>
      )}
    </div>
  );
}

function Plazo({ apertura }: { apertura: Apertura }) {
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
  onAbrir,
}: {
  titulo: string;
  estados: EstadoEjercicio[];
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
        className="boton"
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
