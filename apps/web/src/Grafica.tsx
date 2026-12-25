import type { Board } from 'jsxgraph';
import { useEffect, useRef, useState } from 'react';
import { valorEn, type Dibujo } from '../../../content/tipos.ts';

const COLORES = ['--acento', '--trazo-2', '--trazo-3'] as const;

/** Borde izquierdo con lugar para los números del eje vertical, también en un celular angosto. */
function bordeIzquierdo(x0: number, x1: number, y0: number, y1: number): number {
  const cifras = Math.max(3, String(Math.trunc(Math.max(Math.abs(y0), Math.abs(y1)))).length);
  const parte = 0.06 + 0.035 * cifras;
  return x1 > 0 ? Math.min(x0, (-parte * x1) / (1 - parte)) : x0;
}

/** Funciones, rectas punteadas de referencia y puntos. La cantidad de cada uno no cambia mientras se ve. */
export function Grafica({ dibujo, descripcion }: { dibujo: Dibujo; descripcion: string }) {
  const caja = useRef<HTMLDivElement>(null);
  const actual = useRef(dibujo);
  const tablero = useRef<Board | null>(null);
  const [error, setError] = useState(false);
  const [x0, x1] = dibujo.x;
  const [y0, y1] = dibujo.y;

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
          boundingbox: [bordeIzquierdo(x0, x1, y0, y1), y1, x1, y0],
          axis: true,
          showCopyright: false,
          showNavigation: false,
          keepAspectRatio: false,
          pan: { enabled: false },
          zoom: { wheel: false },
          defaultAxes: { x: eje, y: eje },
        });
        actual.current.trazos.forEach((_, i) => {
          b.create(
            'functiongraph',
            [
              (x: number) => {
                const trazo = actual.current.trazos[i];
                return trazo ? valorEn(trazo.funcion, x) : NaN;
              },
              x0,
              x1,
            ],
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
            strokeColor: color('--error'),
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
  }, [x0, x1, y0, y1]);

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
  const conNombre = dibujo.trazos.filter((t) => t.nombre);
  return (
    <figure className="grafica-marco">
      <div className="grafica" role="img" aria-label={descripcion}>
        <div ref={caja} className="grafica-lienzo" inert />
      </div>
      {(conNombre.length > 0 || dibujo.ejes) && (
        <figcaption className="nota">
          {conNombre.map((t, i) => (
            <span key={t.nombre} className="leyenda">
              <span className="leyenda-color" style={{ background: `var(${COLORES[i] ?? '--acento'})` }} />
              {t.nombre}
            </span>
          ))}
          {dibujo.ejes && (
            <span className="leyenda">
              Horizontal: {dibujo.ejes.x}. Vertical: {dibujo.ejes.y}.
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
