import { RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ajustarParametro, trazosQueCambian, valoresIniciales } from '../../../../content/tipos.ts';
import type { Laboratorio, Medidor, Valores } from '../../../../content/tipos.ts';
import { Formula } from '../Formula.tsx';
import { Grafica } from '../Grafica.tsx';
import { Texto } from '../Texto.tsx';

/** El estudiante mueve los parámetros y ve cómo cambian la gráfica, los medidores y la lectura. */
export function LaboratorioFase({ laboratorio }: { laboratorio: Laboratorio }) {
  const { parametros } = laboratorio;
  const [valores, setValores] = useState<Valores>(() => valoresIniciales(laboratorio));
  const inicial = useMemo(() => trazosQueCambian(laboratorio), [laboratorio]);
  const dibujo = useMemo(() => laboratorio.dibujo?.(valores), [laboratorio, valores]);
  const medidores = laboratorio.medidores?.(valores);
  const tiradores = laboratorio.tiradores?.(valores) ?? [];
  const cambio = parametros.some((p) => valores[p.clave] !== p.inicial);

  function arrastrar(i: number, x: number, y: number) {
    const nuevos = tiradores[i]?.mover(x, y);
    if (nuevos) setValores((v) => ({ ...v, ...ajustarParametro(parametros, nuevos) }));
  }

  return (
    <section className="laboratorio" aria-label="Laboratorio">
      <h4>Laboratorio: {laboratorio.titulo}</h4>
      {tiradores.length > 0 && (
        <p className="nota nota-junta">
          {tiradores.length > 1 ? 'Arrastra los puntos' : 'Arrastra el punto'} o usa los controles.
        </p>
      )}
      {dibujo && (
        <Grafica
          dibujo={dibujo}
          inicial={inicial}
          tiradores={tiradores}
          onArrastrar={arrastrar}
          descripcion={`Gráfica del laboratorio: ${laboratorio.titulo}`}
        />
      )}
      {laboratorio.formula && <Formula bloque tex={laboratorio.formula(valores)} />}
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
      <button
        type="button"
        className="boton"
        disabled={!cambio}
        onClick={() => setValores(valoresIniciales(laboratorio))}
      >
        <RotateCcw /> {dibujo ? 'Reiniciar gráfica' : 'Reiniciar valores'}
      </button>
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
