import { Lock } from 'lucide-react';
import { fechaHora, type Entrega } from '../entregas.ts';

/** Estado de una entrega para el estudiante: recibida, o con nota y comentario. */
export function ResultadoEntrega({ entrega: e }: { entrega: Entrega }) {
  if (e.nota === null)
    return (
      <p className="aviso aviso-ok">
        {e.confirmado_en ? (
          <>
            <Lock /> <strong>Envío confirmado</strong> el {fechaHora(e.confirmado_en)}. Tu docente todavía no lo
            califica.
          </>
        ) : (
          <>
            <strong>Enviado</strong> el {fechaHora(e.enviado_en)}, sin confirmar.
          </>
        )}
      </p>
    );
  return (
    <div className="aviso aviso-ok">
      <p className="nota-final">
        Nota: <strong>{e.nota}</strong> / 20
      </p>
      {e.comentario && (
        <p className="texto">
          <strong>Comentario de tu docente:</strong> {e.comentario}
        </p>
      )}
    </div>
  );
}
