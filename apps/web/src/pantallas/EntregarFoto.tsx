import type { SupabaseClient } from '@supabase/supabase-js';
import { Camera, Send } from 'lucide-react';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { entregar, rutaDeFoto, type Entrega, type FotoLista } from '../entregas.ts';
import { MAX_FOTOS, prepararFoto } from '../fotos.ts';
import { ElegirArchivo } from './ElegirArchivo.tsx';

type FotoConVista = FotoLista & { vista: string };

/** Elegir fotos, revisarlas y enviarlas. Si falla la conexión, las fotos siguen aquí para reintentar. */
export function EntregarFoto({
  sb,
  ejercicioId,
  titulo,
  seccionId,
  estudianteId,
  anterior,
  onEntregado,
  onPendientes,
}: {
  sb: SupabaseClient;
  ejercicioId: string;
  titulo: string;
  seccionId: string;
  estudianteId: string;
  anterior: Entrega | undefined;
  onEntregado: () => void;
  /** Avisa si hay fotos elegidas que todavía no se envían. */
  onPendientes: (hay: boolean) => void;
}) {
  const [fotos, setFotos] = useState<FotoConVista[]>([]);
  const [estado, setEstado] = useState<'listo' | 'preparando' | 'enviando'>('listo');
  const [error, setError] = useState<string | null>(null);
  const vistas = useRef(new Set<string>());
  const hayPendientes = fotos.length > 0;

  useEffect(() => {
    const creadas = vistas.current;
    return () => creadas.forEach((v) => URL.revokeObjectURL(v));
  }, []);

  // Evita perder las fotos al cerrar la página por error.
  useEffect(() => {
    if (!hayPendientes) return;
    const avisar = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', avisar);
    return () => window.removeEventListener('beforeunload', avisar);
  }, [hayPendientes]);

  useEffect(() => onPendientes(hayPendientes), [hayPendientes, onPendientes]);

  async function elegir(e: ChangeEvent<HTMLInputElement>) {
    const archivos = [...(e.target.files ?? [])];
    e.target.value = '';
    if (archivos.length === 0) return;
    const libres = MAX_FOTOS - fotos.length;
    setError(archivos.length > libres ? `Puedes enviar hasta ${MAX_FOTOS} fotos por ejercicio.` : null);
    setEstado('preparando');
    try {
      const nuevas: FotoConVista[] = [];
      for (const a of archivos.slice(0, libres)) {
        const blob = await prepararFoto(a);
        const vista = URL.createObjectURL(blob);
        vistas.current.add(vista);
        nuevas.push({ ruta: rutaDeFoto(seccionId, estudianteId), blob, subida: false, vista });
      }
      setFotos((f) => [...f, ...nuevas]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo leer la foto.');
    } finally {
      setEstado('listo');
    }
  }

  async function enviar() {
    setEstado('enviando');
    setError(null);
    try {
      await entregar(sb, { ejercicioId, seccionId, fotos, anteriores: anterior?.fotos ?? [] });
      setFotos([]);
      onEntregado();
    } catch (err) {
      const motivo = err instanceof Error ? err.message : '';
      setError(
        /fetch|network|load failed|timeout/i.test(motivo) || !motivo
          ? 'No se pudo enviar. Tus fotos siguen aquí: revisa tu conexión y vuelve a pulsar «Enviar».'
          : motivo,
      );
    } finally {
      setEstado('listo');
    }
  }

  const ocupado = estado !== 'listo';
  return (
    <div className="entregar">
      {fotos.length < MAX_FOTOS && (
        <ElegirArchivo
          etiqueta={anterior ? 'Cambiar las fotos' : 'Foto de tu desarrollo'}
          icono={<Camera />}
          accion={anterior ? 'Cambiar las fotos' : 'Toma o elige la foto de tu desarrollo'}
          ayuda={
            <>
              Hasta {MAX_FOTOS} fotos, con buena luz. Fotografía solo tu hoja, sin personas ni documentos.
              {anterior && ' Las nuevas reemplazan a las que enviaste.'}
            </>
          }
          accept="image/*"
          multiple
          disabled={ocupado}
          onElegir={(e) => void elegir(e)}
        />
      )}
      {fotos.length > 0 && (
        <ul className="miniaturas" aria-label={`Fotos por enviar de ${titulo}`}>
          {fotos.map((f, i) => (
            <li key={f.ruta}>
              <img src={f.vista} alt={`Foto ${i + 1} por enviar`} />
              <button
                type="button"
                className="boton"
                disabled={ocupado}
                aria-label={`Quitar foto ${i + 1}`}
                onClick={() => setFotos((l) => l.filter((x) => x.ruta !== f.ruta))}
              >
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}
      {estado === 'preparando' && <p role="status">Preparando la foto…</p>}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {fotos.length > 0 && (
        <button
          type="button"
          className="boton boton-principal boton-ancho"
          disabled={ocupado}
          onClick={() => void enviar()}
        >
          {estado === 'enviando' ? (
            'Enviando… no cierres esta página'
          ) : (
            <>
              <Send /> Enviar
            </>
          )}
        </button>
      )}
    </div>
  );
}
