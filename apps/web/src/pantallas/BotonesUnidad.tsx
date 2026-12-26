export const UNIDADES = [1, 2, 3, 4] as const;

/** Las cuatro unidades siempre a la vista, con un dato de cada una. Se muestra una a la vez. */
export function BotonesUnidad({
  valor,
  detalle,
  onElegir,
}: {
  valor: number;
  /** Lo que se ve bajo el número y lo que escucha quien usa lector de pantalla. */
  detalle: (unidad: number) => { texto: string; lectura: string; tono?: 'ok' | 'pendiente' };
  onElegir: (unidad: number) => void;
}) {
  return (
    <div className="modos botones-unidad" role="group" aria-label="Unidad">
      {UNIDADES.map((u) => {
        const { texto, lectura, tono } = detalle(u);
        return (
          <button
            key={u}
            type="button"
            aria-pressed={u === valor}
            aria-label={`Unidad ${u}, ${lectura}`}
            onClick={() => onElegir(u)}
          >
            <span>U{u}</span>
            <strong className={tono && `tono-${tono}`}>{texto}</strong>
          </button>
        );
      })}
    </div>
  );
}
