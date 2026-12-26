import type { SupabaseClient } from '@supabase/supabase-js';
import {
  CalendarDays,
  ChartNoAxesColumn,
  ClipboardCheck,
  GraduationCap,
  ListChecks,
  PencilLine,
  Presentation,
  UserCog,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { useAtras } from '../atras.ts';
import type { Perfil } from '../datos.ts';
import { Periodos } from './Administracion.tsx';
import { Banco } from './Banco.tsx';
import { Calificar } from './Calificar.tsx';
import { Clase } from './Clase.tsx';
import { Curso } from './Curso.tsx';
import { Docentes } from './Docentes.tsx';
import { InicioDocente } from './InicioDocente.tsx';
import { Notas } from './Notas.tsx';
import { SalaDocente } from './SalaDocente.tsx';

type Acceso = 'todos' | 'responsable' | 'administrador';

/** En el orden en que se usan: preparar, dar la clase y revisar. */
const GRUPOS = [
  {
    titulo: 'Preparar',
    pestanas: [
      { id: 'secciones', acceso: 'todos', texto: 'Mis secciones', Icono: GraduationCap },
      { id: 'ejercicios', acceso: 'todos', texto: 'Ejercicios', Icono: PencilLine },
    ],
  },
  {
    titulo: 'En clase',
    pestanas: [
      { id: 'clase', acceso: 'todos', texto: 'Clase', Icono: Presentation },
      { id: 'vivo', acceso: 'todos', texto: 'En vivo', Icono: Zap },
    ],
  },
  {
    titulo: 'Revisar',
    pestanas: [
      { id: 'calificar', acceso: 'todos', texto: 'Calificar', Icono: ClipboardCheck },
      { id: 'notas', acceso: 'todos', texto: 'Notas', Icono: ListChecks },
    ],
  },
  {
    titulo: 'Administrar',
    pestanas: [
      { id: 'curso', acceso: 'responsable', texto: 'Cómo va el curso', Icono: ChartNoAxesColumn },
      { id: 'periodos', acceso: 'administrador', texto: 'Periodos', Icono: CalendarDays },
      { id: 'docentes', acceso: 'responsable', texto: 'Docentes', Icono: UserCog },
    ],
  },
] as const;
type Pestana = (typeof GRUPOS)[number]['pestanas'][number]['id'];

/** Secciones, entregas y ejercicios para todo docente; el curso, periodos y docentes, solo para quien coordina o administra. */
export function PanelDocente({ sb, perfil }: { sb: SupabaseClient; perfil: Perfil }) {
  const [pestana, setPestana] = useState<Pestana>('secciones');
  useAtras(pestana === 'secciones' ? null : pestana, () => setPestana('secciones'));
  const esAdmin = perfil.rol === 'administrador';
  const permitido = (acceso: Acceso) =>
    acceso === 'todos' || esAdmin || (acceso === 'responsable' && perfil.responsable);
  const grupos = GRUPOS.map((g) => ({ ...g, pestanas: g.pestanas.filter((p) => permitido(p.acceso)) })).filter(
    (g) => g.pestanas.length > 0,
  );

  return (
    <>
      <nav className="menu-docente" aria-label={esAdmin ? 'Administración' : 'Panel docente'}>
        {grupos.map((g) => (
          <div key={g.titulo} className="menu-grupo" role="group" aria-label={g.titulo}>
            <span className="menu-titulo" aria-hidden="true">
              {g.titulo}
            </span>
            {g.pestanas.map((p) => (
              <button
                key={p.id}
                type="button"
                className="menu-opcion"
                aria-current={pestana === p.id ? 'page' : undefined}
                onClick={() => setPestana(p.id)}
              >
                <p.Icono />
                <span>{p.texto}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>
      {pestana === 'secciones' && <InicioDocente sb={sb} perfil={perfil} onCalificar={() => setPestana('calificar')} />}
      {pestana === 'vivo' && <SalaDocente sb={sb} perfil={perfil} />}
      {pestana === 'calificar' && <Calificar sb={sb} perfil={perfil} />}
      {pestana === 'notas' && <Notas sb={sb} perfil={perfil} />}
      {pestana === 'ejercicios' && <Banco sb={sb} perfil={perfil} />}
      {pestana === 'clase' && <Clase sb={sb} perfil={perfil} />}
      {pestana === 'curso' && <Curso sb={sb} />}
      {pestana === 'periodos' && <Periodos sb={sb} />}
      {pestana === 'docentes' && <Docentes sb={sb} esAdmin={esAdmin} />}
    </>
  );
}
