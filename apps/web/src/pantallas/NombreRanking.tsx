import type { SupabaseClient } from '@supabase/supabase-js';
import { useState } from 'react';
import { apellidoProbable, elegirNombreRanking } from '../relampago.ts';

/** Google entrega el nombre completo sin separar: la persona corrige cuál es cuál. */
export function NombreRanking({
  sb,
  palabras: recibidas,
  onListo,
  onCancelar,
}: {
  sb: SupabaseClient;
  palabras: string[];
  onListo: () => void;
  onCancelar: () => void;
}) {
  // La cuenta institucional suele traer el nombre en mayúsculas.
  const palabras = recibidas.map((p) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase());
  const [nombre, setNombre] = useState(1);
  const [apellido, setApellido] = useState(() => apellidoProbable(palabras));
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inicial = (palabras[apellido - 1] ?? '').charAt(0).toUpperCase();

  async function confirmar() {
    setGuardando(true);
    setError(null);
    try {
      await elegirNombreRanking(sb, nombre, apellido);
      onListo();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo guardar.');
      setGuardando(false);
    }
  }

  const grupo = (titulo: string, clave: string, valor: number, cambiar: (n: number) => void) => (
    <fieldset className="opciones palabras">
      <legend className="etiqueta">{titulo}</legend>
      {palabras.map((p, i) => (
        <label key={i} className={`opcion ${valor === i + 1 ? 'opcion-elegida' : ''}`}>
          <input type="radio" name={clave} checked={valor === i + 1} onChange={() => cambiar(i + 1)} />
          <span>{p}</span>
        </label>
      ))}
    </fieldset>
  );

  return (
    <div>
      <h3>¿Cómo apareces en el ranking?</h3>
      <p>Tus compañeros verán solo tu nombre y la inicial de tu apellido.</p>
      {grupo('Tu nombre', 'nombre-ranking', nombre, setNombre)}
      {grupo('Tu primer apellido', 'apellido-ranking', apellido, setApellido)}
      <p>
        Aparecerás como{' '}
        <strong>
          {palabras[nombre - 1]} {inicial}.
        </strong>
      </p>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button
        type="button"
        className="boton boton-principal boton-ancho"
        disabled={guardando || nombre === apellido}
        onClick={() => void confirmar()}
      >
        {guardando ? 'Guardando…' : 'Guardar'}
      </button>
      <button type="button" className="boton boton-ancho" disabled={guardando} onClick={onCancelar}>
        Dejarlo como estaba
      </button>
    </div>
  );
}
