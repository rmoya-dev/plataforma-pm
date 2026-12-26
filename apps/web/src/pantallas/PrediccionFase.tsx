import { ArrowRight, Check, MoveDown, MoveUp } from 'lucide-react';
import { useMemo, useState } from 'react';
import { num } from '../../../../content/formato.ts';
import { compararPrediccion, prepararPrediccion, type Prediccion } from '../../../../content/prediccion.ts';
import {
  ajustarParametro,
  valoresIniciales,
  type Laboratorio,
  type Tirador,
  type Valores,
} from '../../../../content/tipos.ts';
import { Formula } from '../Formula.tsx';
import { Grafica } from '../Grafica.tsx';
import { Texto } from '../Texto.tsx';
import { Deslizador } from './Deslizador.tsx';

const alInicio = (p: Prediccion | null): Valores => valoresIniciales({ parametros: p?.puntos ?? [] });

/** Predice y comprueba: el estudiante marca por dónde pasará la curva y recién después la ve. No da XP ni se guarda. */
export function PrediccionFase({ laboratorio }: { laboratorio: Laboratorio }) {
  const [caso, setCaso] = useState(0);
  const prediccion = useMemo(() => prepararPrediccion(laboratorio, caso), [laboratorio, caso]);
  const [alturas, setAlturas] = useState<Valores>(() => alInicio(prediccion));
  const [comprobado, setComprobado] = useState(false);
  if (!prediccion) return null;

  const { puntos, cambios, valores, trazo } = prediccion;
  const inicio = valoresIniciales(laboratorio);
  const resultados = compararPrediccion(prediccion, alturas);
  const cerca = resultados.filter((r) => r.cerca).length;
  const curva = trazo.nombre ? `«${trazo.nombre}»` : 'la gráfica';
  const mover = (nuevos: Valores) => setAlturas((a) => ({ ...a, ...ajustarParametro(puntos, nuevos) }));
  const tiradores: Tirador[] = puntos.map((p, i) => ({
    x: p.x,
    y: alturas[p.clave] ?? p.inicial,
    eje: 'y',
    marca: !comprobado ? 'prediccion' : resultados[i]?.cerca ? 'cerca' : 'lejos',
    mover: (_, y) => ({ [p.clave]: y }),
  }));

  function otra() {
    const siguiente = (caso + 1) % (laboratorio.predicciones?.length ?? 1);
    setCaso(siguiente);
    setAlturas(alInicio(prepararPrediccion(laboratorio, siguiente)));
    setComprobado(false);
  }

  return (
    <>
      <ul className="cambios" aria-label="Qué cambia">
        {cambios.map((p) => {
          const escribir = (v: Valores) => `$${p.simbolo}=${num(v[p.clave] ?? p.inicial, p.decimales)}$`;
          return (
            <li key={p.clave}>
              <Texto>{`${p.nombre}: de ${escribir(inicio)} a ${escribir(valores)}`}</Texto>
            </li>
          );
        })}
      </ul>
      {laboratorio.formula && <Formula bloque tex={laboratorio.formula(valores)} />}
      <p className="nota-junta">
        ¿Por dónde pasará {curva}?{!comprobado && ` Sube o baja los ${puntos.length} puntos y comprueba.`}
      </p>
      <Grafica
        key={caso}
        dibujo={comprobado ? prediccion.real : prediccion.oculto}
        inicial={[prediccion.inicial]}
        tiradores={tiradores}
        onArrastrar={(i, x, y) => mover(tiradores[i]?.mover(x, y) ?? {})}
        descripcion={`Gráfica de tu predicción: ${laboratorio.titulo}`}
      />
      {!comprobado && (
        <details>
          <summary>Mover los puntos con controles</summary>
          {puntos.map((p) => (
            <Deslizador
              key={p.clave}
              parametro={p}
              valor={alturas[p.clave] ?? p.inicial}
              onCambiar={(v) => mover({ [p.clave]: v })}
            />
          ))}
        </details>
      )}
      <div role="status">
        {comprobado && (
          <>
            <p className="prediccion-total">
              {cerca} de {resultados.length} puntos muy cerca de la curva
            </p>
            <ul className="prediccion-puntos">
              {resultados.map((r) => (
                <li key={r.x} className={r.cerca ? 'prediccion-cerca' : undefined}>
                  {r.cerca ? <Check /> : r.curva === 'arriba' ? <MoveUp /> : <MoveDown />}
                  <span>
                    <Texto>
                      {`En $x=${num(r.x)}$ ${r.cerca ? 'acertaste' : `la curva pasa más ${r.curva}`}: $y${escribirAltura(r.real)}$.`}
                    </Texto>
                  </span>
                </li>
              ))}
            </ul>
            <p className="lectura">
              <Texto>{laboratorio.lectura(valores)}</Texto>
            </p>
          </>
        )}
      </div>
      <button
        type="button"
        className={`boton ${comprobado ? '' : 'boton-principal'}`}
        onClick={comprobado ? otra : () => setComprobado(true)}
      >
        {comprobado ? (
          <>
            Otra predicción <ArrowRight />
          </>
        ) : (
          <>
            <Check /> Comprobar predicción
          </>
        )}
      </button>
    </>
  );
}

/** Con `=` si es exacta y con `≈` si se redondea: hasta dos decimales, y ninguno en cantidades grandes. */
function escribirAltura(y: number): string {
  const exacto = (d: number) => Math.abs(Number(y.toFixed(d)) - y) < 1e-6;
  const decimales = [0, 1, 2].find(exacto);
  if (decimales !== undefined) return `=${num(y, decimales)}`;
  return `\\approx ${num(y, Math.abs(y) >= 100 ? 0 : 2)}`;
}
