import type { Board } from 'jsxgraph';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { valorEn, type Curva } from '../../../content/tipos.ts';

/** Punto que se arrastra sobre la gráfica. Avisa la nueva posición en coordenadas de la gráfica. */
export interface Tirador {
  x: number;
  y: number;
  clase: 'tirador-curva' | 'tirador-asintota';
  onMover: (y: number) => void;
}

/**
 * Curva exponencial con su asíntota punteada y el punto donde corta al eje y.
 * `referencia` deja una curva tenue para comparar. Los tiradores son para el dedo o el mouse:
 * quien use teclado o lector de pantalla tiene los deslizadores del laboratorio.
 */
export function Grafica({
  curva,
  descripcion,
  referencia,
  tiradores = [],
}: {
  curva: Curva;
  descripcion: string;
  referencia?: Curva;
  tiradores?: readonly Tirador[];
}) {
  const caja = useRef<HTMLDivElement>(null);
  const actual = useRef(curva);
  const inicial = useRef(referencia);
  const tablero = useRef<Board | null>(null);
  const [error, setError] = useState(false);
  const [x0, x1] = curva.x;
  const [y0, y1] = curva.y;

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
          ticks: { strokeColor: color('--borde'), label: { strokeColor: color('--tinta-suave'), highlight: false } },
        };
        const b = JXG.JSXGraph.initBoard(nodo, {
          boundingbox: [x0, y1, x1, y0],
          axis: true,
          showCopyright: false,
          showNavigation: false,
          keepAspectRatio: false,
          pan: { enabled: false },
          zoom: { wheel: false },
          defaultAxes: { x: eje, y: eje },
        });
        const comparar = inicial.current;
        if (comparar)
          b.create('functiongraph', [(x: number) => valorEn(comparar, x), x0, x1], {
            strokeColor: color('--tinta-suave'),
            strokeOpacity: 0.55,
            strokeWidth: 2,
            dash: 1,
            highlight: false,
          });
        b.create('functiongraph', [(x: number) => valorEn(actual.current, x), x0, x1], {
          strokeColor: color('--acento'),
          strokeWidth: 3,
          highlight: false,
        });
        const k = () => actual.current.k;
        b.create(
          'line',
          [
            [0, k],
            [1, k],
          ],
          {
            strokeColor: color('--asintota'),
            strokeWidth: 2,
            dash: 2,
            highlight: false,
            fixed: true,
            point1: { visible: false },
            point2: { visible: false },
          },
        );
        b.create('point', [0, () => valorEn(actual.current, 0)], {
          name: '',
          size: 4,
          fillColor: color('--acento'),
          strokeColor: color('--superficie'),
          highlight: false,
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
  }, [x0, x1, y0, y1]);

  useEffect(() => {
    actual.current = curva;
    tablero.current?.update();
  }, [curva]);

  if (error)
    return (
      <p className="nota" role="status">
        No se pudo cargar la gráfica. Revisa tu conexión; puedes continuar con el reto.
      </p>
    );
  return (
    <div className="grafica">
      <div role="img" aria-label={descripcion}>
        <div ref={caja} className="grafica-lienzo" inert />
      </div>
      {tiradores.map((t) => (
        <PuntoArrastrable key={t.clase} tirador={t} curva={curva} />
      ))}
    </div>
  );
}

/** Solo el punto captura el dedo; el resto de la gráfica deja desplazar la página. */
function PuntoArrastrable({ tirador: t, curva }: { tirador: Tirador; curva: Curva }) {
  const [x0, x1] = curva.x;
  const [y0, y1] = curva.y;
  const [moviendo, setMoviendo] = useState(false);

  function mover(e: PointerEvent<HTMLDivElement>) {
    const marco = e.currentTarget.parentElement?.getBoundingClientRect();
    if (moviendo && marco) t.onMover(y1 - ((e.clientY - marco.top) / marco.height) * (y1 - y0));
  }

  return (
    <div
      className={`tirador ${t.clase}`}
      aria-hidden="true"
      style={{ left: `${((t.x - x0) / (x1 - x0)) * 100}%`, top: `${((y1 - t.y) / (y1 - y0)) * 100}%` }}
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
