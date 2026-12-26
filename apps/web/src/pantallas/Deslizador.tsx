import type { Parametro } from '../../../../content/tipos.ts';
import { Texto } from '../Texto.tsx';

export function Deslizador({
  parametro: p,
  valor,
  onCambiar,
}: {
  parametro: Parametro;
  valor: number;
  onCambiar: (valor: number) => void;
}) {
  const id = `lab-${p.clave}`;
  const numero = valor.toFixed(p.decimales ?? 0);
  return (
    <div>
      <label className="etiqueta" htmlFor={id}>
        {/* Un símbolo que ya trae su valor («x=2») se separa con dos puntos. */}
        {p.nombre} <Texto>{p.simbolo.includes('=') ? `$${p.simbolo}$: $${numero}$` : `$${p.simbolo}=${numero}$`}</Texto>
      </label>
      <input
        id={id}
        className="deslizador"
        type="range"
        min={p.minimo}
        max={p.maximo}
        step={p.paso}
        value={valor}
        onChange={(e) => onCambiar(Number(e.target.value))}
      />
    </div>
  );
}
