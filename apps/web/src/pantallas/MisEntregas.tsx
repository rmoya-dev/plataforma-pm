import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { certificacionDeTema } from '../certificaciones.ts';
import { contenidoDeEntrega, misEntregas, type Entrega } from '../entregas.ts';
import { Texto } from '../Texto.tsx';
import { FotosEntrega } from './FotosEntrega.tsx';
import { ResultadoEntrega } from './ResultadoEntrega.tsx';
import { VistaEjercicio } from './VistaEjercicio.tsx';

/** Historial del estudiante: sigue disponible aunque el tema ya esté cerrado. */
export function MisEntregas({
  sb,
  seccionId,
  estudianteId,
}: {
  sb: SupabaseClient;
  seccionId: string;
  estudianteId: string;
}) {
  const [entregas, setEntregas] = useState<Entrega[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let vivo = true;
    misEntregas(sb, estudianteId, seccionId).then(
      (e) => {
        if (vivo) setEntregas(e);
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, estudianteId, seccionId]);

  if (!error && !entregas?.length) return null;
  const temas = [...new Set(entregas?.map((e) => e.tema))].sort((a, b) => a - b);
  return (
    <section className="tarjeta" aria-labelledby={`entregas-${seccionId}`}>
      <h2 id={`entregas-${seccionId}`}>Mis entregas</h2>
      {error && (
        <p className="error" role="alert">
          No pudimos cargar tus entregas. Revisa tu conexión y vuelve a abrir la página.
        </p>
      )}
      {temas.map((t) => {
        const suyas = entregas?.filter((e) => e.tema === t) ?? [];
        const nombre = `Tema ${t}: ${certificacionDeTema(t)?.titulo ?? ''}`;
        return (
          <div key={t}>
            <h3>{nombre}</h3>
            <ul className="lista" aria-label={`Entregas del tema ${t}`}>
              {suyas.map((e) => (
                <Fila key={e.id} sb={sb} entrega={e} />
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}

function Fila({ sb, entrega: e }: { sb: SupabaseClient; entrega: Entrega }) {
  // Las fotos se piden solo al abrir, para no gastar datos del celular.
  const [abierta, setAbierta] = useState(false);
  return (
    <li className="lista-item">
      <details onToggle={(ev) => setAbierta(ev.currentTarget.open)}>
        <summary>
          <span className="lista-titulo">
            <Texto>{e.titulo}</Texto>
          </span>
          <span className="nota bloque">
            {e.nota !== null ? `Nota: ${e.nota} / 20` : e.confirmado_en ? 'Por calificar' : 'Enviado, sin confirmar'}
          </span>
        </summary>
        <ResultadoEntrega entrega={e} />
        {abierta && (
          <>
            <VistaEjercicio ejercicio={contenidoDeEntrega(e)} />
            <FotosEntrega sb={sb} rutas={e.fotos} de="tu entrega" />
          </>
        )}
      </details>
    </li>
  );
}
