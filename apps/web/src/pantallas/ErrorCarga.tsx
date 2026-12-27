import { RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { hayVersionNueva } from '../version.ts';

/** Una pantalla que no cargó: casi siempre es una versión nueva publicada mientras la página estaba abierta. */
export function ErrorCarga() {
  const [nueva, setNueva] = useState(false);
  useEffect(() => {
    let vivo = true;
    void hayVersionNueva().then((n) => {
      if (vivo) setNueva(n);
    });
    return () => {
      vivo = false;
    };
  }, []);
  return (
    <div className="tarjeta" role="alert">
      <p>
        <strong>{nueva ? 'Hay una versión nueva de la plataforma.' : 'No pudimos cargar la certificación.'}</strong>{' '}
        {nueva
          ? 'Actualiza para abrir este tema. Tu avance está guardado.'
          : 'Revisa tu conexión y actualiza. Tu avance está guardado.'}
      </p>
      <button type="button" className="boton boton-principal" onClick={() => location.reload()}>
        <RefreshCw /> Actualizar
      </button>
    </div>
  );
}
