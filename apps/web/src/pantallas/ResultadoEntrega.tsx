import { fechaHora, type Entrega } from '../entregas.ts';

/** Estado de una entrega para el estudiante: recibida, o con nota y comentario. */
export function ResultadoEntrega({ entrega: e }: { entrega: Entrega }) {
  if (e.nota === null)
    return (
      <p className="aviso aviso-ok">
        <strong>Entregado</strong> el {fechaHora(e.enviado_en)}. Tu docente todavía no lo califica.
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
