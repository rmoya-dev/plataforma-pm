import { minutosYSegundos, momentoDe, useReloj, type PreguntaEnVivo, type Puesto, type Sala } from '../relampago.ts';
import { Texto } from '../Texto.tsx';

export function letra(i: number): string {
  return String.fromCharCode(65 + i);
}

export function Reloj({
  pregunta,
  desfase,
  segundos,
}: {
  pregunta: PreguntaEnVivo;
  desfase: number;
  segundos: number;
}) {
  const { momento, faltan } = momentoDe(pregunta, useReloj(desfase));
  if (momento !== 'abierta' || pregunta.solucion) return null;
  return (
    <div className="reloj">
      <progress className="progreso" max={segundos} value={faltan} aria-hidden="true" />
      <strong className={faltan <= 10 ? 'reloj-final' : ''} role="timer" aria-label="Tiempo restante">
        {minutosYSegundos(faltan)}
      </strong>
    </div>
  );
}

export function Pista({ pregunta }: { pregunta: PreguntaEnVivo }) {
  if (!pregunta.pista) return null;
  return (
    <p className="aviso idea">
      <strong>💡 Pista:</strong> <Texto>{pregunta.pista}</Texto>
    </p>
  );
}

/** Alternativas con la correcta marcada y, si se pide, cuántos eligieron cada una. */
export function AlternativasResueltas({ pregunta, conteo }: { pregunta: PreguntaEnVivo; conteo: boolean }) {
  const s = pregunta.solucion;
  if (!s) return null;
  const total = s.elegidas.reduce((a, b) => a + b, 0);
  return (
    <>
      <ul className="lista" aria-label="Alternativas">
        {pregunta.opciones.map((o, i) => {
          const bien = i + 1 === s.correcta;
          const mia = i + 1 === pregunta.mi_opcion;
          const n = s.elegidas[i] ?? 0;
          return (
            <li key={o} className={`lista-item ${bien ? 'alternativa-correcta' : mia ? 'alternativa-fallada' : ''}`}>
              <span>
                <strong>{letra(i)}.</strong> <Texto>{o}</Texto>
              </span>
              {(bien || mia) && (
                <span className="nota">
                  {bien && '✓ Correcta'}
                  {bien && mia && ' · '}
                  {mia && 'Tu respuesta'}
                </span>
              )}
              {conteo && (
                <span className="nota conteo">
                  <progress max={Math.max(1, total)} value={n} aria-hidden="true" />
                  {n} {n === 1 ? 'estudiante' : 'estudiantes'}
                </span>
              )}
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

export function Ranking({ sala }: { sala: Sala }) {
  if (sala.ranking.length === 0) return <p>Nadie participó en esta ronda.</p>;
  const fuera = sala.yo && !sala.ranking.some((r) => r.yo);
  return (
    <>
      <h3>Ranking</h3>
      <ol className="lista" aria-label="Ranking">
        {sala.ranking.map((r) => (
          <FilaRanking key={r.puesto} r={r} />
        ))}
      </ol>
      {fuera && sala.yo && (
        <p>
          Vas en el puesto <strong>{sala.yo.puesto}</strong> de {sala.participantes}, con {sala.yo.puntos} puntos.
        </p>
      )}
    </>
  );
}

function FilaRanking({ r }: { r: Puesto }) {
  return (
    <li className={`lista-item fila-ranking ${r.yo ? 'pestana-activa' : ''}`}>
      <span className="puesto">{r.puesto}</span>
      <span className="lista-titulo">
        {r.nombre}
        {r.yo && <span className="insignia">Tú</span>}
      </span>
      <span>
        <strong>{r.puntos}</strong> <span className="nota">pts</span>
      </span>
    </li>
  );
}
