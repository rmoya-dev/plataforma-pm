import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { certificacionDeTema } from '../certificaciones.ts';
import { cargarTemas, NOMBRE_UNIDAD, porUnidad, type Tema } from '../temas.ts';
import { Certificacion } from './Certificacion.tsx';

/** El docente recorre y proyecta las certificaciones sin depender de fechas ni guardar avance. */
export function CertificacionesDocente({ sb }: { sb: SupabaseClient }) {
  const [temas, setTemas] = useState<Tema[] | null>(null);
  const [error, setError] = useState(false);
  const [abierta, setAbierta] = useState<Tema | null>(null);

  useEffect(() => {
    let vivo = true;
    cargarTemas(sb).then(
      (t) => {
        if (vivo) setTemas(t.filter((x) => certificacionDeTema(x.numero)));
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb]);

  if (abierta) return <Certificacion tema={abierta} guardado={null} onVolver={() => setAbierta(null)} />;
  return (
    <section className="tarjeta" aria-labelledby="titulo-certificaciones">
      <h2 id="titulo-certificaciones">Certificaciones</h2>
      <p className="nota">
        Recórrelas para preparar o demostrar en clase. Para que las vean tus estudiantes, ábrelas en «Mis secciones»,
        «Temas y fechas», con la actividad «Certificación».
      </p>
      {error && (
        <p className="error" role="alert">
          No se pudieron cargar. Revisa tu conexión y vuelve a intentarlo.
        </p>
      )}
      {!temas && !error && <p>Cargando…</p>}
      <div role="list" aria-label="Certificaciones">
        {porUnidad(temas ?? []).map(([unidad, lista]) => (
          <div key={unidad} role="none">
            <h3>
              Unidad {unidad}: {NOMBRE_UNIDAD[unidad]}
            </h3>
            <div className="lista rejilla" role="none">
              {lista.map((t) => (
                <div key={t.numero} role="listitem">
                  <button type="button" className="lista-item lista-boton" onClick={() => setAbierta(t)}>
                    <span className="lista-titulo">{t.titulo}</span>
                    <span className="nota">Tema {t.numero}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
