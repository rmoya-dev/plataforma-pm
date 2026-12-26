import type { ReactNode } from 'react';

/** Dos o tres opciones a la vista; una está elegida. */
export function Selector<T extends string>({
  etiqueta,
  opciones,
  valor,
  onElegir,
}: {
  etiqueta: string;
  opciones: readonly { valor: T; texto: ReactNode }[];
  valor: T;
  onElegir: (valor: T) => void;
}) {
  return (
    <div className="modos" role="group" aria-label={etiqueta}>
      {opciones.map((o) => (
        <button key={o.valor} type="button" aria-pressed={o.valor === valor} onClick={() => onElegir(o.valor)}>
          {o.texto}
        </button>
      ))}
    </div>
  );
}
