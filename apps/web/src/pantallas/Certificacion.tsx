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
  Compass,
  Lightbulb,
  Lock,
  Scale,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { PaqueteCertificacion, Teoria } from '../../../../content/tipos.ts';
import { certificacionDeTema, guardarLocal, leerLocal, sincronizar, type Guardado } from '../certificaciones.ts';
import type { Tema } from '../temas.ts';
import { Texto } from '../Texto.tsx';
import { Constancias } from './Constancias.tsx';
import { LaboratorioFase } from './LaboratorioFase.tsx';
import { RetoCertificacion } from './RetoCertificacion.tsx';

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
        <p className="tarjeta error" role="alert">
          No pudimos cargar la certificación. Revisa tu conexión y vuelve a abrirla.
        </p>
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

type EstadoGuardado = 'guardando' | 'guardado' | 'pendiente';

function Recorrido({ paquete, guardado }: { paquete: PaqueteCertificacion; guardado: Guardado | null }) {
  const { contenido, respuestas } = paquete;
  const [avance, setAvance] = useState<Avance>(() => (guardado ? leerLocal(guardado, contenido) : {}));
  const [estado, setEstado] = useState<EstadoGuardado>('guardando');
  const [aviso, setAviso] = useState<string | null>(null);
  const libre = guardado === null;
  const abierta = (a: Avance, fase: string) => libre || faseDesbloqueada(contenido, a, fase);
  const pendiente = (a: Avance) =>
    contenido.fases.find((f) => f.retos.some((r) => estadosDeRetos(f, a)[r.clave] === 'activo')) ?? contenido.fases[0];

  const [elegida, setElegida] = useState<{ fase: string; reto: string | null } | null>(null);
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
  const laboratorio = paquete.laboratorios[fase.clave];
  const teoria = paquete.teoria[fase.clave];
  const resuelto = estados[reto.clave] === 'resuelto';
  const orden = contenido.fases.flatMap((f) => f.retos.map((r) => ({ fase: f.clave, reto: r.clave })));
  const siguiente = orden[orden.findIndex((o) => o.reto === reto.clave) + 1];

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

  function ir(claveFase: string, clave: string | null) {
    setElegida({ fase: claveFase, reto: clave });
    setAviso(null);
  }

  return (
    <section className="recorrido" aria-labelledby="titulo-certificacion">
      <div className="portada">
        <p className="portada-antetitulo">Certificación</p>
        <h2 id="titulo-certificacion">{contenido.titulo}</h2>
        <p>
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

      <div className="columnas">
        <div className="tarjeta columna-fija">
          <h3>{fase.subtitulo}</h3>
          {teoria && <TeoriaBreve key={`teoria-${fase.clave}`} teoria={teoria} />}
          {laboratorio && <LaboratorioFase key={fase.clave} laboratorio={laboratorio} />}
        </div>

        <div className="tarjeta" ref={zonaReto}>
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
          <RetoCertificacion
            key={reto.clave}
            reto={reto}
            clave={claveReto}
            grafica={paquete.graficas[reto.clave]}
            resuelto={resuelto}
            onResuelto={() => resolver(fase.clave, reto.clave)}
          />
          {siguiente && (resuelto || libre) && (
            <button
              type="button"
              className="boton boton-principal boton-ancho"
              onClick={() => {
                ir(siguiente.fase, siguiente.reto);
                // Dentro de la fase va directo al reto; al cambiar de fase, primero la teoría y el laboratorio.
                if (siguiente.fase === fase.clave) zonaReto.current?.scrollIntoView({ block: 'start' });
                else window.scrollTo({ top: 0 });
              }}
            >
              Siguiente reto <ArrowRight />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function TeoriaBreve({ teoria }: { teoria: Teoria }) {
  return (
    <details className="teoria">
      <summary>
        <BookOpen /> <span className="lista-titulo">Teoría: {teoria.titulo}</span>
      </summary>
      {teoria.parrafos.map((p) => (
        <p key={p}>
          <Texto>{p}</Texto>
        </p>
      ))}
      <ul>
        {teoria.puntos.map((p) => (
          <li key={p}>
            <Texto>{p}</Texto>
          </li>
        ))}
      </ul>
      <p className="aviso idea">
        <Lightbulb /> <strong>Idea clave:</strong> <Texto>{teoria.idea}</Texto>
      </p>
    </details>
  );
}
