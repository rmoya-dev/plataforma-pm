import { RotateCcw, SlidersHorizontal, Target } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ajustarParametro, trazosQueCambian, valoresIniciales } from '../../../../content/tipos.ts';
import type { Laboratorio, Medidor, Valores } from '../../../../content/tipos.ts';
import { Formula } from '../Formula.tsx';
import { Grafica } from '../Grafica.tsx';
import { Texto } from '../Texto.tsx';
import { Deslizador } from './Deslizador.tsx';
import { PrediccionFase } from './PrediccionFase.tsx';

/** Laboratorio de una fase. Donde la curva cambia, también se puede predecir antes de verla. */
export function LaboratorioFase({ laboratorio }: { laboratorio: Laboratorio }) {
  const [predecir, setPredecir] = useState(false);
  return (
    <section className="laboratorio" aria-label="Laboratorio">
      <h4>Laboratorio: {laboratorio.titulo}</h4>
      {laboratorio.predicciones && (
        <div className="modos" role="group" aria-label="Forma de trabajo">
          <button type="button" aria-pressed={!predecir} onClick={() => setPredecir(false)}>
            <SlidersHorizontal /> Explora
          </button>
          <button type="button" aria-pressed={predecir} onClick={() => setPredecir(true)}>
            <Target /> Predice
          </button>
        </div>
      )}
      {predecir ? <PrediccionFase laboratorio={laboratorio} /> : <Explorar laboratorio={laboratorio} />}
    </section>
  );
}

/** El estudiante mueve los parámetros y ve cómo cambian la gráfica, los medidores y la lectura. */
function Explorar({ laboratorio }: { laboratorio: Laboratorio }) {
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
    <>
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
      {parametros.map((p) => (
        <Deslizador
          key={p.clave}
          parametro={p}
          valor={valores[p.clave] ?? p.inicial}
          onCambiar={(n) => setValores((v) => ({ ...v, [p.clave]: n }))}
        />
      ))}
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
    </>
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
