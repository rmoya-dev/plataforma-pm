import { ArrowRight, Check, Dumbbell, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { crearPractica } from '../../../../content/practica.ts';
import type { GeneradorPractica } from '../../../../content/tipos.ts';
import { RetoCertificacion, type Intentos } from './RetoCertificacion.tsx';

/** Ejercicios opcionales con números nuevos cada vez. Con `total`, la práctica termina; sin él, sigue mientras quiera. */
export function PracticaMas({
  titulo,
  nota,
  generadores,
  total,
}: {
  titulo: string;
  nota: string;
  generadores: readonly GeneradorPractica[];
  total?: number;
}) {
  const [n, setN] = useState(0);
  const [practica, setPractica] = useState<ReturnType<typeof crearPractica> | null>(null);
  const [intentos] = useState<Intentos>(() => new Map());
  const [resueltos, setResueltos] = useState(0);
  const terminada = total !== undefined && n > total;

  function abrir(numero: number) {
    // Los tipos se turnan; lo que cambia al azar son los números.
    const generador = generadores[(numero - 1) % generadores.length];
    if (!generador) return;
    intentos.clear();
    if (numero === 1) setResueltos(0);
    setPractica(crearPractica(generador));
    setN(numero);
  }

  return (
    <section className="tarjeta practica" aria-labelledby="titulo-practica">
      <h3 id="titulo-practica">
        <Dumbbell /> Practica más: {titulo}
      </h3>
      <p className="nota nota-junta">
        {nota}
        {total === undefined && resueltos > 0 && ` Llevas ${resueltos} ${resueltos === 1 ? 'resuelto' : 'resueltos'}.`}
      </p>
      {terminada && (
        <div className="meta meta-lograda" role="status">
          <Check />
          <span>
            <strong>Terminaste la práctica de este reto.</strong> Resolviste {resueltos} de {total}.
          </span>
        </div>
      )}
      {practica && !terminada && (
        <>
          <p className="lista-titulo">{practica.reto.titulo}</p>
          <RetoCertificacion
            key={n}
            reto={practica.reto}
            clave={practica.clave}
            grafica={undefined}
            resuelto={false}
            intentos={intentos}
            conPausa={false}
            encabezado={total === undefined ? 'El caso' : `Ejercicio ${n} de ${total}`}
            onResuelto={() => setResueltos((r) => r + 1)}
          />
        </>
      )}
      {practica && total !== undefined && !terminada ? (
        <button type="button" className="boton" onClick={() => (n < total ? abrir(n + 1) : setN(n + 1))}>
          {n < total ? 'Siguiente ejercicio' : 'Terminar'} <ArrowRight />
        </button>
      ) : (
        <button type="button" className="boton" onClick={() => abrir(total === undefined ? n + 1 : 1)}>
          <RefreshCw />{' '}
          {!practica ? 'Empezar a practicar' : terminada ? 'Practicar con otros números' : 'Otro ejercicio'}
        </button>
      )}
    </section>
  );
}
