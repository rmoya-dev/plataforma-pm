import type { Board } from 'jsxgraph';
import { useEffect, useRef, useState } from 'react';
import { valorEn, type Curva } from '../../../content/tipos.ts';

/** Curva exponencial con su asíntota punteada y el punto donde corta al eje y. */
export function Grafica({ curva, descripcion }: { curva: Curva; descripcion: string }) {
  const caja = useRef<HTMLDivElement>(null);
  const actual = useRef(curva);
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
            strokeColor: color('--error'),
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
    <div className="grafica" role="img" aria-label={descripcion}>
      <div ref={caja} className="grafica-lienzo" inert />
    </div>
  );
}
