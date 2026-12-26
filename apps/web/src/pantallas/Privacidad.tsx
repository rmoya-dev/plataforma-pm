import { useEffect } from 'react';

/** Dirección pública del aviso completo. Google la pide para publicar el ingreso. */
export const RUTA_PRIVACIDAD = '/privacidad';

/**
 * Aviso de privacidad completo (Ley 29733), visible sin iniciar sesión.
 * BORRADOR: el texto y los datos pendientes están en docs/AVISO_PRIVACIDAD.md. Si cambia uno, se cambia el otro.
 */
export function Privacidad() {
  useEffect(() => {
    const anterior = document.title;
    document.title = 'Aviso de privacidad · Plataforma PM';
    return () => {
      document.title = anterior;
    };
  }, []);

  return (
    <article className="tarjeta" aria-labelledby="titulo-privacidad">
      <p className="etiqueta-borrador">Borrador pendiente de aprobación por la Universidad</p>
      <h2 id="titulo-privacidad">Aviso de privacidad</h2>
      <p>Este aviso vale para estudiantes y docentes que usan la plataforma.</p>

      <h3>Para qué usamos tus datos</h3>
      <p>
        La plataforma apoya el curso de Pensamiento Matemático: muestra los temas y ejercicios de cada sección, recibe
        las entregas y permite que el docente las califique. La Universidad debe confirmar quién figura como responsable
        de los datos.
      </p>

      <h3>Qué recibimos de Google</h3>
      <p>
        Al ingresar con tu cuenta de la Universidad, Google nos entrega tu nombre, tu correo y la dirección de tu foto
        de perfil. Los usamos solo para identificarte. La foto de perfil no se muestra en la plataforma. No recibimos tu
        contraseña ni accedemos a tus correos, archivos o contactos.
      </p>

      <h3>Qué guardamos</h3>
      <ul>
        <li>
          <strong>De todos:</strong> nombre, correo institucional y la fecha en que aceptaste este aviso.
        </li>
        <li>
          <strong>De los estudiantes:</strong> carrera, sección, avance, la última vez que tuvieron abierta cada
          certificación, respuestas, fotos de los ejercicios entregados, notas y comentarios.
        </li>
        <li>
          <strong>De los docentes:</strong> secciones, ejercicios propios, las calificaciones que registran, los cargos
          que tuvieron en la plataforma con sus fechas y el último día en que la usaron (solo el día, no la hora ni el
          tiempo de uso).
        </li>
      </ul>
      <p>
        El correo puede contener tu número de DNI; por eso no lo mostramos a tus compañeros. No pedimos teléfono,
        dirección ni ubicación. Las fotos se procesan en tu dispositivo antes de enviarse, lo que elimina los datos
        ocultos de la cámara.
      </p>

      <h3>Quién los ve</h3>
      <p>
        Los datos de un estudiante los ven su docente y la administradora de la plataforma. Sus compañeros solo ven su
        nombre y la inicial de su apellido en las actividades en grupo. No vendemos los datos ni los usamos para
        publicidad.
      </p>
      <p>
        Los datos de un docente los ve la administradora. El responsable de asignatura del periodo ve su nombre, correo,
        último día de uso y totales por sección, como cuántos temas abrió o cuántas entregas faltan calificar; no ve
        notas ni nombres de estudiantes de otros docentes. Sirve para acompañar el curso, no para evaluar al docente.
      </p>

      <h3>Dónde están</h3>
      <p>
        En Supabase, un servicio en la nube con servidores fuera del Perú. La página se publica con Cloudflare y el
        ingreso usa Google. No los compartimos con nadie más.
      </p>

      <h3>Cuánto tiempo</h3>
      <p>La Universidad debe confirmar el plazo. Al cumplirse, los datos se eliminan.</p>

      <h3>Tus derechos</h3>
      <p>
        Puedes pedir ver, corregir o eliminar tus datos, u oponerte a su uso. Por ahora, habla con tu docente; aquí se
        publicará el correo de contacto que indique la Universidad.
      </p>

      <h3>Si no aceptas</h3>
      <p>
        No guardaremos tu avance ni tus entregas en la plataforma. Conversa con tu docente sobre cómo cumplir las
        actividades.
      </p>

      <p>
        <a className="enlace" href="/">
          Volver al inicio
        </a>
      </p>
    </article>
  );
}
