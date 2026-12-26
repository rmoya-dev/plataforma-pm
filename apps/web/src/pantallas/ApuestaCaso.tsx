import { ArrowRight, Check, X } from 'lucide-react';
import { useState } from 'react';
import { mezclar } from '@pm/engine';
import { trazosQueCambian, valoresIniciales, type Laboratorio } from '../../../../content/tipos.ts';
import { Grafica } from '../Grafica.tsx';
import { Texto } from '../Texto.tsx';
import { Barras, Rectangulo } from './Figuras.tsx';

/** «Predice» a partir de un caso: se elige qué pasará y recién entonces se ve la figura. No da XP ni se guarda. */
export function ApuestasCaso({ laboratorio }: { laboratorio: Laboratorio }) {
  const casos = laboratorio.apuestas ?? [];
  const [n, setN] = useState(0);
  return <ApuestaCaso key={n} laboratorio={laboratorio} caso={n % casos.length} onOtra={() => setN(n + 1)} />;
}

function ApuestaCaso({ laboratorio, caso, onOtra }: { laboratorio: Laboratorio; caso: number; onOtra: () => void }) {
  const apuesta = laboratorio.apuestas?.[caso];
  const [opciones] = useState(() => mezclar(apuesta?.opciones ?? []));
  const [elegida, setElegida] = useState<string | null>(null);
  const [comprobada, setComprobada] = useState(false);
  if (!apuesta) return null;
  const valores = { ...valoresIniciales(laboratorio), ...apuesta.valores };
  const dibujo = laboratorio.dibujo?.(valores);
  const rectangulo = laboratorio.rectangulo?.(valores);
  const acerto = elegida === apuesta.correcta;

  return (
    <>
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
      <button
        type="button"
        className={`boton ${comprobada ? '' : 'boton-principal'}`}
        disabled={!elegida}
        onClick={comprobada ? onOtra : () => setComprobada(true)}
      >
        {comprobada ? (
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
