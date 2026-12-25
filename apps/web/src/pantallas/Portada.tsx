import type { SupabaseClient } from '@supabase/supabase-js';
import { GOOGLE_HABILITADO } from '../supabase.ts';
import { Ingreso } from './Ingreso.tsx';
import { RUTA_PRIVACIDAD } from './Privacidad.tsx';

/** Página de inicio pública: explica qué es la plataforma y permite ingresar. */
export function Portada({ sb }: { sb: SupabaseClient }) {
  return (
    <>
      <p className="presentacion">
        Practica Pensamiento Matemático con casos de Derecho y Psicología, a tu ritmo y desde tu celular.
      </p>
      <Ingreso sb={sb} />
      <section className="tarjeta" aria-labelledby="titulo-que-es">
        <h2 id="titulo-que-es">Qué puedes hacer aquí</h2>
        <ul>
          <li>
            <strong>Entender el tema</strong> con teoría breve, gráficas que puedes mover y retos paso a paso.
          </li>
          <li>
            <strong>Practicar y entregar</strong> ejercicios: resuélvelos en papel y envía una foto.
          </li>
          <li>
            <strong>Recibir tu nota</strong> y el comentario de tu docente.
          </li>
        </ul>
        <p className="nota">
          Es un recurso de apoyo para estudiantes y docentes del curso en la Universidad Continental. Necesitas tu
          cuenta institucional y que tu docente te agregue a su sección.
          {GOOGLE_HABILITADO && ' Google solo nos entrega tu nombre, tu correo y tu foto de perfil.'}{' '}
          <a className="enlace" href={RUTA_PRIVACIDAD}>
            Cómo cuidamos tus datos
          </a>
        </p>
      </section>
    </>
  );
}
