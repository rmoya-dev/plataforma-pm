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

const PESTANAS = [
  { id: 'secciones', texto: 'Mis secciones', Icono: GraduationCap, soloAdmin: false },
  { id: 'vivo', texto: 'En vivo', Icono: Zap, soloAdmin: false },
  { id: 'calificar', texto: 'Calificar', Icono: ClipboardCheck, soloAdmin: false },
  { id: 'notas', texto: 'Notas', Icono: ListChecks, soloAdmin: false },
  { id: 'ejercicios', texto: 'Ejercicios', Icono: PencilLine, soloAdmin: false },
  { id: 'certificaciones', texto: 'Certificaciones', Icono: Award, soloAdmin: false },
  { id: 'periodos', texto: 'Periodos', Icono: CalendarDays, soloAdmin: true },
  { id: 'docentes', texto: 'Docentes', Icono: UserCog, soloAdmin: true },
] as const;
type Pestana = (typeof PESTANAS)[number]['id'];

/** Secciones, entregas y ejercicios para todo docente; periodos y docentes, solo para la administradora. */
export function PanelDocente({ sb, perfil }: { sb: SupabaseClient; perfil: Perfil }) {
  const [pestana, setPestana] = useState<Pestana>('secciones');
  const esAdmin = perfil.rol === 'administrador';

  return (
    <>
      <nav className="menu-docente" aria-label={esAdmin ? 'Administración' : 'Panel docente'}>
        {PESTANAS.filter((p) => esAdmin || !p.soloAdmin).map((p) => (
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
      </nav>
      {pestana === 'secciones' && <InicioDocente sb={sb} perfil={perfil} />}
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
