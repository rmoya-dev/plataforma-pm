import type { SupabaseClient } from '@supabase/supabase-js';
import { Award, BookOpen, ListChecks } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useAtras } from '../atras.ts';
import { NOMBRE_CARRERA, nombreCorto, type Perfil, type Seccion } from '../datos.ts';
import type { Actividad, Tema } from '../temas.ts';
import { Certificacion } from './Certificacion.tsx';
import { Constancias } from './Constancias.tsx';
import { EjerciciosTema } from './EjerciciosTema.tsx';
import { MisNotas } from './MisNotas.tsx';
import { SalaEstudiante } from './SalaEstudiante.tsx';
import { TemasEstudiante } from './TemasEstudiante.tsx';

/** El aviso de reto relámpago aparece sobre cualquier pantalla del estudiante. */
export function InicioEstudiante(props: { sb: SupabaseClient; perfil: Perfil; secciones: Seccion[] }) {
  const { sb, secciones } = props;
  const [enSala, setEnSala] = useState<string | null>(null);
  const [abierto, setAbierto] = useState<Abierto | null>(null);
  const [pestana, setPestana] = useState<Pestana>('temas');
  const capa = enSala !== null ? 'sala' : abierto ? 'actividad' : pestana !== 'temas' ? 'pestana' : null;
  // En un reto en vivo «Atrás» no hace nada: un toque sin querer no debe sacar a nadie. Se sale con la X.
  useAtras(
    capa,
    capa === 'sala'
      ? null
      : () => {
          if (abierto) setAbierto(null);
          else setPestana('temas');
        },
  );
  const altura = useRef(0);
  useEffect(() => {
    window.scrollTo(0, enSala === null ? altura.current : 0);
  }, [enSala]);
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
            onEntrar={() => {
              if (enSala === null) altura.current = window.scrollY;
              setEnSala(s.id);
            }}
            onSalir={() => setEnSala(null)}
            onPracticar={(tema) => {
              altura.current = 0;
              setAbierto({ tema, actividad: 'certificacion', ejercicio: 0, seccionId: s.id });
              setEnSala(null);
            }}
          />
        ))}
      {/* No se quita de la página: al volver de la sala, el ejercicio que estaba resolviendo sigue como lo dejó. */}
      <div className={enSala === null ? undefined : 'en-pausa'}>
        <Contenido {...props} abierto={abierto} setAbierto={setAbierto} pestana={pestana} setPestana={setPestana} />
      </div>
    </>
  );
}

interface Abierto {
  tema: Tema;
  actividad: Actividad;
  ejercicio: number;
  seccionId: string;
}

const PESTANAS = [
  { id: 'temas', texto: 'Mis temas', Icono: BookOpen },
  { id: 'notas', texto: 'Mis notas', Icono: ListChecks },
  { id: 'constancias', texto: 'Constancias', Icono: Award },
] as const;
type Pestana = (typeof PESTANAS)[number]['id'];

function Contenido({
  sb,
  perfil,
  secciones,
  abierto,
  setAbierto,
  pestana,
  setPestana,
}: {
  sb: SupabaseClient;
  perfil: Perfil;
  secciones: Seccion[];
  abierto: Abierto | null;
  setAbierto: (a: Abierto | null) => void;
  pestana: Pestana;
  setPestana: (p: Pestana) => void;
}) {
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
  if (pestana === 'constancias') return <Constancias sb={sb} seccionId={s.id} estudianteId={estudianteId} />;
  if (pestana === 'notas') return <MisNotas sb={sb} seccionId={s.id} estudianteId={estudianteId} />;
  return (
    <TemasEstudiante
      sb={sb}
      seccionId={s.id}
      nombre={s.nombre}
      estudianteId={estudianteId}
      onAbrir={onAbrir}
      onConstancias={onConstancias}
    />
  );
}
