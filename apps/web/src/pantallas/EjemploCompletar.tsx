import { Check } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { leerNumero } from '@pm/engine';
import { Texto } from '../Texto.tsx';

const HUECO = /(\{\{.+?\}\})/;

/** Segunda vez con el mismo método: el ejemplo trae espacios y el estudiante los llena. No da XP. */
export function EjemploCompletar({ situacion, pasos }: { situacion: string; pasos: readonly string[] }) {
  const [textos, setTextos] = useState<Readonly<Record<string, string>>>({});
  const [mal, setMal] = useState<readonly string[] | null>(null);
  const [fallos, setFallos] = useState(0);
  const lineas = pasos.map((p, i) => p.split(HUECO).map((texto, j) => ({ clave: `${i}-${j}`, texto })));
  const huecos = lineas
    .flat()
    .filter((t) => HUECO.test(t.texto))
    .map((t) => ({ clave: t.clave, valor: t.texto.slice(2, -2) }));
  const listo = mal?.length === 0;

  function comprobar(e: FormEvent) {
    e.preventDefault();
    const errados = huecos.filter((h) => leerNumero(textos[h.clave] ?? '') !== Number(h.valor)).map((h) => h.clave);
    setMal(errados);
    if (errados.length > 0) setFallos((n) => n + 1);
  }

  return (
    <form className="ejemplo" onSubmit={comprobar} autoComplete="off">
      <p className="ejemplo-titulo">Ejemplo para completar</p>
      <p>
        <Texto>{situacion}</Texto>
      </p>
      <ol className="ejemplo-pasos ejemplo-huecos">
        {lineas.map((linea, i) => (
          <li key={i}>
            {linea.map(({ clave, texto }) => {
              const n = huecos.findIndex((h) => h.clave === clave);
              if (n < 0) return <Texto key={clave}>{texto}</Texto>;
              const errado = mal?.includes(clave) ?? false;
              return (
                <input
                  key={clave}
                  className={`campo hueco ${listo ? 'hueco-bien' : errado ? 'hueco-mal' : ''}`}
                  inputMode="decimal"
                  aria-label={`Espacio ${n + 1} de ${huecos.length}, paso ${i + 1}`}
                  aria-invalid={errado}
                  readOnly={listo}
                  value={textos[clave] ?? ''}
                  onChange={(e) => {
                    setTextos((t) => ({ ...t, [clave]: e.target.value }));
                    setMal((m) => m && m.filter((c) => c !== clave).concat(m.length === 0 ? [clave] : []));
                  }}
                />
              );
            })}
          </li>
        ))}
      </ol>
      <div role="status">
        {listo ? (
          <p className="aviso aviso-ok">
            <Check /> <strong>¡Ejemplo completo!</strong> Ahora haz lo mismo en tu reto.
          </p>
        ) : (
          mal && mal.length > 0 && <p className="aviso aviso-pista">Revisa los espacios marcados en rojo.</p>
        )}
      </div>
      {!listo && (
        <div className="acciones">
          <button type="submit" className="boton">
            Comprobar el ejemplo
          </button>
          {fallos >= 2 && (
            <button
              type="button"
              className="boton boton-suave"
              onClick={() => {
                setTextos(Object.fromEntries(huecos.map((h) => [h.clave, h.valor])));
                setMal([]);
              }}
            >
              Ver los números
            </button>
          )}
        </div>
      )}
    </form>
  );
}
