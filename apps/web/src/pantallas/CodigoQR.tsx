import { useEffect, useState } from 'react';

/** Se dibuja en el dispositivo, sin servicios externos. Siempre en negro sobre blanco: así lo leen las cámaras. */
export function CodigoQR({ texto }: { texto: string }) {
  const [trazo, setTrazo] = useState<{ d: string; lado: number } | null>(null);
  useEffect(() => {
    let vivo = true;
    void import('qrcode-generator').then(
      ({ default: qrcode }) => {
        const qr = qrcode(0, 'M');
        qr.addData(texto);
        qr.make();
        const lado = qr.getModuleCount();
        let d = '';
        for (let f = 0; f < lado; f++)
          for (let c = 0; c < lado; c++) if (qr.isDark(f, c)) d += `M${c + 4} ${f + 4}h1v1h-1z`;
        if (vivo) setTrazo({ d, lado: lado + 8 });
      },
      () => {
        /* sin conexión queda la dirección escrita */
      },
    );
    return () => {
      vivo = false;
    };
  }, [texto]);
  if (!trazo) return null;
  return (
    <svg className="qr" viewBox={`0 0 ${trazo.lado} ${trazo.lado}`} role="img" aria-label="Código QR para entrar">
      <path className="qr-fondo" d={`M0 0h${trazo.lado}v${trazo.lado}h-${trazo.lado}z`} />
      <path className="qr-trazo" d={trazo.d} shapeRendering="crispEdges" />
    </svg>
  );
}
