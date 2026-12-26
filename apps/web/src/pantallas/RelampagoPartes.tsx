import { Check, Lightbulb, Trophy } from 'lucide-react';
import { useEffect } from 'react';
import {
  minutosYSegundos,
  momentoDe,
  useReloj,
  type PreguntaEnVivo,
  type PreguntaJugada,
  type Puesto,
  type Sala,
} from '../relampago.ts';
import { Texto } from '../Texto.tsx';

export function letra(i: number): string {
  return String.fromCharCode(65 + i);
}

/** La barra se mide sobre todo lo que dura la pregunta, con el tiempo que agregue el docente. */
export function Reloj({ pregunta, desfase }: { pregunta: PreguntaEnVivo; desfase: number }) {
  const { momento, faltan } = momentoDe(pregunta, useReloj(desfase));
  if (momento !== 'abierta' || pregunta.solucion) return null;
  const total = (Date.parse(pregunta.cierra_en) - Date.parse(pregunta.inicia_en)) / 1000;
  return (
    <div className="reloj">
      <progress className="progreso" max={total} value={faltan} aria-hidden="true" />
      <strong className={faltan <= 10 ? 'reloj-final' : ''} role="timer" aria-label="Tiempo restante">
        {minutosYSegundos(faltan)}
      </strong>
    </div>
  );
}

export function CuentaRegresiva({ faltan }: { faltan: number }) {
  return (
    <p className="cuenta" role="status">
      Prepárate… <strong>{faltan}</strong>
    </p>
  );
}

/** En el celular del estudiante va plegada, para que la pregunta y las alternativas quepan sin deslizar. */
export function Pista({ pregunta, plegada = false }: { pregunta: PreguntaEnVivo; plegada?: boolean }) {
  if (!pregunta.pista) return null;
  const texto = <Texto>{pregunta.pista}</Texto>;
  return plegada ? (
    <details className="pista-viva">
      <summary>
        <Lightbulb aria-hidden="true" /> Ver pista
      </summary>
      <p>{texto}</p>
    </details>
  ) : (
    <p className="aviso idea">
      <strong>Pista:</strong> {texto}
    </p>
  );
}

/** Alternativas con la correcta marcada y una barra con cuántos eligieron cada una. */
export function AlternativasResueltas({ pregunta }: { pregunta: PreguntaEnVivo }) {
  const s = pregunta.solucion;
  if (!s) return null;
  const total = Math.max(
    1,
    s.elegidas.reduce((a, b) => a + b, 0),
  );
  return (
    <>
      <ul className="lista resueltas" aria-label="Alternativas">
        {pregunta.opciones.map((o, i) => {
          const bien = i + 1 === s.correcta;
          const mia = i + 1 === pregunta.mi_opcion;
          const n = s.elegidas[i] ?? 0;
          return (
            <li key={o} className={`resuelta ${bien ? 'resuelta-correcta' : ''} ${mia ? 'resuelta-mia' : ''}`}>
              <span className="resuelta-barra" style={{ inlineSize: `${(100 * n) / total}%` }} aria-hidden="true" />
              <span className="resuelta-texto">
                <strong>{letra(i)}.</strong> <Texto>{o}</Texto>
                {(bien || mia) && (
                  <small>
                    {bien && (
                      <>
                        <Check aria-hidden="true" /> Correcta
                      </>
                    )}
                    {bien && mia && ' · '}
                    {mia && 'Tu respuesta'}
                  </small>
                )}
              </span>
              <strong className="resuelta-conteo">
                {n}
                <span className="solo-lector"> {n === 1 ? 'estudiante' : 'estudiantes'}</span>
              </strong>
            </li>
          );
        })}
      </ul>
      <p className="aviso idea">
        <strong>Por qué:</strong> <Texto>{s.explicacion}</Texto>
      </p>
    </>
  );
}

/** Los tres primeros en un podio y el resto en filas. Es una sola lista, en orden de puesto. */
export function Podio({ sala, filas = 10 }: { sala: Sala; filas?: number }) {
  if (sala.ranking.length === 0) return <p>Nadie participó en esta ronda.</p>;
  return (
    <ol className="podio" aria-label="Ranking">
      {sala.ranking.slice(0, filas).map((r) =>
        r.puesto <= 3 ? (
          <li key={r.puesto} className={`podio-puesto podio-${r.puesto} ${r.yo ? 'podio-yo' : ''}`}>
            <span className="podio-nombre">
              {r.puesto === 1 && <Trophy aria-hidden="true" />}
              {r.nombre}
              {r.yo && <Tu />}
            </span>
            <span className="podio-base">
              <strong>{r.puesto}</strong>
              <span>{r.puntos} pts</span>
            </span>
          </li>
        ) : (
          <FilaRanking key={r.puesto} r={r} />
        ),
      )}
    </ol>
  );
}

/** Cómo va la ronda, entre una pregunta y otra. */
export function VanAdelante({ sala, filas = 5 }: { sala: Sala; filas?: number }) {
  if (sala.ranking.length === 0) return null;
  return (
    <section className="van-adelante" aria-label="Van adelante">
      <h3>Van adelante</h3>
      <ol className="lista" aria-label="Ranking">
        {sala.ranking.slice(0, filas).map((r) => (
          <FilaRanking key={r.puesto} r={r} />
        ))}
      </ol>
    </section>
  );
}

const Tu = () => <span className="insignia">Tú</span>;

function FilaRanking({ r }: { r: Puesto }) {
  return (
    <li className={`fila-puesto ${r.yo ? 'fila-puesto-yo' : ''}`}>
      <span className="fila-puesto-numero">{r.puesto}</span>
      <span className="fila-puesto-nombre">
        {r.nombre}
        {r.yo && <Tu />}
      </span>
      <strong>{r.puntos} pts</strong>
    </li>
  );
}

export function PreguntaPorReforzar({ p, participantes }: { p: PreguntaJugada; participantes: number }) {
  return (
    <section className="por-reforzar" aria-label="La pregunta más difícil">
      <h3>La pregunta más difícil</h3>
      <p className="nota">
        Pregunta {p.numero} · acertaron {p.aciertos} de {participantes}
      </p>
      <p>
        <Texto>{p.enunciado}</Texto>
      </p>
      <p>
        <strong>Respuesta:</strong> <Texto>{p.correcta}</Texto>
      </p>
      <p>
        <strong>Por qué:</strong> <Texto>{p.explicacion}</Texto>
      </p>
    </section>
  );
}

/** Confeti al terminar, salvo que el dispositivo pida menos movimiento. Se descarga solo si se usa. */
export function useConfeti(activo: boolean) {
  useEffect(() => {
    if (!activo) return;
    let vivo = true;
    // Sin «worker»: la política de seguridad del sitio (public/_headers) no lo permite.
    void import('canvas-confetti').then(
      (m) => {
        if (vivo)
          void m.default.create(undefined, { useWorker: false, resize: true })({
            particleCount: 120,
            spread: 80,
            disableForReducedMotion: true,
          });
      },
      () => {
        /* sin conexión no hay confeti */
      },
    );
    return () => {
      vivo = false;
    };
  }, [activo]);
}
