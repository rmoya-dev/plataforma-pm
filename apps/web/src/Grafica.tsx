import type { Board } from 'jsxgraph';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { useApariencia } from './apariencia.ts';
import { numero } from '../../../content/formato.ts';
import { alturaDe, type Dibujo, type Tirador, type Trazo } from '../../../content/tipos.ts';

const COLORES = ['--acento', '--trazo-2', '--trazo-3'] as const;

/** Borde izquierdo con lugar para los números del eje vertical, también en un celular angosto. */
function bordeIzquierdo(x0: number, x1: number, y0: number, y1: number): number {
  const cifras = Math.max(3, String(Math.trunc(Math.max(Math.abs(y0), Math.abs(y1)))).length);
  const parte = 0.06 + 0.035 * cifras;
  return x1 > 0 ? Math.min(x0, (-parte * x1) / (1 - parte)) : x0;
}

/**
 * Funciones, rectas punteadas y puntos. La cantidad de cada uno no cambia mientras se ve.
 * `inicial` deja una curva tenue para comparar. Los tiradores son para el dedo o el mouse:
 * quien use teclado o lector de pantalla tiene los deslizadores del laboratorio.
 */
export function Grafica({
  dibujo,
  descripcion,
  inicial = [],
  tiradores = [],
  onArrastrar,
}: {
  dibujo: Dibujo;
  descripcion: string;
  inicial?: readonly Trazo[];
  tiradores?: readonly Tirador[];
  onArrastrar?: (tirador: number, x: number, y: number) => void;
}) {
  const caja = useRef<HTMLDivElement>(null);
  const actual = useRef(dibujo);
  const comparar = useRef(inicial);
  const tablero = useRef<Board | null>(null);
  const [error, setError] = useState(false);
  const apariencia = useApariencia();
  const [x0, x1] = dibujo.x;
  const [y0, y1] = dibujo.y;
  const izquierda = bordeIzquierdo(x0, x1, y0, y1);
  const { desdeCero = false } = dibujo;
  const inicio = desdeCero ? 0 : izquierda;

  useEffect(() => {
    let vivo = true;
    let quitar = () => {};
    // La librería de gráficas pesa: se descarga solo cuando hace falta.
    import('jsxgraph').then(
      ({ default: JXG }) => {
        const nodo = caja.current;
        if (!vivo || !nodo) return;
        const estilo = getComputedStyle(document.documentElement);
        const color = (n: string) => estilo.getPropertyValue(n).trim();
        const eje = {
          strokeColor: color('--tinta-suave'),
          highlight: false,
          ticks: {
            strokeColor: color('--borde'),
            label: { strokeColor: color('--tinta-suave'), highlight: false, ...(desdeCero ? { fontSize: 14 } : {}) },
            // No hay horas ni soles negativos: esos números del eje no se escriben.
            ...(desdeCero
              ? {
                  minorTicks: 0,
                  generateLabelText(tick: { usrCoords: number[] }, cero: { usrCoords: number[] }) {
                    const [dx, dy] = [1, 2].map((i) => (tick.usrCoords[i] ?? 0) - (cero.usrCoords[i] ?? 0));
                    const v = Math.abs(dx ?? 0) > Math.abs(dy ?? 0) ? (dx ?? 0) : (dy ?? 0);
                    return v < 0 ? '' : numero(Number(v.toFixed(6)));
                  },
                }
              : {}),
          },
        };
        const b = JXG.JSXGraph.initBoard(nodo, {
          boundingbox: [izquierda, y1, x1, y0],
          axis: true,
          showCopyright: false,
          showNavigation: false,
          keepAspectRatio: false,
          pan: { enabled: false },
          zoom: { wheel: false },
          defaultAxes: { x: eje, y: eje },
        });
        // «functiongraph» compila texto con eval, y la seguridad del sitio (public/_headers) lo bloquea.
        const curva = (f: (x: number) => number, estilo: Record<string, unknown>) =>
          b.create('curve', [(x: number) => x, f, inicio, x1], estilo);
        for (const trazo of comparar.current)
          curva((x) => alturaDe(trazo, x), {
            strokeColor: color('--tinta-suave'),
            strokeOpacity: 0.55,
            strokeWidth: 2,
            dash: 1,
            highlight: false,
          });
        actual.current.trazos.forEach((_, i) => {
          curva(
            (x) => {
              const trazo = actual.current.trazos[i];
              return trazo ? alturaDe(trazo, x) : NaN;
            },
            { strokeColor: color(COLORES[i] ?? '--acento'), strokeWidth: 3, highlight: false },
          );
        });
        (actual.current.guias ?? []).forEach((_, i) => {
          const extremo = (n: 0 | 1) => {
            const en = (eje: 'x' | 'y') => {
              const guia = actual.current.guias?.[i];
              if (!guia) return NaN;
              if ('y' in guia) return eje === 'y' ? guia.y : n;
              return eje === 'x' ? guia.x : n;
            };
            return [() => en('x'), () => en('y')];
          };
          b.create('line', [extremo(0), extremo(1)], {
            strokeColor: color('--asintota'),
            strokeWidth: 2,
            dash: 2,
            highlight: false,
            fixed: true,
            point1: { visible: false },
            point2: { visible: false },
          });
        });
        (actual.current.puntos ?? []).forEach((_, i) => {
          b.create(
            'point',
            [() => actual.current.puntos?.[i]?.[0] ?? NaN, () => actual.current.puntos?.[i]?.[1] ?? NaN],
            {
              name: '',
              size: 4,
              fillColor: color('--acento'),
              strokeColor: color('--superficie'),
              highlight: false,
            },
          );
        });
        tablero.current = b;
        quitar = () => {
          tablero.current = null;
          JXG.JSXGraph.freeBoard(b);
        };
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
      quitar();
    };
    // Los colores se leen al crear la gráfica: al cambiar entre claro y oscuro se crea de nuevo.
  }, [izquierda, inicio, desdeCero, x1, y0, y1, apariencia]);

  useEffect(() => {
    actual.current = dibujo;
    tablero.current?.update();
  }, [dibujo]);

  if (error)
    return (
      <p className="nota" role="status">
        No se pudo cargar la gráfica. Revisa tu conexión; puedes continuar con el reto.
      </p>
    );
  const nombres = dibujo.trazos.map((t) => t.nombre ?? (inicial.length > 0 ? 'Tu gráfica' : null));
  const conLeyenda = nombres.some(Boolean) || dibujo.nombreGuia;
  return (
    <figure className="grafica-marco">
      <div className="grafica">
        <div role="img" aria-label={descripcion}>
          <div ref={caja} className="grafica-lienzo" inert />
        </div>
        {desdeCero && dibujo.ejes && (
          <>
            <span className="eje eje-y" style={{ left: `${(100 * -izquierda) / (x1 - izquierda)}%` }}>
              {dibujo.ejes.y}
            </span>
            <span className="eje eje-x" style={{ bottom: `${(100 * -y0) / (y1 - y0)}%` }}>
              {dibujo.ejes.x}
            </span>
          </>
        )}
        {tiradores.map((t, i) => (
          <PuntoArrastrable
            key={i}
            tirador={t}
            ventana={[izquierda, x1, y0, y1]}
            onMover={(x, y) => onArrastrar?.(i, x, y)}
          />
        ))}
      </div>
      {(conLeyenda || (dibujo.ejes && !desdeCero)) && (
        <figcaption>
          {conLeyenda && (
            <ul className="leyenda">
              {nombres.map(
                (n, i) =>
                  n && (
                    <li key={n} style={{ '--trazo': `var(${COLORES[i] ?? '--acento'})` } as CSSProperties}>
                      {n}
                    </li>
                  ),
              )}
              {inicial.length > 0 && <li className="leyenda-inicial">Antes del cambio</li>}
              {dibujo.nombreGuia && <li className="leyenda-asintota">{dibujo.nombreGuia}</li>}
            </ul>
          )}
          {dibujo.ejes && !desdeCero && (
            <p className="nota">
              Horizontal: {dibujo.ejes.x}. Vertical: {dibujo.ejes.y}.
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}

const entre = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Solo el punto captura el dedo; el resto de la gráfica deja desplazar la página. */
function PuntoArrastrable({
  tirador: t,
  ventana: [x0, x1, y0, y1],
  onMover,
}: {
  tirador: Tirador;
  ventana: readonly [number, number, number, number];
  onMover: (x: number, y: number) => void;
}) {
  const [moviendo, setMoviendo] = useState(false);

  function mover(e: PointerEvent<HTMLDivElement>) {
    const marco = e.currentTarget.parentElement?.getBoundingClientRect();
    if (!moviendo || !marco) return;
    onMover(
      x0 + ((e.clientX - marco.left) / marco.width) * (x1 - x0),
      y1 - ((e.clientY - marco.top) / marco.height) * (y1 - y0),
    );
  }

  return (
    <div
      className={`tirador tirador-${t.eje} ${t.guia ? 'tirador-guia' : ''} ${t.marca ? `tirador-${t.marca}` : ''}`}
      aria-hidden="true"
      // Si el punto sale de la ventana, espera en el borde para poder traerlo de vuelta.
      style={{
        left: `${entre((t.x - x0) / (x1 - x0), 0, 1) * 100}%`,
        top: `${entre((y1 - t.y) / (y1 - y0), 0, 1) * 100}%`,
      }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setMoviendo(true);
      }}
      onPointerMove={mover}
      onPointerUp={() => setMoviendo(false)}
      onPointerCancel={() => setMoviendo(false)}
    />
  );
}
