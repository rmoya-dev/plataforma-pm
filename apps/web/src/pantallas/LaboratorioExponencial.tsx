import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import type { Curva, Laboratorio } from '../../../../content/tipos.ts';
import { Formula } from '../Formula.tsx';
import { Grafica, type Tirador } from '../Grafica.tsx';
import { Texto } from '../Texto.tsx';

const A = { min: 0.2, max: 3, paso: 0.05, inicial: 2 };
const K = { min: -4, max: 6, paso: 1, inicial: 0 };

function ajustar(valor: number, { min, max, paso }: typeof A): number {
  return Number(Math.min(max, Math.max(min, Math.round(valor / paso) * paso)).toFixed(2));
}

/** El estudiante mueve la base (y el desplazamiento), en la gráfica o con el deslizador, y ve cómo cambia la curva. */
export function LaboratorioExponencial({ tipo }: { tipo: Laboratorio }) {
  const conK = tipo === 'desplazamiento';
  const [a, setA] = useState(A.inicial);
  const [k, setK] = useState(K.inicial);
  const ventana: Pick<Curva, 'x' | 'y'> = { x: [-4, 4], y: conK ? [-6, 10] : [-1, 9] };
  const curva: Curva = { c: 1, b: a, k, ...ventana };
  const cambio = a !== A.inicial || k !== K.inicial;
  const suma = k === 0 ? '' : `${k > 0 ? '+' : '-'}\\htmlClass{valor-k}{${Math.abs(k)}}`;

  // El punto está en x = 1, donde la altura sobre la asíntota es justo la base.
  const tiradores: Tirador[] = [{ x: 1, y: a + k, clase: 'tirador-curva', onMover: (y) => setA(ajustar(y - k, A)) }];
  if (conK) tiradores.push({ x: 3.4, y: k, clase: 'tirador-asintota', onMover: (y) => setK(ajustar(y, K)) });

  return (
    <section className="laboratorio" aria-label="Laboratorio">
      <h4>Laboratorio: {conK ? 'sube y baja la curva' : 'mueve la base'}</h4>
      <p className="nota nota-junta">
        {conK ? 'Arrastra el punto o la línea punteada, o usa los controles.' : 'Arrastra el punto o usa el control.'}
      </p>
      <Grafica
        curva={curva}
        referencia={{ c: 1, b: A.inicial, k: K.inicial, ...ventana }}
        tiradores={tiradores}
        descripcion={`Gráfica de base ${a.toFixed(2)} con asíntota en y = ${k}`}
      />
      <ul className="leyenda">
        <li className="leyenda-curva">Tu curva</li>
        <li className="leyenda-inicial">Curva inicial</li>
        <li className="leyenda-asintota">Asíntota</li>
      </ul>
      <Formula bloque tex={`f(x)=\\htmlClass{valor-base}{${a.toFixed(2)}}^{x}${suma}`} />
      <p className="lectura" aria-live="polite">
        <Texto>
          {a === 1
            ? 'Queda una recta horizontal. Ya no es una exponencial.'
            : `La función ${a > 1 ? 'crece' : 'decrece'}. Asíntota $y=${k}$${conK ? `, rango $(${k},+\\infty)$` : ''}.`}
        </Texto>
      </p>
      <label className="etiqueta" htmlFor={`lab-a-${tipo}`}>
        Base <Texto>{`$a=${a.toFixed(2)}$`}</Texto>
      </label>
      <input
        id={`lab-a-${tipo}`}
        className="deslizador"
        type="range"
        min={A.min}
        max={A.max}
        step={A.paso}
        value={a}
        onChange={(e) => setA(Number(e.target.value))}
      />
      {conK && (
        <>
          <label className="etiqueta" htmlFor="lab-k">
            Desplazamiento <Texto>{`$k=${k}$`}</Texto>
          </label>
          <input
            id="lab-k"
            className="deslizador deslizador-k"
            type="range"
            min={K.min}
            max={K.max}
            step={K.paso}
            value={k}
            onChange={(e) => setK(Number(e.target.value))}
          />
        </>
      )}
      <button
        type="button"
        className="boton"
        disabled={!cambio}
        onClick={() => {
          setA(A.inicial);
          setK(K.inicial);
        }}
      >
        <RotateCcw /> Reiniciar gráfica
      </button>
    </section>
  );
}
