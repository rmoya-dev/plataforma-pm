import { Dumbbell, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { crearPractica } from '../../../../content/practica.ts';
import type { GeneradorPractica } from '../../../../content/tipos.ts';
import { RetoCertificacion, type Intentos } from './RetoCertificacion.tsx';

/** Ejercicios opcionales con números nuevos cada vez, para quien termina la fase antes que el resto. */
export function PracticaMas({
  fase,
  generadores,
  guiado,
}: {
  fase: string;
  generadores: readonly GeneradorPractica[];
  guiado: boolean;
}) {
  const [n, setN] = useState(0);
  const [practica, setPractica] = useState<ReturnType<typeof crearPractica> | null>(null);
  const [intentos] = useState<Intentos>(() => new Map());
  const [resueltos, setResueltos] = useState(0);

  function nuevo() {
    // Los tipos se turnan; lo que cambia al azar son los números.
    const generador = generadores[n % generadores.length];
    if (!generador) return;
    intentos.clear();
    setPractica(crearPractica(generador));
    setN(n + 1);
  }

  return (
    <section className="tarjeta practica" aria-labelledby="titulo-practica">
      <h3 id="titulo-practica">
        <Dumbbell /> Practica más: {fase}
      </h3>
      <p className="nota nota-junta">
        Es opcional y no cambia tu avance ni tus XP. Los números son distintos cada vez.
        {resueltos > 0 && ` Llevas ${resueltos} ${resueltos === 1 ? 'resuelto' : 'resueltos'}.`}
      </p>
      {practica && (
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
            guiado={guiado}
            onResuelto={() => setResueltos((r) => r + 1)}
          />
        </>
      )}
      <button type="button" className="boton" onClick={nuevo}>
        <RefreshCw /> {practica ? 'Otro ejercicio' : 'Empezar a practicar'}
      </button>
    </section>
  );
}
