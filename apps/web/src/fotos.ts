/** Preparación de fotos en el navegador: se reducen y se vuelven a codificar antes de subirlas. */

const LADO_MAXIMO = 1800;
const CALIDAD = 0.82;
export const MAX_FOTOS = 3;

/** Medidas finales: conserva la proporción y nunca agranda. */
export function medidas(ancho: number, alto: number, lado = LADO_MAXIMO): { ancho: number; alto: number } {
  const escala = Math.min(1, lado / Math.max(ancho, alto));
  return { ancho: Math.max(1, Math.round(ancho * escala)), alto: Math.max(1, Math.round(alto * escala)) };
}

/**
 * Convierte la foto a un JPEG liviano. Al volver a codificarla se pierden los datos ocultos
 * de la cámara, como la ubicación donde se tomó.
 */
export async function prepararFoto(archivo: File): Promise<Blob> {
  let imagen: ImageBitmap;
  try {
    imagen = await createImageBitmap(archivo, { imageOrientation: 'from-image' });
  } catch {
    throw new Error(`No pudimos leer «${archivo.name}». Usa una foto en formato JPG o PNG.`);
  }
  const { ancho, alto } = medidas(imagen.width, imagen.height);
  const lienzo = document.createElement('canvas');
  lienzo.width = ancho;
  lienzo.height = alto;
  const ctx = lienzo.getContext('2d');
  if (!ctx) throw new Error('Tu navegador no pudo preparar la foto.');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, ancho, alto);
  ctx.drawImage(imagen, 0, 0, ancho, alto);
  imagen.close();
  const blob = await new Promise<Blob | null>((listo) => lienzo.toBlob(listo, 'image/jpeg', CALIDAD));
  if (!blob) throw new Error('Tu navegador no pudo preparar la foto.');
  return blob;
}
