import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { enlacesDeFotos } from '../entregas.ts';

/** Fotos privadas de una entrega. Cada una se puede girar y acercar. */
export function FotosEntrega({ sb, rutas, de }: { sb: SupabaseClient; rutas: string[]; de: string }) {
  const [enlaces, setEnlaces] = useState<string[] | null>(null);
  const [error, setError] = useState(false);
  const clave = rutas.join('|');

  useEffect(() => {
    let vivo = true;
    enlacesDeFotos(sb, clave.split('|')).then(
      (e) => {
        if (vivo) setEnlaces(e);
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, clave]);

  if (error)
    return (
      <p className="error" role="alert">
        No se pudieron cargar las fotos. Revisa tu conexión y vuelve a abrir la entrega.
      </p>
    );
  if (!enlaces) return <p>Cargando fotos…</p>;
  return (
    <div className="fotos">
      {enlaces.map((url, i) => (
        <Foto
          key={url}
          url={url}
          nombre={enlaces.length > 1 ? `Foto ${i + 1} de ${enlaces.length}, ${de}` : `Foto, ${de}`}
        />
      ))}
    </div>
  );
}

function Foto({ url, nombre }: { url: string; nombre: string }) {
  const [giro, setGiro] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [medida, setMedida] = useState({ w: 3, h: 4 });
  const [rota, setRota] = useState(false);
  const deLado = giro % 180 !== 0;
  const { w, h } = medida;

  if (rota)
    return (
      <p className="error" role="alert">
        No se pudo mostrar la foto. Vuelve a abrir la entrega.
      </p>
    );
  return (
    <figure className="foto">
      {/* tabIndex: con zoom, también se puede desplazar con el teclado. */}
      <div className="foto-marco" tabIndex={0} role="group" aria-label={nombre}>
        <div
          className="foto-hoja"
          style={{ width: `${zoom * 100}%`, aspectRatio: deLado ? `${h} / ${w}` : `${w} / ${h}` }}
        >
          <img
            src={url}
            alt={nombre}
            onLoad={(e) => setMedida({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
            onError={() => setRota(true)}
            style={{
              width: deLado ? `${(w / h) * 100}%` : '100%',
              transform: `translate(-50%, -50%) rotate(${giro}deg)`,
            }}
          />
        </div>
      </div>
      <figcaption className="acciones">
        <button type="button" className="boton" onClick={() => setGiro((g) => (g + 90) % 360)}>
          Girar
        </button>
        <button type="button" className="boton" disabled={zoom >= 3} onClick={() => setZoom((z) => z + 0.5)}>
          Acercar
        </button>
        <button type="button" className="boton" disabled={zoom <= 1} onClick={() => setZoom((z) => z - 0.5)}>
          Alejar
        </button>
      </figcaption>
    </figure>
  );
}
