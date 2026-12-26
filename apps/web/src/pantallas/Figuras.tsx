import { useMemo, type PointerEvent } from 'react';
import { soles } from '../../../../content/formato.ts';
import type { Barra, Laboratorio, Valores } from '../../../../content/tipos.ts';

/** Todas las combinaciones de extremos de los controles. */
function extremos(l: Laboratorio): Valores[] {
  return l.parametros.reduce<Valores[]>(
    (v, p) => v.flatMap((x) => [p.minimo, p.maximo].map((n) => ({ ...x, [p.clave]: n }))),
    [{}],
  );
}
const largoDe = (b: Barra) => b.partes.reduce((n, p) => n + p.valor, 0);

/** Barras de dinero. La escala es fija: al mover un control, la barra crece de verdad. */
export function Barras({ laboratorio, valores }: { laboratorio: Laboratorio; valores: Valores }) {
  const tope = useMemo(
    () => Math.max(...extremos(laboratorio).flatMap((v) => laboratorio.barras?.(v).map(largoDe) ?? [])),
    [laboratorio],
  );
  return (
    <ul className="barras" aria-label="Comparación">
      {laboratorio.barras?.(valores).map((b) => (
        <li key={b.nombre}>
          <span className="barras-nombre">{b.nombre}</span>
          <span className="barras-riel" aria-hidden="true">
            {b.partes.map((p) => (
              <span
                key={p.nombre}
                className={`barras-parte barras-${p.tono}`}
                style={{ width: `${(100 * p.valor) / tope}%` }}
              />
            ))}
          </span>
          <span className="barras-leyenda">
            {b.partes.map((p) => (
              <span key={p.nombre} className={`barras-dato barras-dato-${p.tono}`}>
                {p.nombre}: <strong>{soles(p.valor)}</strong>
              </span>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}

const MARGEN = 14;

/** Rectángulo a escala. Con `onMover`, se arrastra la esquina. */
export function Rectangulo({
  largo,
  ancho,
  onMover,
}: {
  largo: number;
  ancho: number;
  onMover?: (largo: number, ancho: number) => void;
}) {
  function mover(e: PointerEvent<SVGCircleElement>) {
    if (!onMover || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const caja = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
    if (!caja) return;
    const escala = (100 + 2 * MARGEN) / caja.width;
    onMover((e.clientX - caja.left) * escala - MARGEN, (e.clientY - caja.top) * escala - MARGEN);
  }
  return (
    <svg
      className="rectangulo"
      viewBox={`${-MARGEN} ${-MARGEN} ${100 + 2 * MARGEN} ${100 + 2 * MARGEN}`}
      role="img"
      aria-label={`Terreno de ${largo} m de largo y ${ancho} m de ancho`}
    >
      <rect width={largo} height={ancho} className="rectangulo-area" />
      <text x={largo / 2} y={-3} textAnchor="middle">
        {largo} m
      </text>
      <text x={-3} y={ancho / 2} textAnchor="middle" transform={`rotate(-90 -3 ${ancho / 2})`}>
        {ancho} m
      </text>
      {onMover && (
        <>
          <circle cx={largo} cy={ancho} r={3} className="rectangulo-punto" />
          <circle
            cx={largo}
            cy={ancho}
            r={9}
            className="rectangulo-toque"
            onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
            onPointerMove={mover}
          />
        </>
      )}
    </svg>
  );
}
