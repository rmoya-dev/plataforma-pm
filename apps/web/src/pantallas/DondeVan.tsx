import type { Certificacion } from '@pm/engine';
import { dondeSeTraban, dondeVan, type FilaClase } from '../clase.ts';

/** Cuántos estudiantes hay en cada reto y dónde se juntan más: ayuda a decidir qué repasar con todos. */
export function DondeVan({ contenido, filas }: { contenido: Certificacion; filas: readonly FilaClase[] }) {
  const retos = dondeVan(contenido, filas);
  const total = retos.reduce((n, r) => n + r.aqui, 0);
  if (total === 0) return null;
  const traba = dondeSeTraban(retos);
  const max = Math.max(...retos.map((r) => r.aqui));
  return (
    <section className="donde-van" aria-labelledby="titulo-donde-van">
      <h3 id="titulo-donde-van">¿En qué reto van?</h3>
      <ol className="donde-van-retos">
        {retos.map((r, i) => (
          <li
            key={r.numero}
            className={`${i > 0 && retos[i - 1]?.fase !== r.fase ? 'otra-fase' : ''} ${r === traba ? 'donde-traba' : ''}`}
            title={r.titulo}
          >
            <span className="donde-van-barra" aria-hidden="true">
              <span style={{ height: `${(100 * r.aqui) / max}%` }} />
            </span>
            <strong>{r.aqui}</strong>
            <span className="nota">
              <span className="solo-lector">estudiantes en el reto </span>
              {r.numero}
            </span>
          </li>
        ))}
      </ol>
      <p className="nota-junta">
        {traba ? (
          <>
            Donde más se juntan es el <strong>reto {traba.numero}</strong>, «{traba.titulo}»: {traba.aqui} de {total}.
          </>
        ) : (
          'Van repartidos: ningún reto los junta.'
        )}
      </p>
    </section>
  );
}
