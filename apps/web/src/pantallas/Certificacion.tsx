import {
  estadosDeRetos,
  faseDesbloqueada,
  nivelActual,
  registrarReto,
  resumirAvance,
  totalesPorFase,
  unirAvances,
  type Avance,
} from '@pm/engine';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  ChevronRight,
  Compass,
  FlaskConical,
  Lock,
  PencilLine,
  Scale,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { PaqueteCertificacion } from '../../../../content/tipos.ts';
import { certificacionDeTema, guardarLocal, leerLocal, sincronizar, type Guardado } from '../certificaciones.ts';
import { usePresencia } from '../presencia.ts';
import { guardarPredichas, leerPredichas, type Predicha } from '../predicciones.ts';
import type { Tema } from '../temas.ts';
import { AyudaReto, TeoriaFase } from './AyudaReto.tsx';
import { Calculadora } from './Calculadora.tsx';
import { Constancias } from './Constancias.tsx';
import { Curiosidad } from './Curiosidad.tsx';
import { DiloConTusPalabras } from './DiloConTusPalabras.tsx';
import { ErrorCarga } from './ErrorCarga.tsx';
import { LaboratorioFase } from './LaboratorioFase.tsx';
import { PracticaMas } from './PracticaMas.tsx';
import { RetoCertificacion, type Intentos } from './RetoCertificacion.tsx';
import { RevisaTuBase } from './RevisaTuBase.tsx';
import { GlosarioActual } from './Terminos.tsx';

/** Certificación corta de un tema. Sin `guardado` es la vista del docente: todo abierto y nada se guarda. */
export function Certificacion({
  tema,
  guardado,
  onVolver,
}: {
  tema: Pick<Tema, 'numero' | 'titulo'>;
  guardado: Guardado | null;
  onVolver: () => void;
}) {
  const [paquete, setPaquete] = useState<PaqueteCertificacion | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let vivo = true;
    certificacionDeTema(tema.numero)
      ?.cargar()
      .then(
        (p) => {
          if (vivo) setPaquete(p);
        },
        () => {
          if (vivo) setError(true);
        },
      );
    return () => {
      vivo = false;
    };
  }, [tema.numero]);

  return (
    <>
      <div className="acciones barra">
        <button type="button" className="boton" onClick={onVolver}>
          <ArrowLeft /> Volver
        </button>
      </div>
      {error ? (
        <ErrorCarga />
      ) : !paquete ? (
        <p className="tarjeta">Cargando la certificación…</p>
      ) : (
        <Recorrido paquete={paquete} guardado={guardado} />
      )}
    </>
  );
}

/** Ícono de cada fase; una fase sin ícono propio usa la brújula. */
const ICONO_FASE: Readonly<Record<string, LucideIcon>> = {
  grafica: TrendingUp,
  calcula: Calculator,
  resuelve: Calculator,
  aplica: Scale,
};

/** Partes de cada reto. En el celular se ve una a la vez; en pantallas anchas, el reto está siempre a la vista. */
const PARTES = [
  { id: 'aprende', texto: 'Aprende', Icono: BookOpen },
  { id: 'laboratorio', texto: 'Laboratorio', Icono: FlaskConical },
  { id: 'reto', texto: 'Tu reto', Icono: PencilLine },
] as const;
type Parte = (typeof PARTES)[number]['id'];

/** Ejercicios de «Practica más» por reto: con un final a la vista. */
const EJERCICIOS_PRACTICA = 3;

type EstadoGuardado = 'guardando' | 'guardado' | 'pendiente';

function Recorrido({ paquete, guardado }: { paquete: PaqueteCertificacion; guardado: Guardado | null }) {
  const { contenido, respuestas, guiado = false } = paquete;
  const [avance, setAvance] = useState<Avance>(() => (guardado ? leerLocal(guardado, contenido) : {}));
  const [estado, setEstado] = useState<EstadoGuardado>('guardando');
  /** El servidor ya sabe que el estudiante entró. */
  const [registrada, setRegistrada] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const libre = guardado === null;
  const abierta = (a: Avance, fase: string) => libre || faseDesbloqueada(contenido, a, fase);
  const pendiente = (a: Avance) =>
    contenido.fases.find((f) => f.retos.some((r) => estadosDeRetos(f, a)[r.clave] === 'activo')) ?? contenido.fases[0];

  const [elegida, setElegida] = useState<{ fase: string; reto: string | null } | null>(null);
  const [parte, setParte] = useState<Parte>('aprende');
  /** Lo último que se abrió de la ayuda: es lo que queda junto al reto en pantallas anchas. */
  const [ayuda, setAyuda] = useState<Exclude<Parte, 'reto'>>('aprende');
  const [intentos] = useState<Intentos>(() => new Map());
  const clavePredichas = guardado && `pm-predicciones:${guardado.estudianteId}:${contenido.clave}`;
  const [predichas, setPredichas] = useState(() => leerPredichas(clavePredichas));
  const ultimo = useRef(avance);
  const zonaReto = useRef<HTMLDivElement>(null);

  // Al entrar une lo de este dispositivo con el servidor; después, cada reto resuelto se envía.
  const enviar = useRef<() => void>(() => {});
  useEffect(() => {
    if (!guardado) return;
    let vivo = true;
    enviar.current = () => {
      setEstado('guardando');
      sincronizar(guardado, contenido, ultimo.current).then(
        (delServidor) => {
          if (!vivo) return;
          const union = unirAvances(contenido, ultimo.current, delServidor);
          ultimo.current = union;
          guardarLocal(guardado, contenido, union);
          setAvance(union);
          setEstado('guardado');
          setRegistrada(true);
        },
        () => {
          if (vivo) setEstado('pendiente');
        },
      );
    };
    const reintentar = () => enviar.current();
    reintentar();
    window.addEventListener('online', reintentar);
    return () => {
      vivo = false;
      window.removeEventListener('online', reintentar);
    };
  }, [guardado, contenido]);

  usePresencia(guardado, contenido.clave, registrada);

  const fase = contenido.fases.find((f) => f.clave === elegida?.fase) ?? pendiente(avance);
  if (!fase) return null;
  const estados = estadosDeRetos(fase, avance);
  const reto =
    fase.retos.find((r) => r.clave === elegida?.reto) ??
    fase.retos.find((r) => estados[r.clave] === 'activo') ??
    fase.retos[0];
  const claveReto = reto && respuestas.retos[reto.clave];
  if (!reto || !claveReto) return null;

  const resumen = resumirAvance(totalesPorFase(contenido), avance);
  const nivel = nivelActual(contenido, avance);
  const terminada = resumen.retos === resumen.totalRetos;
  const propio = paquete.laboratoriosReto?.[reto.clave];
  const laboratorio = propio ?? paquete.laboratorios[fase.clave];
  const despejes = paquete.despejes?.[reto.clave];
  // Un mismo laboratorio puede servir a varios retos: sus predicciones se hacen una sola vez.
  const claveLab = laboratorio?.titulo ?? '';
  const apoyo = paquete.apoyos?.[reto.clave];
  const teoria = paquete.teoria[fase.clave];
  const practica = paquete.practica?.[fase.clave];
  const practicaReto = paquete.practicaReto?.[reto.clave];
  const claveDespejes = `despeja:${reto.clave}`;
  const resuelto = estados[reto.clave] === 'resuelto';
  const orden = contenido.fases.flatMap((f) => f.retos.map((r) => ({ fase: f.clave, reto: r.clave })));
  const posicion = orden.findIndex((o) => o.reto === reto.clave);
  const anterior = orden[posicion - 1];
  const siguiente = orden[posicion + 1];
  const numeroFase = contenido.fases.indexOf(fase);
  const numeroReto = fase.retos.indexOf(reto);
  const faseSiguiente = siguiente && siguiente.fase !== fase.clave ? contenido.fases[numeroFase + 1] : undefined;
  const puedeSeguir = resuelto || libre;
  const partes = PARTES.filter((p) => p.id !== 'laboratorio' || laboratorio);
  // Mira el ejemplo, resuelve y, si quieres más, el laboratorio.
  if (guiado) partes.sort((a, b) => Number(a.id === 'laboratorio') - Number(b.id === 'laboratorio'));
  const enUltimo = posicion === orden.length - 1;
  const claveDe = (que: string) => guardado && `pm-${que}:${guardado.estudianteId}:${contenido.clave}`;
  const visible = partes.some((p) => p.id === ayuda) ? ayuda : 'aprende';

  function resolver(claveFase: string, clave: string) {
    const r = registrarReto(contenido, ultimo.current, claveFase, clave);
    // Se queda en este reto para leer la explicación.
    setElegida({ fase: claveFase, reto: clave });
    ultimo.current = r.avance;
    setAvance(r.avance);
    setAviso(r.xpGanado > 0 ? `+${r.xpGanado} XP` : null);
    if (guardado) {
      guardarLocal(guardado, contenido, r.avance);
      enviar.current();
    }
    if (resumirAvance(totalesPorFase(contenido), r.avance).retos === resumen.totalRetos && !terminada) {
      // Sin «worker»: la política de seguridad del sitio (public/_headers) no lo permite.
      void import('canvas-confetti').then(
        (m) =>
          m.default.create(undefined, { useWorker: false, resize: true })({
            particleCount: 90,
            spread: 70,
            disableForReducedMotion: true,
          }),
        () => {},
      );
    }
  }

  function anotarPredichas(donde: string, hechas: readonly Predicha[]) {
    const nuevas = { ...predichas, [donde]: hechas };
    setPredichas(nuevas);
    guardarPredichas(clavePredichas, nuevas);
  }

  function verParte(p: Parte) {
    setParte(p);
    if (p !== 'reto') setAyuda(p);
  }

  /** Un reto nuevo empieza por su ayuda; uno resuelto se abre en la respuesta. */
  function ir(claveFase: string, clave: string | null) {
    const f = contenido.fases.find((x) => x.clave === claveFase);
    const estadosFase = f ? estadosDeRetos(f, avance) : {};
    const destino = clave ?? f?.retos.find((r) => estadosFase[r.clave] === 'activo')?.clave ?? f?.retos[0]?.clave;
    const conAyuda = claveFase !== fase?.clave || (destino !== undefined && !!paquete.apoyos?.[destino]);
    setElegida({ fase: claveFase, reto: destino ?? null });
    setAviso(null);
    setAyuda('aprende');
    setParte(conAyuda && destino !== undefined && estadosFase[destino] !== 'resuelto' ? 'aprende' : 'reto');
    zonaReto.current?.scrollIntoView({ block: 'start' });
  }

  const curiosidad = paquete.curiosidad && (
    <Curiosidad
      curiosidad={paquete.curiosidad}
      claveLocal={claveDe('apuesta')}
      terminada={terminada}
      guiado={guiado}
      enCurso={posicion > 0}
    />
  );

  return (
    <section className={`recorrido ${guiado ? 'guiado' : ''}`} aria-labelledby="titulo-certificacion">
      <div className={`portada ${guiado && posicion > 0 ? 'portada-franja' : ''}`}>
        <p className="portada-antetitulo">Certificación</p>
        <h2 id="titulo-certificacion">{contenido.titulo}</h2>
        <p className="portada-nota">
          {libre
            ? 'Vista del docente: todo está abierto y tus respuestas no se guardan.'
            : 'Sin nota: puedes equivocarte y volver a intentar.'}
        </p>
        <progress
          className="progreso"
          value={resumen.retos}
          max={resumen.totalRetos}
          aria-label={`${resumen.retos} de ${resumen.totalRetos} retos`}
        />
        <p data-testid="marcador">
          {resumen.retos} de {resumen.totalRetos} retos · {resumen.xp} de {resumen.xpMaximo} XP · {nivel.nombre}
          {aviso && (
            <span className="ganado" role="status">
              {' '}
              {aviso}
            </span>
          )}
        </p>
        {!libre && (
          <p role="status">
            {estado === 'guardado' && 'Avance guardado.'}
            {estado === 'guardando' && 'Guardando…'}
            {estado === 'pendiente' && (
              <>
                Sin conexión con el servidor. Tu avance quedó en este dispositivo.{' '}
                <button type="button" className="boton" onClick={() => enviar.current()}>
                  Guardar ahora
                </button>
              </>
            )}
          </p>
        )}
      </div>

      {terminada && (
        <div className="aviso aviso-ok">
          <strong>¡Completaste la certificación!</strong>
          <p>Puedes volver a cualquier reto para repasar su respuesta.</p>
        </div>
      )}
      {/* Solo cuando el servidor ya la registró: de ahí sale la fecha. */}
      {terminada && guardado && estado === 'guardado' && (
        <Constancias
          sb={guardado.sb}
          seccionId={guardado.seccionId}
          estudianteId={guardado.estudianteId}
          certificacion={contenido.clave}
        />
      )}

      {!(guiado && terminada && enUltimo) && curiosidad}
      {paquete.base && !terminada && posicion === 0 && (
        <RevisaTuBase preguntas={paquete.base} claveLocal={claveDe('base')} />
      )}

      <nav className="camino" aria-label="Fases">
        {contenido.fases.map((f, i) => {
          const puede = abierta(avance, f.clave);
          const estadosFase = estadosDeRetos(f, avance);
          const hecha = f.retos.every((r) => estadosFase[r.clave] === 'resuelto');
          const Icono = hecha ? Check : puede ? (ICONO_FASE[f.clave] ?? Compass) : Lock;
          return (
            <button
              key={f.clave}
              type="button"
              className={`parada ${hecha ? 'parada-hecha' : ''}`}
              aria-current={f === fase ? 'step' : undefined}
              disabled={!puede}
              onClick={() => ir(f.clave, null)}
            >
              <span className="parada-icono">
                <Icono />
              </span>
              <span>
                {i + 1}. {f.etiqueta}
              </span>
              {hecha && <span className="solo-lector">, completa</span>}
            </button>
          );
        })}
      </nav>

      <div className="tarjeta reto-cabecera" ref={zonaReto}>
        <div>
          <p className="nota nota-junta">
            Fase {numeroFase + 1}: {fase.etiqueta} · Reto {numeroReto + 1} de {fase.retos.length}
          </p>
          <h3>{reto.titulo}</h3>
        </div>
        <nav className="acciones" aria-label="Retos de la fase">
          {fase.retos.map((r, i) => (
            <button
              key={r.clave}
              type="button"
              className={`boton ficha ${r === reto ? 'pestana-activa' : ''} ${estados[r.clave] === 'resuelto' ? 'ficha-hecha' : ''}`}
              aria-current={r === reto ? 'step' : undefined}
              aria-label={`Reto ${i + 1}${estados[r.clave] === 'resuelto' ? ', resuelto' : ''}`}
              disabled={!libre && estados[r.clave] === 'bloqueado'}
              onClick={() => ir(fase.clave, r.clave)}
            >
              {i + 1}
              {estados[r.clave] === 'resuelto' && <Check />}
            </button>
          ))}
        </nav>
        {guiado && (
          <ol className="ruta-reto" aria-label="Cómo avanzar en este reto">
            {[
              apoyo?.pistas ? 'Piensa con las pistas' : 'Mira el ejemplo',
              'Resuelve tu reto para avanzar',
              'Opcional: laboratorio y práctica',
            ].map((t, i) => (
              <li key={t}>
                {i > 0 && <ChevronRight />}
                {i + 1}. {t}
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* Juntos: la barra acompaña al desplazar solo mientras se ve el reto, no sobre la práctica. */}
      <div>
        <div className="modos partes" role="group" aria-label="Partes del reto">
          {partes.map(({ id, texto, Icono }) => (
            <button key={id} type="button" aria-pressed={parte === id} onClick={() => verParte(id)}>
              <Icono /> {texto}
            </button>
          ))}
        </div>

        <div className={`columnas ${parte === 'reto' ? 'viendo-reto' : 'viendo-ayuda'}`}>
          <div className="tarjeta columna-fija columna-ayuda">
            <div className="modos ayuda-nav" role="group" aria-label="Ayuda del reto">
              {partes.map(
                ({ id, texto, Icono }) =>
                  id !== 'reto' && (
                    <button key={id} type="button" aria-pressed={visible === id} onClick={() => verParte(id)}>
                      <Icono /> {texto}
                    </button>
                  ),
              )}
            </div>
            {visible === 'aprende' && (
              <GlosarioActual value={paquete.glosario ?? {}}>
                {/* Primero lo general del tema; al pasar al segundo reto de la fase, lo abierto es la ayuda del caso. */}
                {teoria && (
                  <TeoriaFase key={`teoria-${fase.clave}`} teoria={teoria} abierta={!apoyo || numeroReto === 0} />
                )}
                {apoyo && <AyudaReto key={reto.clave} apoyo={apoyo} abierta={guiado || numeroReto > 0} />}
              </GlosarioActual>
            )}
            {visible === 'laboratorio' && laboratorio && (
              <LaboratorioFase
                key={propio || despejes ? reto.clave : fase.clave}
                laboratorio={laboratorio}
                despejes={despejes}
                guiado={guiado}
                hechas={predichas[claveLab] ?? []}
                onHechas={(h) => anotarPredichas(claveLab, h)}
                despejadas={predichas[claveDespejes]?.length ?? 0}
                onDespejadas={(n) =>
                  anotarPredichas(
                    claveDespejes,
                    Array.from({ length: n }, () => ({ acierto: true })),
                  )
                }
              />
            )}
            <div className="solo-angosto">
              {visible === 'aprende' && laboratorio && (
                <button type="button" className="boton" onClick={() => verParte('laboratorio')}>
                  Probar en el laboratorio <ArrowRight />
                </button>
              )}
              <button type="button" className="boton boton-principal" onClick={() => verParte('reto')}>
                Ir a tu reto <ArrowRight />
              </button>
            </div>
          </div>

          <div className="tarjeta columna-reto">
            <RetoCertificacion
              key={reto.clave}
              reto={reto}
              clave={claveReto}
              grafica={paquete.graficas[reto.clave]}
              resuelto={resuelto}
              intentos={intentos}
              conPausa={!libre}
              encabezado={guiado ? 'Tu reto' : 'El caso'}
              onResuelto={() => resolver(fase.clave, reto.clave)}
            />
            <nav className="reto-pie" aria-label="Avanzar">
              {anterior && (
                <button type="button" className="boton" onClick={() => ir(anterior.fase, anterior.reto)}>
                  <ArrowLeft /> Anterior
                </button>
              )}
              {siguiente && (
                <button
                  type="button"
                  className={`boton ${guiado && !resuelto ? '' : 'boton-principal'}`}
                  disabled={!puedeSeguir}
                  aria-describedby={puedeSeguir ? undefined : 'por-que-no'}
                  onClick={() => ir(siguiente.fase, siguiente.reto)}
                >
                  {faseSiguiente ? `Ir a la fase ${numeroFase + 2}: ${faseSiguiente.etiqueta}` : 'Siguiente reto'}{' '}
                  <ArrowRight />
                </button>
              )}
            </nav>
            {siguiente && !puedeSeguir && (
              <p id="por-que-no" className="nota">
                Resuelve este reto para {faseSiguiente ? 'abrir la fase siguiente' : 'pasar al siguiente'}.
              </p>
            )}
            {siguiente && libre && !resuelto && (
              <p className="nota">
                Solo tú puedes avanzar sin resolver: el estudiante tiene este botón bloqueado hasta acertar.
              </p>
            )}
          </div>
        </div>
      </div>
      {guiado && enUltimo && (terminada || libre) && (
        <>
          {terminada && curiosidad}
          {paquete.cierre && <DiloConTusPalabras consigna={paquete.cierre} claveLocal={claveDe('cierre')} />}
        </>
      )}
      {practica && (libre || fase.retos.every((r) => estados[r.clave] === 'resuelto')) && (
        <PracticaMas
          key={fase.clave}
          titulo={fase.etiqueta}
          nota="Es opcional y no cambia tu avance ni tus XP. Los números son distintos cada vez."
          generadores={practica}
        />
      )}
      {practicaReto && puedeSeguir && (
        <PracticaMas
          key={reto.clave}
          titulo={reto.titulo}
          nota={`Opcional: ${EJERCICIOS_PRACTICA} ejercicios como los de este reto, con otros números. No cambian tu avance ni tus XP.${libre ? ' El estudiante los ve al resolver el reto.' : ''}`}
          generadores={practicaReto}
          total={EJERCICIOS_PRACTICA}
        />
      )}
      <Calculadora flotante conPasar />
    </section>
  );
}
