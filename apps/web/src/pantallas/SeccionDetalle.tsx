import type { SupabaseClient } from '@supabase/supabase-js';
import { CalendarCheck, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { estudiantesDeSeccion, type EstudianteSeccion, type SeccionConConteo } from '../datos.ts';
import { EstudiantesSeccion } from './EstudiantesSeccion.tsx';
import { Selector } from './Selector.tsx';
import { TemasSeccion } from './TemasSeccion.tsx';

export type VistaSeccion = 'temas' | 'estudiantes';

/** Una sección, en dos vistas: qué temas están abiertos y quiénes son sus estudiantes. */
export function SeccionDetalle({
  sb,
  seccion,
  vistaInicial,
  onVolver,
}: {
  sb: SupabaseClient;
  seccion: SeccionConConteo;
  vistaInicial: VistaSeccion;
  onVolver: () => void;
}) {
  const [vista, setVista] = useState(vistaInicial);
  const [modalidad, setModalidad] = useState(seccion.modalidad);
  const [estudiantes, setEstudiantes] = useState<EstudianteSeccion[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let vivo = true;
    estudiantesDeSeccion(sb, seccion.id).then(
      (e) => {
        if (!vivo) return;
        setEstudiantes(e);
        setError(null);
      },
      (e: unknown) => {
        if (vivo) setError(e instanceof Error ? e.message : 'No se pudo cargar la lista.');
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, seccion.id, version]);

  return (
    <>
      <div className="acciones barra">
        <button type="button" className="boton" onClick={onVolver}>
          ← Mis secciones
        </button>
      </div>
      <div className="encabezado-seccion">
        <h2>{seccion.nombre}</h2>
        <Selector
          etiqueta="Vista de la sección"
          valor={vista}
          onElegir={setVista}
          opciones={[
            {
              valor: 'temas',
              texto: (
                <>
                  <CalendarCheck /> Temas y fechas
                </>
              ),
            },
            {
              valor: 'estudiantes',
              texto: (
                <>
                  <Users /> Estudiantes {estudiantes && `(${estudiantes.length})`}
                </>
              ),
            },
          ]}
        />
      </div>
      {vista === 'temas' ? (
        <TemasSeccion sb={sb} seccionId={seccion.id} modalidad={modalidad} onModalidad={setModalidad} />
      ) : (
        <EstudiantesSeccion
          sb={sb}
          seccionId={seccion.id}
          estudiantes={estudiantes}
          error={error}
          onError={setError}
          onCambio={() => setVersion((v) => v + 1)}
        />
      )}
    </>
  );
}
