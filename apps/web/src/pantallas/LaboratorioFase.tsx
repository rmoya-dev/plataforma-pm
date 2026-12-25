import { useMemo, useState } from 'react';
import type { Laboratorio, Medidor, Valores } from '../../../../content/tipos.ts';
import { Grafica } from '../Grafica.tsx';
import { Texto } from '../Texto.tsx';

/** El estudiante mueve los parámetros y ve cómo cambian la gráfica, los medidores y la lectura. */
export function LaboratorioFase({ laboratorio }: { laboratorio: Laboratorio }) {
  const { parametros } = laboratorio;
  const [valores, setValores] = useState<Valores>(() =>
    Object.fromEntries(parametros.map((p) => [p.clave, p.inicial])),
  );
  const dibujo = useMemo(() => laboratorio.dibujo?.(valores), [laboratorio, valores]);
  const medidores = laboratorio.medidores?.(valores);

  return (
    <section className="laboratorio" aria-label="Laboratorio">
      <h4>Laboratorio: {laboratorio.titulo}</h4>
      {dibujo && <Grafica dibujo={dibujo} descripcion={`Gráfica del laboratorio: ${laboratorio.titulo}`} />}
      {parametros.map((p) => {
        const valor = valores[p.clave] ?? p.inicial;
        const id = `lab-${p.clave}`;
        return (
          <div key={p.clave}>
            <label className="etiqueta" htmlFor={id}>
              {p.nombre} <Texto>{`$${p.simbolo}=${valor.toFixed(p.decimales ?? 0)}$`}</Texto>
            </label>
            <input
              id={id}
              className="deslizador"
              type="range"
              min={p.minimo}
              max={p.maximo}
              step={p.paso}
              value={valor}
              onChange={(e) => {
                const nuevo = Number(e.target.value);
                setValores((v) => ({ ...v, [p.clave]: nuevo }));
              }}
            />
          </div>
        );
      })}
      {medidores && <Medidores medidores={medidores} />}
      <p className="lectura" aria-live="polite">
        <Texto>{laboratorio.lectura(valores)}</Texto>
      </p>
    </section>
  );
}

function Medidores({ medidores }: { medidores: readonly Medidor[] }) {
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
