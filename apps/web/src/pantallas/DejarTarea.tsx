import { PencilLine } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { diaPeru, estadoApertura, rangoDeDias, type Apertura } from '../temas.ts';

/** Abre las tareas de un tema con sus fechas, o las cambia si ya están puestas. */
export function DejarTarea({
  titulo,
  previa,
  ocupado,
  onGuardar,
  onCerrar,
}: {
  titulo: string;
  previa: Apertura | undefined;
  ocupado: boolean;
  /** Devuelve si se guardó: si falla, las fechas elegidas siguen a la vista. */
  onGuardar: (rango: { abre_en: string; cierra_en: string | null }) => Promise<boolean>;
  onCerrar: (previa: Apertura) => Promise<boolean>;
}) {
  const [fechas, setFechas] = useState<{ abre: string; cierra: string } | null>(null);
  const estado = estadoApertura(previa, new Date());
  const vigente = previa && (estado === 'abierta' || estado === 'programada') ? previa : null;
  const accion = vigente ? 'Cambiar tarea' : 'Dejar tarea';
  const hoy = diaPeru(new Date());

  function desplegar() {
    setFechas(
      vigente
        ? {
            abre: diaPeru(new Date(vigente.abre_en)),
            cierra: vigente.cierra_en ? diaPeru(new Date(vigente.cierra_en)) : '',
          }
        : { abre: hoy, cierra: diaPeru(new Date(), 14) },
    );
  }

  async function guardar(e: FormEvent) {
    e.preventDefault();
    if (fechas && (await onGuardar(rangoDeDias(fechas.abre, fechas.cierra)))) setFechas(null);
  }

  async function cerrar() {
    if (vigente && (await onCerrar(vigente))) setFechas(null);
  }

  return (
    <>
      <button
        type="button"
        className="boton"
        aria-expanded={fechas !== null}
        aria-label={`${accion}: ${titulo}`}
        onClick={() => (fechas ? setFechas(null) : desplegar())}
      >
        <PencilLine /> {accion}
      </button>
      {fechas && (
        <form className="dejar-tarea" aria-label={`Fechas de la tarea: ${titulo}`} onSubmit={(e) => void guardar(e)}>
          <p className="nota nota-junta">Verán los ejercicios de este tema que tienes visibles en «Ejercicios».</p>
          <label className="nota">
            Se abre el
            <input
              type="date"
              className="campo"
              value={fechas.abre}
              onChange={(e) => setFechas({ ...fechas, abre: e.target.value })}
              required
            />
          </label>
          <label className="nota">
            Se cierra el (opcional)
            <input
              type="date"
              className="campo"
              value={fechas.cierra}
              min={fechas.abre > hoy ? fechas.abre : hoy}
              onChange={(e) => setFechas({ ...fechas, cierra: e.target.value })}
            />
          </label>
          <div className="acciones">
            <button type="submit" className="boton boton-principal" disabled={ocupado}>
              Guardar fechas
            </button>
            {vigente && (
              <button type="button" className="boton" disabled={ocupado} onClick={() => void cerrar()}>
                {estado === 'abierta' ? 'Cerrar tarea' : 'Quitar tarea'}
              </button>
            )}
          </div>
        </form>
      )}
    </>
  );
}
