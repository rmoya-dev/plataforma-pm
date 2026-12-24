import { useState } from 'react';
import type { Curva, Laboratorio } from '../../../../content/tipos.ts';
import { Grafica } from '../Grafica.tsx';
import { Texto } from '../Texto.tsx';

/** El estudiante mueve la base (y el desplazamiento) y ve cómo cambia la curva. */
export function LaboratorioExponencial({ tipo }: { tipo: Laboratorio }) {
  const conK = tipo === 'desplazamiento';
  const [a, setA] = useState(2);
  const [k, setK] = useState(0);
  const curva: Curva = { c: 1, b: a, k, x: [-4, 4], y: conK ? [-6, 10] : [-1, 9] };
  const sinCurva = a === 1;
  const suma = k === 0 ? '' : k > 0 ? `+${k}` : `${k}`;

  return (
    <section className="laboratorio" aria-label="Laboratorio">
      <h4>Laboratorio: {conK ? 'sube y baja la curva' : 'mueve la base'}</h4>
      <Grafica curva={curva} descripcion={`Gráfica de base ${a.toFixed(2)} con asíntota en y = ${k}`} />
      <label className="etiqueta" htmlFor={`lab-a-${tipo}`}>
        Base <Texto>{`$a=${a.toFixed(2)}$`}</Texto>
      </label>
      <input
        id={`lab-a-${tipo}`}
        className="deslizador"
        type="range"
        min={0.2}
        max={3}
        step={0.05}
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
            className="deslizador"
            type="range"
            min={-4}
            max={6}
            step={1}
            value={k}
            onChange={(e) => setK(Number(e.target.value))}
          />
        </>
      )}
      <p className="lectura" aria-live="polite">
        <Texto>
          {sinCurva
            ? `$f(x)=1^{x}${suma}$: queda una recta horizontal. Ya no es una exponencial.`
            : `$f(x)=${a.toFixed(2)}^{x}${suma}$ ${a > 1 ? 'crece' : 'decrece'}. Asíntota $y=${k}$${conK ? `, rango $(${k},+\\infty)$` : ''}.`}
        </Texto>
      </p>
    </section>
  );
}
