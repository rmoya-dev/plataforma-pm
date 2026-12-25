import type { SupabaseClient } from '@supabase/supabase-js';
import { Fragment, useMemo, useState } from 'react';
import { NOMBRE_CARRERA, nombreCorto, type Perfil, type Seccion } from '../datos.ts';
import type { Actividad, Tema } from '../temas.ts';
import { Certificacion } from './Certificacion.tsx';
import { Constancias } from './Constancias.tsx';
import { EjerciciosTema } from './EjerciciosTema.tsx';
import { MisEntregas } from './MisEntregas.tsx';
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
  const [abierto, setAbierto] = useState<{ tema: Tema; actividad: Actividad; seccionId: string } | null>(null);
  const guardado = useMemo(
    () => (abierto ? { sb, seccionId: abierto.seccionId, estudianteId: perfil.id } : null),
    [sb, abierto, perfil.id],
  );

  if (abierto?.actividad === 'certificacion') {
    return <Certificacion tema={abierto.tema} guardado={guardado} onVolver={() => setAbierto(null)} />;
  }

  if (abierto) {
    return (
      <EjerciciosTema
        sb={sb}
        tema={abierto.tema}
        seccionId={abierto.seccionId}
        estudianteId={perfil.id}
        onVolver={() => setAbierto(null)}
      />
    );
  }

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
        <Fragment key={s.id}>
          <TemasEstudiante
            sb={sb}
            seccionId={s.id}
            nombre={s.nombre}
            estudianteId={perfil.id}
            onAbrir={(tema, actividad) => setAbierto({ tema, actividad, seccionId: s.id })}
          />
          <Constancias sb={sb} seccionId={s.id} estudianteId={perfil.id} />
          <MisEntregas sb={sb} seccionId={s.id} estudianteId={perfil.id} />
        </Fragment>
      ))}
    </>
  );
}
