import type { SupabaseClient } from '@supabase/supabase-js';
import { Award, BookOpen, ListChecks } from 'lucide-react';
import { useMemo, useState } from 'react';
import { NOMBRE_CARRERA, nombreCorto, type Perfil, type Seccion } from '../datos.ts';
import type { Actividad, Tema } from '../temas.ts';
import { Certificacion } from './Certificacion.tsx';
import { Constancias } from './Constancias.tsx';
import { EjerciciosTema } from './EjerciciosTema.tsx';
import { MiAvance } from './MiAvance.tsx';
import { MisEntregas } from './MisEntregas.tsx';
import { SalaEstudiante } from './SalaEstudiante.tsx';
import { TemasEstudiante } from './TemasEstudiante.tsx';

/** El aviso de reto relámpago aparece sobre cualquier pantalla del estudiante. */
export function InicioEstudiante(props: { sb: SupabaseClient; perfil: Perfil; secciones: Seccion[] }) {
  const { sb, secciones } = props;
  const [enSala, setEnSala] = useState<string | null>(null);
  return (
    <>
      {secciones
        .filter((s) => enSala === null || enSala === s.id)
        .map((s) => (
          <SalaEstudiante
            key={s.id}
            sb={sb}
            seccionId={s.id}
            dentro={enSala === s.id}
            onEntrar={() => setEnSala(s.id)}
            onSalir={() => setEnSala(null)}
          />
        ))}
      {enSala === null && <Contenido {...props} />}
    </>
  );
}

const PESTANAS = [
  { id: 'temas', texto: 'Mis temas', Icono: BookOpen },
  { id: 'notas', texto: 'Mis notas', Icono: ListChecks },
  { id: 'constancias', texto: 'Constancias', Icono: Award },
] as const;
type Pestana = (typeof PESTANAS)[number]['id'];

function Contenido({ sb, perfil, secciones }: { sb: SupabaseClient; perfil: Perfil; secciones: Seccion[] }) {
  const [pestana, setPestana] = useState<Pestana>('temas');
  const [abierto, setAbierto] = useState<{
    tema: Tema;
    actividad: Actividad;
    ejercicio: number;
    seccionId: string;
  } | null>(null);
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
        ejercicioInicial={abierto.ejercicio}
        onVolver={() => setAbierto(null)}
      />
    );
  }

  return (
    <>
      <section className="portada" aria-labelledby="titulo-inicio">
        <h2 id="titulo-inicio">{['Hola', nombreCorto(perfil)].filter(Boolean).join(', ')}</h2>
        <p>
          {secciones.map((s) => s.nombre).join(', ')}
          {perfil.carrera && ` · ${NOMBRE_CARRERA[perfil.carrera]}`}
        </p>
      </section>
      <nav className="modos modos-3 menu-estudiante" aria-label="Secciones de la página">
        {PESTANAS.map(({ id, texto, Icono }) => (
          <button
            key={id}
            type="button"
            aria-current={pestana === id ? 'page' : undefined}
            onClick={() => setPestana(id)}
          >
            <Icono /> {texto}
          </button>
        ))}
      </nav>
      {secciones.map((s) => (
        <SeccionEstudiante
          key={s.id}
          sb={sb}
          seccion={s}
          estudianteId={perfil.id}
          pestana={pestana}
          onConstancias={() => setPestana('constancias')}
          onAbrir={(tema, actividad, ejercicio = 0) => setAbierto({ tema, actividad, ejercicio, seccionId: s.id })}
        />
      ))}
    </>
  );
}

function SeccionEstudiante({
  sb,
  seccion: s,
  estudianteId,
  pestana,
  onConstancias,
  onAbrir,
}: {
  sb: SupabaseClient;
  seccion: Seccion;
  estudianteId: string;
  pestana: Pestana;
  onConstancias: () => void;
  onAbrir: (tema: Tema, actividad: Actividad, ejercicio?: number) => void;
}) {
  const [unidades, setUnidades] = useState<ReadonlySet<number> | null>(null);
  if (pestana === 'constancias') return <Constancias sb={sb} seccionId={s.id} estudianteId={estudianteId} />;
  if (pestana === 'notas')
    return (
      <div className="inicio-estudiante">
        <MiAvance sb={sb} seccionId={s.id} abiertas={unidades} />
        <MisEntregas sb={sb} seccionId={s.id} estudianteId={estudianteId} />
      </div>
    );
  return (
    <TemasEstudiante
      sb={sb}
      seccionId={s.id}
      nombre={s.nombre}
      estudianteId={estudianteId}
      onAbrir={onAbrir}
      onConstancias={onConstancias}
      onUnidades={setUnidades}
    />
  );
}
