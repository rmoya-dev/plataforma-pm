import type { Certificacion } from '@pm/engine';
import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { certificacionDeTema } from '../certificaciones.ts';
import { cargarClase, contarSituaciones, haceCuanto, type FilaClase, type Situacion } from '../clase.ts';
import { Cuadraditos } from './Cuadraditos.tsx';
import { DondeVan } from './DondeVan.tsx';
import { Selector } from './Selector.tsx';

const CADA_MS = 5000;

/** Quién no entró, quién va en qué reto y quién terminó. Se actualiza solo mientras está a la vista. */
export function AvanceClase({ sb, seccionId, tema }: { sb: SupabaseClient; seccionId: string; tema: number }) {
  const [datos, setDatos] = useState<{ filas: FilaClase[]; contenido: Certificacion | null; ahora: Date } | null>(null);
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
          setDatos({ filas, contenido: paquete?.contenido ?? null, ahora: new Date() });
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
  const { filas, contenido, ahora } = datos;
  if (filas.length === 0) return <p>Esta sección no tiene estudiantes. Importa la lista en «Mis secciones».</p>;

  const n = contarSituaciones(filas);
  const sabeConectados = filas.some((f) => f.conectado !== null);
  const conectados = filas.filter((f) => f.conectado).length;
  const visibles = ver === 'todos' ? filas : filas.filter((f) => f.situacion === ver);
  return (
    <>
      {aviso}
      {sabeConectados && (
        <p className="conectados-total">
          <Conexion si={conectados > 0} />
          <strong>
            {conectados} de {filas.length}
          </strong>{' '}
          {conectados === 1 ? 'conectado' : 'conectados'} ahora
        </p>
      )}
      {contenido && <DondeVan contenido={contenido} filas={filas} />}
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
            <li key={f.matriculaId} className={`fila-clase fila-${f.conectado ? 'conectada' : 'desconectada'}`}>
              <span className="fila-quien">
                <Conexion si={f.conectado === true} />
                <span>
                  <span className="lista-titulo">{f.nombre}</span>
                  <span className="nota">
                    {f.situacion === 'sin-entrar'
                      ? f.tieneCuenta
                        ? 'Sin entrar'
                        : 'Aún no ingresa a la plataforma'
                      : f.conectado
                        ? 'Conectado'
                        : `${f.conectado === false ? 'Desconectado · ' : ''}Última actividad: ${haceCuanto(f.ultimaActividad ?? ahora.toISOString(), ahora)}`}
                  </span>
                </span>
              </span>
              <Cuadraditos hechos={f.hechos} posicion={f.posicion} />
              <span className="fila-detalle">
                {f.situacion === 'completa'
                  ? 'Completó · '
                  : f.fase
                    ? `Fase ${f.fase.numero}, ${f.fase.nombre} · `
                    : ''}
                {f.retos} de {f.totalRetos} retos
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** Lleno si está conectado y hueco si no: se distingue también sin ver el color. */
function Conexion({ si }: { si: boolean }) {
  return <span className={`conexion ${si ? 'conexion-si' : ''}`} aria-hidden="true" />;
}
