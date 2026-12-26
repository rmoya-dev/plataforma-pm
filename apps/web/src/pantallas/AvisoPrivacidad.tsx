import { useState } from 'react';
import { RUTA_PRIVACIDAD } from './Privacidad.tsx';

/**
 * Resumen del aviso de privacidad (Ley 29733), que se acepta antes de usar la plataforma.
 * BORRADOR: falta la aprobación de la Universidad. Texto completo y datos pendientes en docs/AVISO_PRIVACIDAD.md.
 */
export function AvisoPrivacidad({ onAceptar, onSalir }: { onAceptar: () => Promise<void>; onSalir: () => void }) {
  const [acepto, setAcepto] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function continuar() {
    setGuardando(true);
    setError(null);
    try {
      await onAceptar();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo guardar. Inténtalo de nuevo.');
      setGuardando(false);
    }
  }

  return (
    <section className="tarjeta" aria-labelledby="titulo-aviso">
      <p className="etiqueta-borrador">Borrador pendiente de aprobación por la Universidad</p>
      <h2 id="titulo-aviso">Aviso de privacidad</h2>
      <p>Para usar la plataforma del curso de Pensamiento Matemático guardamos solo lo necesario:</p>
      <ul>
        <li>tu nombre y tu correo institucional, que vienen de tu cuenta de la Universidad;</li>
        <li>si eres estudiante, tu carrera, para mostrarte los ejercicios que te corresponden y formar equipos;</li>
        <li>
          si eres estudiante, tu avance, la última vez que tuviste abierta cada certificación, tus respuestas y las
          fotos de los ejercicios que entregues;
        </li>
        <li>
          si eres docente, tus secciones, tus ejercicios, las calificaciones que registres, tus cargos en la plataforma
          y el último día en que la usaste; los ven la administradora y, salvo el historial de cargos, el responsable de
          asignatura.
        </li>
      </ul>
      <p>
        Los datos de un estudiante los ven su docente y la administradora de la plataforma. Sus compañeros solo ven su
        nombre y la inicial de su apellido en el ranking; nunca su correo.
      </p>
      <p>
        Los datos se guardan en un servicio en la nube, con servidores fuera del Perú. No se venden ni se usan para
        publicidad.
      </p>
      <p>
        Puedes pedir ver, corregir o eliminar tus datos.{' '}
        <a className="enlace" href={RUTA_PRIVACIDAD} target="_blank" rel="noopener">
          Leer el aviso completo (se abre en otra pestaña)
        </a>
      </p>

      <label className="casilla">
        <input type="checkbox" checked={acepto} onChange={(e) => setAcepto(e.target.checked)} />
        <span>Leí el aviso y acepto el uso de mis datos para las actividades del curso.</span>
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <div className="acciones">
        <button
          type="button"
          className="boton boton-principal"
          disabled={!acepto || guardando}
          onClick={() => void continuar()}
        >
          {guardando ? 'Guardando…' : 'Continuar'}
        </button>
        <button type="button" className="boton" onClick={onSalir}>
          No acepto, salir
        </button>
      </div>
    </section>
  );
}
