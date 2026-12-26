import type { SupabaseClient } from '@supabase/supabase-js';
import { Award, CalendarDays, ClipboardCheck, GraduationCap, ListChecks, PencilLine, UserCog, Zap } from 'lucide-react';
import { useState } from 'react';
import type { Perfil } from '../datos.ts';
import { Docentes, Periodos } from './Administracion.tsx';
import { Banco } from './Banco.tsx';
import { Calificar } from './Calificar.tsx';
import { CertificacionesDocente } from './CertificacionesDocente.tsx';
import { InicioDocente } from './InicioDocente.tsx';
import { Notas } from './Notas.tsx';
import { SalaDocente } from './SalaDocente.tsx';

/** En el orden en que se usan: preparar, dar la clase y revisar. */
const GRUPOS = [
  {
    titulo: 'Preparar',
    soloAdmin: false,
    pestanas: [
      { id: 'secciones', texto: 'Mis secciones', Icono: GraduationCap },
      { id: 'ejercicios', texto: 'Ejercicios', Icono: PencilLine },
    ],
  },
  {
    titulo: 'En clase',
    soloAdmin: false,
    pestanas: [
      { id: 'certificaciones', texto: 'Certificaciones', Icono: Award },
      { id: 'vivo', texto: 'En vivo', Icono: Zap },
    ],
  },
  {
    titulo: 'Revisar',
    soloAdmin: false,
    pestanas: [
      { id: 'calificar', texto: 'Calificar', Icono: ClipboardCheck },
      { id: 'notas', texto: 'Notas', Icono: ListChecks },
    ],
  },
  {
    titulo: 'Administrar',
    soloAdmin: true,
    pestanas: [
      { id: 'periodos', texto: 'Periodos', Icono: CalendarDays },
      { id: 'docentes', texto: 'Docentes', Icono: UserCog },
    ],
  },
] as const;
type Pestana = (typeof GRUPOS)[number]['pestanas'][number]['id'];

/** Secciones, entregas y ejercicios para todo docente; periodos y docentes, solo para la administradora. */
export function PanelDocente({ sb, perfil }: { sb: SupabaseClient; perfil: Perfil }) {
  const [pestana, setPestana] = useState<Pestana>('secciones');
  const esAdmin = perfil.rol === 'administrador';

  return (
    <>
      <nav className="menu-docente" aria-label={esAdmin ? 'Administración' : 'Panel docente'}>
        {GRUPOS.filter((g) => esAdmin || !g.soloAdmin).map((g) => (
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
      {pestana === 'certificaciones' && <CertificacionesDocente sb={sb} />}
      {pestana === 'periodos' && <Periodos sb={sb} />}
      {pestana === 'docentes' && <Docentes sb={sb} />}
    </>
  );
}
