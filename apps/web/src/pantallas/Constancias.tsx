import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import {
  archivoDeConstancia,
  dibujarConstancia,
  fechaLarga,
  misConstancias,
  textoDeConstancia,
  type Constancia,
} from '../constancias.ts';

/** Constancias del estudiante. Con `certificacion` muestra solo esa, dentro de la certificación terminada. */
export function Constancias({
  sb,
  seccionId,
  estudianteId,
  certificacion,
}: {
  sb: SupabaseClient;
  seccionId: string;
  estudianteId: string;
  certificacion?: string;
}) {
  const [lista, setLista] = useState<Constancia[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    let vivo = true;
    misConstancias(sb, seccionId, estudianteId).then(
      (c) => {
        if (vivo) setLista(c);
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, seccionId, estudianteId]);

  const visibles = certificacion ? lista.filter((c) => c.certificacion === certificacion) : lista;
  if (!error && visibles.length === 0) return null;
  const cuerpo = error ? (
    <p className="error" role="alert">
      No pudimos cargar tus constancias. Revisa tu conexión y vuelve a abrir la página.
    </p>
  ) : (
    <ul className="lista" aria-label="Mis constancias">
      {visibles.map((c) => (
        <Fila key={c.certificacion} constancia={c} />
      ))}
    </ul>
  );
  if (certificacion) return <div className="constancias">{cuerpo}</div>;
  return (
    <section className="tarjeta" aria-labelledby={`constancias-${seccionId}`}>
      <h2 id={`constancias-${seccionId}`}>Mis constancias</h2>
      {cuerpo}
    </section>
  );
}

function Fila({ constancia: c }: { constancia: Constancia }) {
  const [abierta, setAbierta] = useState(false);
  return (
    <li className="lista-item">
      <details onToggle={(e) => setAbierta(e.currentTarget.open)}>
        <summary>
          <span className="lista-titulo">Constancia: {c.titulo}</span>
          <span className="nota bloque">Completada el {fechaLarga(c.completado_en)}</span>
        </summary>
        {abierta &&
          (c.nombre ? (
            <Imagen constancia={c} />
          ) : (
            <p>Tu cuenta no tiene nombre registrado. Habla con tu docente para corregirlo.</p>
          ))}
      </details>
    </li>
  );
}

function Imagen({ constancia: c }: { constancia: Constancia }) {
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let vivo = true;
    let creada: string | null = null;
    dibujarConstancia(c).then(
      (b) => {
        if (!vivo) return;
        creada = URL.createObjectURL(b);
        setUrl(creada);
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
      if (creada) URL.revokeObjectURL(creada);
    };
  }, [c]);

  if (error)
    return (
      <p className="error" role="alert">
        No pudimos crear la imagen en este dispositivo. Prueba con otro navegador.
      </p>
    );
  if (!url) return <p>Preparando tu constancia…</p>;
  return (
    <>
      <img className="constancia" src={url} alt={textoDeConstancia(c)} />
      <a className="boton boton-principal" href={url} download={archivoDeConstancia(c)}>
        Descargar constancia
      </a>
    </>
  );
}
