/** Lo que respondió en una predicción. `elegida` solo existe donde se responde con alternativas. */
export interface Predicha {
  acierto: boolean;
  elegida?: string;
}

/** Laboratorio → sus predicciones, en orden. */
export type Predichas = Readonly<Record<string, readonly Predicha[]>>;

const esPredicha = (v: unknown): v is Predicha =>
  typeof v === 'object' && v !== null && typeof (v as Predicha).acierto === 'boolean';

/** Quedan en el dispositivo: no dan XP ni pasan por el servidor. Sin clave (vista del docente) no se recuerdan. */
export function leerPredichas(clave: string | null): Predichas {
  try {
    const v: unknown = JSON.parse((clave && localStorage.getItem(clave)) || '{}');
    if (typeof v !== 'object' || v === null) return {};
    return Object.fromEntries(
      Object.entries(v).flatMap(([k, lista]: [string, unknown]) =>
        Array.isArray(lista) && lista.every(esPredicha) ? [[k, lista]] : [],
      ),
    );
  } catch {
    return {};
  }
}

export function guardarPredichas(clave: string | null, predichas: Predichas): void {
  try {
    if (clave) localStorage.setItem(clave, JSON.stringify(predichas));
  } catch {
    /* sin almacenamiento local: duran mientras la página esté abierta */
  }
}

/** Anota la predicción número `n`; al repetir, reemplaza la anterior. */
export function anotar(lista: readonly Predicha[], n: number, p: Predicha): readonly Predicha[] {
  return [...lista.slice(0, n), p, ...lista.slice(n + 1)];
}
