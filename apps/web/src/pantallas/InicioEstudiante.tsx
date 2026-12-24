import type { SupabaseClient } from '@supabase/supabase-js';
import { NOMBRE_CARRERA, nombreCorto, type Perfil, type Seccion } from '../datos.ts';
import { TemasEstudiante } from './TemasEstudiante.tsx';

export function InicioEstudiante({
  sb,
  perfil,
  secciones,
}: {
  sb: SupabaseClient;
  perfil: Perfil;
  secciones: Seccion[];
}) {
  return (
    <>
      <section className="tarjeta" aria-labelledby="titulo-inicio">
        <h2 id="titulo-inicio">Hola, {nombreCorto(perfil)}</h2>
        <dl className="datos">
          <dt>Tu sección</dt>
          <dd>{secciones.map((s) => s.nombre).join(', ')}</dd>
          {perfil.carrera && (
            <>
              <dt>Carrera</dt>
              <dd>{NOMBRE_CARRERA[perfil.carrera]}</dd>
            </>
          )}
        </dl>
      </section>
      {secciones.map((s) => (
        <TemasEstudiante key={s.id} sb={sb} seccionId={s.id} nombre={s.nombre} />
      ))}
    </>
  );
}
