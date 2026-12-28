import { Footprints } from 'lucide-react';
import { useMemo, useState, type PointerEvent } from 'react';
import { dinero } from '../../../../content/formato.ts';
import type { Barra, Laboratorio, Medidor, Valores } from '../../../../content/tipos.ts';
import { Texto } from '../Texto.tsx';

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
                {p.nombre}: <strong>{dinero(p.valor)}</strong>
              </span>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}

const MARGEN = 14;

/** Rectángulo a escala. Con `onMover`, se arrastra la esquina; con `recorrible`, se da la vuelta lado por lado. */
export function Rectangulo({
  largo,
  ancho,
  onMover,
  recorrible = false,
}: {
  largo: number;
  ancho: number;
  onMover?: (largo: number, ancho: number) => void;
  recorrible?: boolean;
}) {
  const [lados, setLados] = useState(0);
  const medidas = [largo, ancho, largo, ancho].slice(0, lados);
  const vertices = [
    [0, 0],
    [largo, 0],
    [largo, ancho],
    [0, ancho],
    [0, 0],
  ] as const;
  function mover(e: PointerEvent<SVGCircleElement>) {
    if (!onMover || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const caja = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
    if (!caja) return;
    const escala = (100 + 2 * MARGEN) / caja.width;
    onMover((e.clientX - caja.left) * escala - MARGEN, (e.clientY - caja.top) * escala - MARGEN);
  }
  const figura = (
    <svg
      className="rectangulo"
      viewBox={`${-MARGEN} ${-MARGEN} ${100 + 2 * MARGEN} ${100 + 2 * MARGEN}`}
      role="img"
      aria-label={`Terreno de ${largo} m de largo y ${ancho} m de ancho`}
    >
      <rect width={largo} height={ancho} className="rectangulo-area" />
      {lados > 0 && <polyline points={vertices.slice(0, lados + 1).join(' ')} className="rectangulo-lados" />}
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
  if (!recorrible) return figura;
  return (
    <>
      {figura}
      <div className="acciones recorrido-perimetro">
        <button type="button" className="boton" onClick={() => setLados((n) => (n === 4 ? 0 : n + 1))}>
          <Footprints /> {lados === 0 ? 'Recorrer el perímetro' : lados === 4 ? 'Borrar el recorrido' : 'Otro lado'}
        </button>
        <span role="status">
          {lados > 0 && (
            <>
              {medidas.join(' + ')}
              {lados > 1 && ` = ${medidas.reduce((a, b) => a + b)}`} m{lados === 4 && ': la vuelta completa'}
            </>
          )}
        </span>
      </div>
    </>
  );
}

/** Cada condición con su meta: cuánto lleva y cuánto falta. */
export function Medidores({ medidores }: { medidores: readonly Medidor[] }) {
  return (
    <ul className="medidores" aria-label="Condiciones">
      {medidores.map((m) => {
        const falta = m.meta - m.valor;
        const cumple = Math.abs(falta) < 1e-6;
        const escribir = (x: number) => x.toLocaleString('es-PE', { maximumFractionDigits: 2, useGrouping: false });
        return (
          <li key={m.etiqueta} className={cumple ? 'medidor-cumple' : undefined}>
            <span>
              <Texto>{m.etiqueta}</Texto>
            </span>
            <strong>
              {escribir(m.valor)} de {escribir(m.meta)}
              {cumple ? ' ✓' : falta > 0 ? ` · faltan ${escribir(falta)}` : ` · sobran ${escribir(-falta)}`}
            </strong>
          </li>
        );
      })}
    </ul>
  );
}
