import type { SupabaseClient } from '@supabase/supabase-js';
import { paraArchivo } from './archivos.ts';
import { certificacionPorClave } from './certificaciones.ts';

/** Lo que dice la constancia. La fecha es la que registró el servidor al completar. */
export interface Constancia {
  certificacion: string;
  nombre: string;
  tema: number;
  titulo: string;
  unidad: number;
  seccion: string;
  periodo: string;
  completado_en: string;
}

/** Constancias de una sección. Siguen disponibles aunque el tema se cierre. */
export async function misConstancias(
  sb: SupabaseClient,
  seccionId: string,
  estudianteId: string,
): Promise<Constancia[]> {
  const [avances, perfil, matricula] = await Promise.all([
    sb
      .from('avances')
      .select('certificacion, completado_en, secciones(nombre, periodos(nombre))')
      .match({ seccion_id: seccionId, estudiante_id: estudianteId })
      .not('completado_en', 'is', null)
      .order('completado_en', { ascending: false }),
    sb.from('perfiles').select('nombres, apellidos').eq('id', estudianteId).maybeSingle(),
    sb
      .from('matriculas')
      .select('nombres_moodle')
      .match({ seccion_id: seccionId, estudiante_id: estudianteId })
      .maybeSingle(),
  ]);
  const error = avances.error ?? perfil.error ?? matricula.error;
  if (error) throw new Error(error.message);

  const p = perfil.data as { nombres: string; apellidos: string } | null;
  const m = matricula.data as { nombres_moodle: string | null } | null;
  // Quien ingresa con el enlace por correo no trae nombre: se usa el de la lista de Moodle.
  const nombre = `${p?.nombres ?? ''} ${p?.apellidos ?? ''}`.trim() || m?.nombres_moodle?.trim() || '';

  type Fila = {
    certificacion: string;
    completado_en: string;
    secciones: { nombre: string; periodos: { nombre: string } };
  };
  return ((avances.data ?? []) as unknown as Fila[]).flatMap((f) => {
    const publicada = certificacionPorClave(f.certificacion);
    if (!publicada) return [];
    return {
      certificacion: f.certificacion,
      nombre,
      tema: publicada.tema,
      titulo: publicada.titulo,
      unidad: publicada.unidad,
      seccion: f.secciones.nombre,
      periodo: f.secciones.periodos.nombre,
      completado_en: f.completado_en,
    };
  });
}

export function fechaLarga(iso: string): string {
  return new Date(iso).toLocaleDateString('es-PE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Lima',
  });
}

export function archivoDeConstancia(c: Constancia): string {
  return `constancia-tema-${c.tema}-${paraArchivo(c.nombre)}.png`;
}

export const ALCANCE = 'Acredita que completó la actividad. No es una nota ni un documento oficial de la Universidad.';

/** Lo mismo que muestra la imagen, para lectores de pantalla. */
export function textoDeConstancia(c: Constancia): string {
  return (
    `Constancia: ${c.nombre} completó la certificación del tema ${c.tema}, ${c.titulo}, ` +
    `el ${fechaLarga(c.completado_en)}. ${c.seccion}, ${c.periodo}. ${ALCANCE}`
  );
}

/** Reparte un texto en líneas que quepan en el ancho. */
export function partirEnLineas(texto: string, ancho: number, medir: (t: string) => number): string[] {
  const lineas: string[] = [];
  let linea = '';
  for (const palabra of texto.split(/\s+/).filter(Boolean)) {
    const junta = linea ? `${linea} ${palabra}` : palabra;
    if (linea && medir(junta) > ancho) {
      lineas.push(linea);
      linea = palabra;
    } else linea = junta;
  }
  return linea ? [...lineas, linea] : lineas;
}

const ANCHO = 1080;
const ALTO = 1350;
const FUENTE = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

/** Dibuja la constancia como imagen, siempre en claro para que se pueda imprimir. */
export async function dibujarConstancia(c: Constancia): Promise<Blob> {
  const lienzo = document.createElement('canvas');
  lienzo.width = ANCHO;
  lienzo.height = ALTO;
  const x = lienzo.getContext('2d');
  if (!x) throw new Error('No se pudo crear la imagen.');

  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, ANCHO, ALTO);
  x.strokeStyle = '#3949c6';
  x.lineWidth = 10;
  x.strokeRect(40, 40, ANCHO - 80, ALTO - 80);
  x.lineWidth = 2;
  x.strokeRect(58, 58, ANCHO - 116, ALTO - 116);
  x.textAlign = 'center';

  const escribir = (texto: string, y: number, tamano: number, peso: number, color: string, maxLineas = 2): number => {
    const util = ANCHO - 200;
    let t = tamano;
    let lineas: string[];
    // Los nombres largos se achican hasta que entren.
    for (; ; t -= 4) {
      x.font = `${peso} ${t}px ${FUENTE}`;
      const mide = (s: string) => x.measureText(s).width;
      lineas = partirEnLineas(texto, util, mide);
      if (t <= 24 || (lineas.length <= maxLineas && lineas.every((l) => mide(l) <= util))) break;
    }
    x.fillStyle = color;
    for (const l of lineas) {
      x.fillText(l, ANCHO / 2, y, util);
      y += t * 1.25;
    }
    return y;
  };

  const TINTA = '#1b1d2a';
  const SUAVE = '#4d5166';
  const ACENTO = '#3949c6';
  escribir('Plataforma de Pensamiento Matemático', 165, 40, 500, SUAVE, 1);
  escribir('CONSTANCIA', 285, 92, 700, ACENTO, 1);
  escribir('Se deja constancia de que', 400, 42, 400, SUAVE, 1);
  let y = escribir(c.nombre, 495, 68, 700, TINTA);
  y = escribir('completó la certificación del tema', y + 25, 42, 400, SUAVE, 1);
  y = escribir(c.titulo, y + 45, 60, 700, TINTA, 3);
  escribir(`Unidad ${c.unidad} · Tema ${c.tema}`, y + 10, 40, 400, SUAVE, 1);
  escribir(fechaLarga(c.completado_en), 1055, 46, 600, TINTA, 1);
  escribir(`${c.seccion} · ${c.periodo}`, 1120, 36, 400, SUAVE, 1);
  escribir(ALCANCE, 1210, 28, 400, SUAVE);

  return new Promise((listo, falla) => {
    lienzo.toBlob((b) => (b ? listo(b) : falla(new Error('No se pudo crear la imagen.'))), 'image/png');
  });
}
