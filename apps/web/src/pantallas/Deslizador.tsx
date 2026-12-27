import { useState } from 'react';
import type { Parametro } from '../../../../content/tipos.ts';
import { Texto } from '../Texto.tsx';

export function Deslizador({
  parametro: p,
  valor,
  maximo = p.maximo,
  onCambiar,
}: {
  parametro: Parametro;
  valor: number;
  /** Límite de este momento, si depende de otro control. */
  maximo?: number;
  onCambiar: (valor: number) => void;
}) {
  const id = `lab-${p.clave}`;
  const numero = valor.toFixed(p.decimales ?? 0);
  // En cero no hay signo que leer: se recuerda el último sentido elegido.
  const [elegido, setElegido] = useState(valor < 0 ? -1 : 1);
  const signo = p.sentidos ? (valor === 0 ? elegido : Math.sign(valor)) : 1;
  return (
    <div>
      {p.sentidos && (
        <div className="modos" role="group" aria-label="Sentido del cambio">
          {([1, -1] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={signo === s}
              onClick={() => {
                setElegido(s);
                onCambiar(valor === 0 ? 0 : s * Math.abs(valor));
              }}
            >
              {s === 1 ? p.sentidos?.mas : p.sentidos?.menos}
            </button>
          ))}
        </div>
      )}
      <label className="etiqueta" htmlFor={id}>
        {p.escribir ? (
          <>
            {p.nombre}: <strong>{p.escribir(Math.abs(valor))}</strong>
          </>
        ) : (
          <>
            {/* Un símbolo que ya trae su valor («x=2») se separa con dos puntos. */}
            {p.nombre}{' '}
            <Texto>{p.simbolo.includes('=') ? `$${p.simbolo}$: $${numero}$` : `$${p.simbolo}=${numero}$`}</Texto>
          </>
        )}
      </label>
      <input
        id={id}
        className="deslizador"
        type="range"
        min={p.sentidos ? 0 : p.minimo}
        max={maximo}
        step={p.paso}
        value={p.sentidos ? Math.abs(valor) : valor}
        aria-valuetext={p.escribir?.(Math.abs(valor))}
        onChange={(e) => {
          const v = Number(e.target.value);
          onCambiar(v === 0 ? 0 : signo * v);
        }}
      />
    </div>
  );
}
