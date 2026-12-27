import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { Curiosidad as Pregunta } from '../../../../content/tipos.ts';
import { guardarTexto, leerTexto } from '../enDispositivo.ts';
import { Texto } from '../Texto.tsx';

/**
 * Pregunta que abre el tema. El estudiante apuesta sin calcular y descubre la respuesta al completar la certificación.
 * No da XP ni pasa por el servidor: la apuesta queda en su dispositivo. El docente puede mostrarla cuando quiera.
 */
export function Curiosidad({
  curiosidad,
  claveLocal,
  terminada,
  guiado = false,
  enCurso = false,
}: {
  curiosidad: Pregunta;
  /** Dónde se recuerda la apuesta. Vacía en la vista del docente. */
  claveLocal: string | null;
  terminada: boolean;
  /** Se contrae después de apostar y al pasar del primer reto. */
  guiado?: boolean;
  enCurso?: boolean;
}) {
  const [apuesta, setApuesta] = useState(() => leerTexto(claveLocal));
  const [mostrada, setMostrada] = useState(false);
  const elegida = curiosidad.opciones.find((o) => o.clave === apuesta);
  const correcta = curiosidad.opciones.find((o) => o.clave === curiosidad.correcta);
  const revelar = terminada || mostrada;

  function apostar(clave: string) {
    setApuesta(clave);
    guardarTexto(claveLocal, clave);
  }

  const cuerpo = (
    <>
      <h3 id="titulo-curiosidad">
        <Texto>{curiosidad.pregunta}</Texto>
      </h3>
      {!revelar && !elegida && (
        <div className="opciones" role="group" aria-label="Tu apuesta">
          {curiosidad.opciones.map((o) => (
            <button key={o.clave} type="button" className="boton alternativa" onClick={() => apostar(o.clave)}>
              <Texto>{o.texto}</Texto>
            </button>
          ))}
        </div>
      )}
      <div role="status">
        {elegida && (
          <p className="nota-junta">
            Tu apuesta: <strong>{elegida.texto}</strong>.
            {!revelar && (claveLocal ? ' Lo descubrirás al completar los retos.' : '')}
          </p>
        )}
        {revelar && (
          <div className="curiosidad-respuesta">
            <p>
              <strong>{elegida ? (elegida === correcta ? '¡Acertaste!' : 'Sorprende, ¿verdad?') : 'Respuesta:'}</strong>{' '}
              {correcta?.texto}.
            </p>
            <p>
              <Texto>{curiosidad.revelacion}</Texto>
            </p>
          </div>
        )}
      </div>
      {!terminada && (
        <div className="acciones">
          {elegida && !revelar && (
            <button type="button" className="boton boton-suave" onClick={() => setApuesta(null)}>
              Cambiar mi apuesta
            </button>
          )}
          {!claveLocal && (
            <button type="button" className="boton" onClick={() => setMostrada((v) => !v)}>
              {mostrada ? 'Ocultar la respuesta' : 'Mostrar la respuesta'}
            </button>
          )}
        </div>
      )}
    </>
  );
  // Abierta estorba al trabajar: contraída sigue diciendo qué apostó, para comparar al final.
  if (guiado && !revelar && (elegida || enCurso))
    return (
      <details className="tarjeta curiosidad curiosidad-plegada">
        <summary>
          <Sparkles />
          <span role="status">
            Pregunta inicial.
            {elegida && (
              <>
                {' '}
                Tu apuesta: <strong>{elegida.texto}</strong>.{claveLocal && ' Lo descubrirás al final.'}
              </>
            )}
          </span>
        </summary>
        {cuerpo}
      </details>
    );
  return (
    <section className="tarjeta curiosidad" aria-labelledby="titulo-curiosidad">
      <p className="curiosidad-antetitulo">
        <Sparkles /> {terminada ? '¿Te acuerdas de esta pregunta?' : 'Antes de empezar, ¿qué crees?'}
      </p>
      {cuerpo}
    </section>
  );
}
