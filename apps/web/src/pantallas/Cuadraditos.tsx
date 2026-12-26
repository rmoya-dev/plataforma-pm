import { Check } from 'lucide-react';

/** Un cuadradito por reto, separados por fase. Quien usa lector de pantalla escucha solo el total, que va al lado. */
export function Cuadraditos({
  hechos,
  posicion,
}: {
  hechos: readonly (readonly boolean[])[];
  posicion: number | null;
}) {
  return (
    <span className="cuadraditos" aria-hidden="true">
      {hechos.map((fase, i) => {
        const antes = hechos.slice(0, i).reduce((n, f) => n + f.length, 0);
        return (
          <span key={i} className="cuadraditos-fase">
            {fase.map((hecho, j) => (
              <span
                key={j}
                className={`cuadradito ${hecho ? 'cuadradito-hecho' : antes + j === posicion ? 'cuadradito-actual' : ''}`}
              >
                {hecho ? <Check /> : antes + j + 1}
              </span>
            ))}
          </span>
        );
      })}
    </span>
  );
}
