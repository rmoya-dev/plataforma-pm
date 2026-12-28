import { ArrowRight, Check, X } from 'lucide-react';
import { useState } from 'react';
import { mezclar } from '@pm/engine';
import {
  trazosQueCambian,
  valoresIniciales,
  type ApuestaCaso as Apuesta,
  type Laboratorio,
} from '../../../../content/tipos.ts';
import { Grafica } from '../Grafica.tsx';
import { Texto } from '../Texto.tsx';
import { anotar, type Predicha } from '../predicciones.ts';
import { Barras, Medidores, Rectangulo } from './Figuras.tsx';
import { FinPredicciones } from './FinPredicciones.tsx';

/** «Predice» a partir de un caso: se elige qué pasará y recién entonces se ve la figura. No da XP. */
export function ApuestasCaso({
  laboratorio,
  hechas,
  onHechas,
}: {
  laboratorio: Laboratorio;
  hechas: readonly Predicha[];
  onHechas: (hechas: readonly Predicha[]) => void;
}) {
  const casos = laboratorio.apuestas ?? [];
  // Al volver al laboratorio sigue en la que falta, o en el cierre si ya terminó.
  const [n, setN] = useState(hechas.length);
  const apuesta = casos[n];
  if (!apuesta)
    return (
      <FinPredicciones hechas={hechas.slice(0, casos.length)} onRepetir={() => setN(0)}>
        <ul className="prediccion-puntos">
          {casos.map((a, i) => {
            const texto = (clave?: string) => a.opciones.find((o) => o.clave === clave)?.texto ?? '';
            const { acierto = false, elegida } = hechas[i] ?? {};
            return (
              <li key={a.pregunta + a.situacion} className={acierto ? 'prediccion-cerca' : undefined}>
                {acierto ? <Check /> : <X />}
                <span>
                  <Texto>{a.pregunta}</Texto>{' '}
                  <strong>
                    <Texto>{texto(a.correcta)}</Texto>
                  </strong>
                  {!acierto && elegida && (
                    <>
                      . Tu predicción: <Texto>{texto(elegida)}</Texto>
                    </>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </FinPredicciones>
    );
  return (
    <ApuestaCaso
      key={n}
      laboratorio={laboratorio}
      apuesta={apuesta}
      numero={n + 1}
      total={casos.length}
      onComprobar={(p) => onHechas(anotar(hechas, n, p))}
      onSeguir={() => setN(n + 1)}
    />
  );
}

function ApuestaCaso({
  laboratorio,
  apuesta,
  numero,
  total,
  onComprobar,
  onSeguir,
}: {
  laboratorio: Laboratorio;
  apuesta: Apuesta;
  numero: number;
  total: number;
  onComprobar: (p: Predicha) => void;
  onSeguir: () => void;
}) {
  const [opciones] = useState(() => mezclar(apuesta.opciones));
  const [elegida, setElegida] = useState<string | null>(null);
  const [comprobada, setComprobada] = useState(false);
  const valores = { ...valoresIniciales(laboratorio), ...apuesta.valores };
  const dibujo = laboratorio.dibujo?.(valores);
  const rectangulo = laboratorio.rectangulo?.(valores);
  const medidores = laboratorio.medidores?.(valores);
  const conFigura = dibujo || rectangulo || laboratorio.barras || medidores;
  const acerto = elegida === apuesta.correcta;

  function comprobar() {
    if (!elegida) return;
    setComprobada(true);
    onComprobar({ acierto: acerto, elegida });
  }

  return (
    <>
      <p className="nota nota-junta">
        Predicción {numero} de {total}
      </p>
      {laboratorio.contexto && (
        <div className="contexto">
          <p className="caso-titulo">El caso</p>
          <p>
            <Texto>{laboratorio.contexto}</Texto>
          </p>
        </div>
      )}
      <div className="caso">
        <p className="caso-titulo">¿Qué pasaría si…?</p>
        <p>
          <Texto>{apuesta.situacion}</Texto>
        </p>
      </div>
      <p className="pregunta">
        <Texto>{apuesta.pregunta}</Texto>
      </p>
      <div className="opciones" role="group" aria-label="Tu predicción">
        {opciones.map((o) => {
          const correcta = comprobada && o.clave === apuesta.correcta;
          return (
            <button
              key={o.clave}
              type="button"
              className={`boton alternativa ${correcta ? 'alternativa-correcta' : elegida === o.clave ? 'alternativa-marcada' : ''}`}
              aria-pressed={elegida === o.clave}
              disabled={comprobada}
              onClick={() => setElegida(o.clave)}
            >
              {correcta && <span aria-label="Correcta">✓ </span>}
              <Texto>{o.texto}</Texto>
            </button>
          );
        })}
      </div>
      <div role="status">
        {comprobada && (
          <>
            <p className={`prediccion-total ${acerto ? 'prediccion-acierto' : ''}`}>
              {acerto ? <Check /> : <X />} {acerto ? '¡Lo predijiste!' : 'No era esa. Mira qué pasa:'}
            </p>
            <p>
              <Texto>{apuesta.explicacion}</Texto>
            </p>
          </>
        )}
      </div>
      {comprobada && dibujo && (
        <Grafica
          dibujo={dibujo}
          inicial={trazosQueCambian(laboratorio)}
          descripcion={`Gráfica después del cambio: ${laboratorio.titulo}`}
        />
      )}
      {comprobada && rectangulo && <Rectangulo {...rectangulo} />}
      {comprobada && laboratorio.barras && <Barras laboratorio={laboratorio} valores={valores} />}
      {comprobada && medidores && <Medidores medidores={medidores} />}
      {comprobada && !conFigura && (
        <p className="lectura">
          <Texto>{laboratorio.lectura(valores)}</Texto>
        </p>
      )}
      <button
        type="button"
        className={`boton ${comprobada ? '' : 'boton-principal'}`}
        disabled={!elegida}
        onClick={comprobada ? onSeguir : comprobar}
      >
        {comprobada ? (
          <>
            {numero < total ? 'Siguiente predicción' : 'Terminar'} <ArrowRight />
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
