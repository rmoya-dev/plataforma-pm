import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { certificacionDeTema } from '../certificaciones.ts';
import { cargarClase, contarSituaciones, haceCuanto, type FilaClase, type Situacion } from '../clase.ts';
import { Selector } from './Selector.tsx';

const CADA_MS = 5000;

/** Quién no entró, quién va en qué reto y quién terminó. Se actualiza solo mientras está a la vista. */
export function AvanceClase({ sb, seccionId, tema }: { sb: SupabaseClient; seccionId: string; tema: number }) {
  const [datos, setDatos] = useState<{ filas: FilaClase[]; ahora: Date } | null>(null);
  const [sinConexion, setSinConexion] = useState(false);
  const [ver, setVer] = useState<Situacion | 'todos'>('todos');

  useEffect(() => {
    let vivo = true;
    let espera: ReturnType<typeof setTimeout> | undefined;
    async function consultar() {
      // Con la pestaña oculta no se consulta; al volver, se actualiza en el siguiente turno.
      if (!document.hidden) {
        try {
          const paquete = await certificacionDeTema(tema)?.cargar();
          const filas = paquete ? await cargarClase(sb, seccionId, paquete.contenido) : [];
          if (!vivo) return;
          setDatos({ filas, ahora: new Date() });
          setSinConexion(false);
        } catch {
          if (vivo) setSinConexion(true);
        }
      }
      if (vivo) espera = setTimeout(() => void consultar(), CADA_MS);
    }
    void consultar();
    return () => {
      vivo = false;
      clearTimeout(espera);
    };
  }, [sb, seccionId, tema]);

  const aviso = sinConexion && (
    <p className="aviso aviso-pendiente" role="status">
      Sin conexión. Seguimos intentando{datos ? '; lo que ves puede estar desactualizado' : ''}.
    </p>
  );
  if (!datos) return aviso || <p>Cargando…</p>;
  const { filas, ahora } = datos;
  if (filas.length === 0) return <p>Esta sección no tiene estudiantes. Importa la lista en «Mis secciones».</p>;

  const n = contarSituaciones(filas);
  const visibles = ver === 'todos' ? filas : filas.filter((f) => f.situacion === ver);
  return (
    <>
      {aviso}
      <div className="modos-cuatro">
        <Selector
          etiqueta="Estudiantes que se muestran"
          valor={ver}
          onElegir={setVer}
          opciones={[
            { valor: 'todos', texto: `Todos (${filas.length})` },
            { valor: 'sin-entrar', texto: `Sin entrar (${n['sin-entrar']})` },
            { valor: 'en-curso', texto: `En curso (${n['en-curso']})` },
            { valor: 'completa', texto: `Completaron (${n.completa})` },
          ]}
        />
      </div>
      <p className="nota">
        Se actualiza solo cada pocos segundos. Muestra nombres completos: evita proyectar esta lista.
      </p>
      {visibles.length === 0 ? (
        <p>Nadie en este grupo.</p>
      ) : (
        <ul className="filas" aria-label="Avance por estudiante">
          {visibles.map((f) => (
            <li key={f.matriculaId} className="fila-clase">
              <span className="lista-titulo">{f.nombre}</span>
              {f.situacion === 'sin-entrar' ? (
                <span className="nota">{f.tieneCuenta ? 'Sin entrar' : 'Aún no ingresa a la plataforma'}</span>
              ) : (
                <>
                  <progress max={f.totalRetos} value={f.retos} aria-label={`Avance de ${f.nombre}`} />
                  <span>
                    {f.fase ? `Fase ${f.fase.numero}, ${f.fase.nombre} · ` : 'Completó · '}
                    {f.retos} de {f.totalRetos} retos
                  </span>
                  {f.ultimaActividad && (
                    <span className="nota">Última actividad: {haceCuanto(f.ultimaActividad, ahora)}</span>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
