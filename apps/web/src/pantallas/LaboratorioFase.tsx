import { Equal, Flag, PartyPopper, RotateCcw, SlidersHorizontal, Target } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ajustarParametro, trazosQueCambian, valoresIniciales } from '../../../../content/tipos.ts';
import type { EcuacionLineal, Laboratorio, Medidor, Valores } from '../../../../content/tipos.ts';
import { Formula } from '../Formula.tsx';
import { Grafica } from '../Grafica.tsx';
import { Texto } from '../Texto.tsx';
import { ApuestasCaso } from './ApuestaCaso.tsx';
import { Deslizador } from './Deslizador.tsx';
import { Despeje } from './Despeje.tsx';
import { Barras, Rectangulo } from './Figuras.tsx';
import { PrediccionFase } from './PrediccionFase.tsx';

type Modo = 'despeja' | 'explora' | 'predice';

/** Laboratorio del reto o de su fase: despejar una ecuación, mover valores o predecir la curva. */
export function LaboratorioFase({
  laboratorio,
  despejes,
}: {
  laboratorio: Laboratorio;
  despejes?: readonly EcuacionLineal[] | undefined;
}) {
  const [modo, setModo] = useState<Modo>(despejes ? 'despeja' : 'explora');
  const modos = [
    ...(despejes ? [{ id: 'despeja' as const, texto: 'Despeja', Icono: Equal }] : []),
    { id: 'explora' as const, texto: 'Explora', Icono: SlidersHorizontal },
    ...(laboratorio.apuestas || laboratorio.predicciones
      ? [{ id: 'predice' as const, texto: 'Predice', Icono: Target }]
      : []),
  ];
  return (
    <section className="laboratorio" aria-label="Laboratorio">
      <h4>Laboratorio: {modo === 'despeja' ? 'despeja paso a paso' : laboratorio.titulo}</h4>
      {modos.length > 1 && (
        <div className={`modos ${modos.length > 2 ? 'modos-3' : ''}`} role="group" aria-label="Forma de trabajo">
          {modos.map(({ id, texto, Icono }) => (
            <button key={id} type="button" aria-pressed={modo === id} onClick={() => setModo(id)}>
              <Icono /> {texto}
            </button>
          ))}
        </div>
      )}
      {modo === 'despeja' && despejes ? (
        <Despeje ecuaciones={despejes} />
      ) : modo === 'predice' && laboratorio.apuestas ? (
        <ApuestasCaso laboratorio={laboratorio} />
      ) : modo === 'predice' ? (
        <PrediccionFase laboratorio={laboratorio} />
      ) : (
        <Explorar laboratorio={laboratorio} />
      )}
    </section>
  );
}

/** El estudiante mueve los parámetros y ve cómo cambian la gráfica, los medidores y la lectura. */
function Explorar({ laboratorio }: { laboratorio: Laboratorio }) {
  const { parametros } = laboratorio;
  const [valores, setValores] = useState<Valores>(() => valoresIniciales(laboratorio));
  const inicial = useMemo(() => trazosQueCambian(laboratorio), [laboratorio]);
  const dibujo = useMemo(() => laboratorio.dibujo?.(valores), [laboratorio, valores]);
  const rectangulo = laboratorio.rectangulo?.(valores);
  const medidores = laboratorio.medidores?.(valores);
  const tiradores = laboratorio.tiradores?.(valores) ?? [];
  const cambio = parametros.some((p) => valores[p.clave] !== p.inicial);

  function arrastrar(i: number, x: number, y: number) {
    const nuevos = tiradores[i]?.mover(x, y);
    if (nuevos) setValores((v) => ({ ...v, ...ajustarParametro(parametros, nuevos) }));
  }

  /** Los dos primeros controles son el largo y el ancho. */
  function estirar(largo: number, ancho: number) {
    const [l, a] = parametros;
    if (l && a) setValores((v) => ({ ...v, ...ajustarParametro(parametros, { [l.clave]: largo, [a.clave]: ancho }) }));
  }

  const { caso } = laboratorio;
  const lograda = caso?.cumple(valores) ?? false;

  return (
    <>
      {caso && (
        <div className="caso">
          <p className="caso-titulo">El caso</p>
          <p>
            <Texto>{caso.situacion}</Texto>
          </p>
          <p className="meta">
            <Flag />
            <span>
              <strong>Tu meta:</strong> <Texto>{caso.meta}</Texto>
            </span>
          </p>
        </div>
      )}
      {rectangulo && <p className="nota nota-junta">Arrastra la esquina o usa los controles.</p>}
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
      {rectangulo && <Rectangulo {...rectangulo} onMover={estirar} />}
      {laboratorio.barras && <Barras laboratorio={laboratorio} valores={valores} />}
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
      {/* Junto a los controles: en el celular, el caso ya quedó arriba. */}
      {caso && (
        <div role="status">
          {lograda && (
            <p className="meta meta-lograda">
              <PartyPopper />
              <span>
                <strong>¡Lo lograste!</strong> <Texto>{caso.logro}</Texto>
              </span>
            </p>
          )}
        </div>
      )}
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
