/**
 * Formato de contenido de una certificación (ADR-0009).
 *
 * Se divide en dos partes que nunca se mezclan:
 * - `Certificacion`: lo que ve el estudiante antes de responder.
 * - `ClaveCertificacion`: respuestas y todo texto que las revela (pistas,
 *   explicaciones, guías y dictámenes).
 *
 * Los textos son texto plano con LaTeX entre `$…$` (sin HTML).
 */

export interface Certificacion {
  clave: string;
  titulo: string;
  fases: readonly Fase[];
  /** De menor a mayor `xpMinimo`; el primero empieza en 0. */
  niveles: readonly Nivel[];
}

export interface Nivel {
  xpMinimo: number;
  nombre: string;
}

export interface Fase {
  clave: string;
  etiqueta: string;
  subtitulo: string;
  retos: readonly Reto[];
}

/** Un reto da XP una sola vez, al resolver todos sus pasos en orden. */
export interface Reto {
  clave: string;
  titulo: string;
  relato: string;
  /** Datos del enunciado que se muestran como etiquetas. */
  datos?: readonly string[];
  tabla?: Tabla;
  ofertas?: readonly Oferta[];
  /** Reto final de la certificación. */
  jefe?: boolean;
  pasos: readonly Paso[];
}

export interface Tabla {
  encabezado: string;
  columnas: readonly string[];
  filas: readonly { encabezado: string; valores: readonly string[] }[];
}

export interface Oferta {
  etiqueta: string;
  nombre: string;
  descripcion: string;
}

interface PasoBase {
  clave: string;
  /** Nombre corto para la barra de pasos; hace falta cuando el reto tiene más de uno. */
  etiqueta?: string;
  enunciado: string;
}

export interface PasoOpciones extends PasoBase {
  tipo: 'opciones';
  opciones: readonly Alternativa[];
}

export interface PasoNumero extends PasoBase {
  tipo: 'numero';
  etiquetaCampo: string;
  decimales: number;
}

/** Asignar una categoría a cada elemento (p. ej. promesa posible o exagerada). */
export interface PasoClasificar extends PasoBase {
  tipo: 'clasificar';
  categorias: readonly Alternativa[];
  elementos: readonly Alternativa[];
}

export interface Alternativa {
  clave: string;
  texto: string;
}

export type Paso = PasoOpciones | PasoNumero | PasoClasificar;

export interface ClaveCertificacion {
  /** Clave de reto → clave de respuestas. */
  retos: Readonly<Record<string, ClaveReto>>;
}

export interface ClaveReto {
  /** Conclusión que se muestra al resolver el reto. */
  dictamen?: string;
  /** La fórmula general, después de haberla construido con los pasos. */
  alFinal?: string;
  /** Clave de paso → respuesta. */
  pasos: Readonly<Record<string, ClavePaso>>;
}

interface ClavePasoBase {
  explicacion: string;
  /** Se muestra desde el segundo intento fallido. */
  pista?: string;
  /** Solución paso a paso. */
  guia?: readonly string[];
}

export interface ClaveOpciones extends ClavePasoBase {
  tipo: 'opciones';
  correcta: string;
  /** Alternativa incorrecta → qué pasó y qué mirar. */
  errores?: Readonly<Record<string, string>>;
}

export interface ClaveNumero extends ClavePasoBase {
  tipo: 'numero';
  valor: number;
  /** Si falta, media unidad del último decimal pedido. */
  tolerancia?: number;
  /** Resultados de errores frecuentes, cada uno con su mensaje. */
  errores?: readonly ErrorNumero[];
}

export interface ErrorNumero {
  valor: number;
  mensaje: string;
}

export interface ClaveClasificar extends ClavePasoBase {
  tipo: 'clasificar';
  /** Clave de elemento → clave de categoría. */
  correctas: Readonly<Record<string, string>>;
  /** Elemento → categoría equivocada → mensaje. */
  errores?: Readonly<Record<string, Readonly<Record<string, string>>>>;
}

export type ClavePaso = ClaveOpciones | ClaveNumero | ClaveClasificar;

/** Cantidad de retos por fase, para `resumirAvance`. */
export function totalesPorFase(certificacion: Certificacion): Record<string, number> {
  return Object.fromEntries(certificacion.fases.map((f) => [f.clave, f.retos.length]));
}
