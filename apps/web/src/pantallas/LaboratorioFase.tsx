import { ArrowRight, Check, Equal, Flag, PartyPopper, RotateCcw, SlidersHorizontal, Target } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ajustarParametro, limitar, trazosQueCambian, valoresIniciales } from '../../../../content/tipos.ts';
import type { EcuacionLineal, Laboratorio, Medidor, Valores } from '../../../../content/tipos.ts';
import { Formula } from '../Formula.tsx';
import { Grafica } from '../Grafica.tsx';
import { Texto } from '../Texto.tsx';
import type { Predicha } from '../predicciones.ts';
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
  hechas,
  despejadas = 0,
  guiado = false,
  onHechas,
  onDespejadas,
}: {
  laboratorio: Laboratorio;
  despejes?: readonly EcuacionLineal[] | undefined;
  /** Predicciones ya respondidas de este laboratorio. */
  hechas: readonly Predicha[];
  /** Ecuaciones ya resueltas en «Despeja». */
  despejadas?: number;
  /** Primero predecir y después explorar. */
  guiado?: boolean;
  onHechas: (hechas: readonly Predicha[]) => void;
  onDespejadas: (n: number) => void;
}) {
  const total = (laboratorio.apuestas ?? laboratorio.predicciones)?.length ?? 0;
  const terminadas = total > 0 && hechas.length >= total;
  const predice = total > 0 ? [{ id: 'predice' as const, texto: 'Predice', Icono: terminadas ? Check : Target }] : [];
  const modos = [
    ...(guiado ? predice : []),
    ...(despejes ? [{ id: 'despeja' as const, texto: 'Despeja', Icono: Equal }] : []),
    ...(laboratorio.sinExplorar ? [] : [{ id: 'explora' as const, texto: 'Explora', Icono: SlidersHorizontal }]),
    ...(guiado ? [] : predice),
  ];
  const [modo, setModo] = useState<Modo>(() => (guiado && terminadas ? modos[1] : modos[0])?.id ?? 'explora');
  const despues = guiado && terminadas ? modos[1] : undefined;
  return (
    <section className="laboratorio" aria-label="Laboratorio">
      <h4>Laboratorio: {modo === 'despeja' ? 'despeja paso a paso' : laboratorio.titulo}</h4>
      {guiado && (
        <p className="nota nota-junta">
          Opcional: úsalo antes o después de tu reto. No da XP ni hace falta para avanzar.
        </p>
      )}
      {modos.length > 1 && (
        <div className={`modos ${modos.length > 2 ? 'modos-3' : ''}`} role="group" aria-label="Forma de trabajo">
          {modos.map(({ id, texto, Icono }) => (
            <button key={id} type="button" aria-pressed={modo === id} onClick={() => setModo(id)}>
              <Icono /> {texto}
              {id === 'predice' && terminadas && <span className="solo-lector">, terminado</span>}
            </button>
          ))}
        </div>
      )}
      {modo === 'despeja' && despejes ? (
        <Despeje ecuaciones={despejes} hechas={despejadas} onHechas={onDespejadas} />
      ) : modo === 'predice' && laboratorio.apuestas ? (
        <ApuestasCaso laboratorio={laboratorio} hechas={hechas} onHechas={onHechas} />
      ) : modo === 'predice' ? (
        <PrediccionFase laboratorio={laboratorio} hechas={hechas} onHechas={onHechas} />
      ) : (
        <Explorar laboratorio={laboratorio} guiado={guiado} />
      )}
      {modo === 'predice' && despues && (
        <button type="button" className="boton boton-principal despues" onClick={() => setModo(despues.id)}>
          Ahora, {despues.texto.toLowerCase()} <ArrowRight />
        </button>
      )}
    </section>
  );
}

/** El estudiante mueve los parámetros y ve cómo cambian la gráfica, los medidores y la lectura. */
function Explorar({ laboratorio, guiado }: { laboratorio: Laboratorio; guiado: boolean }) {
  const { parametros } = laboratorio;
  const [valores, setValores] = useState<Valores>(() => valoresIniciales(laboratorio));
  const inicial = useMemo(() => trazosQueCambian(laboratorio), [laboratorio]);
  const dibujo = useMemo(() => laboratorio.dibujo?.(valores), [laboratorio, valores]);
  const rectangulo = laboratorio.rectangulo?.(valores);
  const medidores = laboratorio.medidores?.(valores);
  const { caso } = laboratorio;
  const lograda = caso?.cumple(valores) ?? false;
  /** Hasta lograr la meta solo se mueve lo que hace falta; después, todo. */
  const [libre, setLibre] = useState(!caso?.mueve);
  const seMueve = (clave: string) => libre || (caso?.mueve?.includes(clave) ?? true);
  const tiradores = (laboratorio.tiradores?.(valores) ?? []).filter((t) =>
    Object.keys(t.mover(t.x, t.y)).every(seMueve),
  );
  const cambio = parametros.some((p) => valores[p.clave] !== p.inicial);

  function arrastrar(i: number, x: number, y: number) {
    const nuevos = tiradores[i]?.mover(x, y);
    if (nuevos) cambiar(ajustarParametro(parametros, nuevos));
  }

  function cambiar(nuevos: Valores) {
    const v = limitar(parametros, { ...valores, ...nuevos });
    setValores(v);
    if (caso?.cumple(v)) setLibre(true);
  }

  /** Los dos primeros controles son el largo y el ancho. */
  function estirar(largo: number, ancho: number) {
    const [l, a] = parametros;
    if (l && a) cambiar(ajustarParametro(parametros, { [l.clave]: largo, [a.clave]: ancho }));
  }

  const meta = caso && lograda && (
    <p className="meta meta-lograda">
      <PartyPopper />
      <span>
        <strong>¡Lo lograste!</strong> <Texto>{caso.logro}</Texto>
        {caso.mueve && caso.mueve.length < parametros.length && ' Ya puedes mover los demás controles.'}
      </span>
    </p>
  );

  return (
    <>
      {caso && (
        <div className="caso">
          <p className="caso-titulo">{guiado ? 'Caso para explorar' : 'El caso'}</p>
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
      {rectangulo && <Rectangulo {...rectangulo} onMover={estirar} recorrible={guiado} />}
      {laboratorio.barras && <Barras laboratorio={laboratorio} valores={valores} />}
      {laboratorio.formula && <Formula bloque tex={laboratorio.formula(valores)} />}
      {parametros
        .filter((p) => seMueve(p.clave))
        .map((p) => (
          <Deslizador
            key={p.clave}
            parametro={p}
            valor={valores[p.clave] ?? p.inicial}
            maximo={Math.min(p.maximo, p.maximoDe?.(valores) ?? Infinity)}
            onCambiar={(n) => cambiar({ [p.clave]: n })}
          />
        ))}
      {medidores && <Medidores medidores={medidores} />}
      {/* Junto a los controles: en el celular, el caso ya quedó arriba. */}
      {caso && <div role="status">{meta}</div>}
      {/* Al lograr la meta basta un mensaje: la lectura diría la misma cuenta. */}
      {!(guiado && lograda) && (
        <p className="lectura" aria-live="polite">
          <Texto>{laboratorio.lectura(valores)}</Texto>
        </p>
      )}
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
