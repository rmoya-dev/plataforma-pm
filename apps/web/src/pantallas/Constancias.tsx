import type { SupabaseClient } from '@supabase/supabase-js';
import { Award, ChevronDown } from 'lucide-react';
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
  const [lista, setLista] = useState<Constancia[] | null>(null);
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

  const visibles = lista?.filter((c) => !certificacion || c.certificacion === certificacion) ?? [];
  if (!error && visibles.length === 0) {
    if (certificacion || !lista) return null;
    return (
      <section className="tarjeta" aria-labelledby={`constancias-${seccionId}`}>
        <h2 id={`constancias-${seccionId}`}>Mis constancias</h2>
        <p>Todavía no tienes constancias. Recibes una, con tu nombre, cada vez que completas una certificación.</p>
      </section>
    );
  }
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
      <p className="nota">Una por cada certificación que completaste. Ábrela para verla y descargarla.</p>
      {cuerpo}
    </section>
  );
}

function Fila({ constancia: c }: { constancia: Constancia }) {
  const [abierta, setAbierta] = useState(false);
  return (
    <li>
      <details className="desplegable" onToggle={(e) => setAbierta(e.currentTarget.open)}>
        <summary>
          <span className="disco disco-oro">
            <Award />
          </span>
          <span className="desplegable-texto">
            <span className="lista-titulo">Constancia: {c.titulo}</span>
            <span className="nota">Completada el {fechaLarga(c.completado_en)}</span>
          </span>
          <ChevronDown className="desplegable-flecha" />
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
