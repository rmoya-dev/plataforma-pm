import type { Certificacion, ClaveCertificacion, ErrorNumero } from '@pm/engine';

/** Funciones que se pueden dibujar. Cada una se evalúa con `valorEn`. */
export type Funcion =
  /** `f(x) = c · b^(r·x + s) + k` */
  | { tipo: 'exponencial'; c: number; b: number; r?: number; s?: number; k: number }
  /** `f(x) = m·x + b` */
  | { tipo: 'recta'; m: number; b: number }
  /** `f(x) = a·x² + b·x + c` */
  | { tipo: 'parabola'; a: number; b: number; c: number }
  /** `f(x) = tope / (1 + a·e^(−k·x))` */
  | { tipo: 'logistica'; tope: number; a: number; k: number }
  /** `f(x) = a·log_base(x + h) + k`; no existe si `x + h ≤ 0`. */
  | { tipo: 'logaritmo'; a: number; base: number; h: number; k: number };

export interface Trazo {
  funcion: Funcion;
  /** Nombre para la leyenda; hace falta cuando hay más de un trazo. */
  nombre?: string;
  /** Hasta dónde se dibuja, si termina antes que la ventana. */
  hasta?: number;
}

/** Lo que se dibuja y la ventana que se ve. */
export interface Dibujo {
  trazos: readonly Trazo[];
  /** Rectas punteadas de referencia: horizontales (`y`) o verticales (`x`). */
  guias?: readonly ({ x: number } | { y: number })[];
  /** Qué es la recta punteada, para la leyenda. */
  nombreGuia?: string;
  puntos?: readonly (readonly [number, number])[];
  x: readonly [number, number];
  y: readonly [number, number];
  /** Qué mide cada eje, en palabras. */
  ejes?: { x: string; y: string };
  /** Mide tiempo, dinero o cantidades: no hay valores negativos y cada eje lleva su nombre al lado. */
  desdeCero?: boolean;
}

/** Altura de un trazo; no existe fuera de donde se dibuja. */
export function alturaDe({ funcion, hasta = Infinity }: Trazo, x: number): number {
  return x > hasta ? NaN : valorEn(funcion, x);
}

export function valorEn(f: Funcion, x: number): number {
  switch (f.tipo) {
    case 'exponencial':
      return f.c * f.b ** ((f.r ?? 1) * x + (f.s ?? 0)) + f.k;
    case 'recta':
      return f.m * x + f.b;
    case 'parabola':
      return f.a * x * x + f.b * x + f.c;
    case 'logistica':
      return f.tope / (1 + f.a * Math.exp(-f.k * x));
    case 'logaritmo':
      return x + f.h > 0 ? (f.a * Math.log(x + f.h)) / Math.log(f.base) + f.k : NaN;
  }
}

/** Curva exponencial con su asíntota punteada y el punto donde corta al eje y. */
export function curvaExponencial(
  curva: Omit<Extract<Funcion, { tipo: 'exponencial' }>, 'tipo'> & Pick<Dibujo, 'x' | 'y' | 'ejes'>,
): Dibujo {
  const { x, y, ejes, ...resto } = curva;
  const funcion: Funcion = { tipo: 'exponencial', ...resto };
  return {
    trazos: [{ funcion }],
    guias: [{ y: curva.k }],
    nombreGuia: 'Asíntota',
    puntos: [[0, valorEn(funcion, 0)]],
    x,
    y,
    ...(ejes ? { ejes } : {}),
  };
}

/** Fórmula o ecuación en grande, con lo que dice en palabras. */
export interface FormulaLeida {
  tex: string;
  lectura: string;
}

/** Explicación más larga, plegada, para quien quiere saber más. */
export interface Ampliacion {
  titulo: string;
  parrafos: readonly string[];
}

export interface Teoria {
  titulo: string;
  parrafos: readonly string[];
  puntos: readonly string[];
  idea: string;
  /** Expresiones generales del tema en grande. Lo propio de un caso va en la ayuda de su reto. */
  formulas?: readonly FormulaLeida[];
  ampliar?: readonly Ampliacion[];
}

/** Término → explicación breve. En la teoría y la ayuda se marcan con `[[término]]` o `[[como se lee|término]]`. */
export type Glosario = Readonly<Record<string, string>>;

export function partirTerminos(texto: string): readonly { texto: string; clave?: string }[] {
  return texto
    .split(/(\[\[[^\]]+\]\])/)
    .filter(Boolean)
    .map((parte) => {
      if (!parte.startsWith('[[')) return { texto: parte };
      const [visible = '', clave = visible] = parte.slice(2, -2).split('|');
      return { texto: visible, clave };
    });
}

/** Pregunta que abre el tema. La respuesta se descubre al completar la certificación. */
export interface Curiosidad {
  pregunta: string;
  /** Sin punto final. */
  opciones: readonly { clave: string; texto: string }[];
  correcta: string;
  revelacion: string;
}

/** Pregunta de repaso antes de empezar. Sin nota y sin XP: la explicación sale en el acto. */
export interface PreguntaBase {
  pregunta: string;
  valor: number;
  siAcierta: string;
  siFalla: string;
}

/** Entero al azar entre dos límites, contando de `paso` en `paso`. */
export type Azar = (minimo: number, maximo: number, paso?: number) => number;

/** Ejercicio opcional: los números cambian cada vez. */
export type GeneradorPractica = (azar: Azar) => {
  titulo: string;
  relato: string;
  enunciado: string;
  respuesta:
    | { tipo: 'numero'; campo: string; valor: number; decimales?: number }
    | {
        tipo: 'opciones';
        correcta: string;
        otras: readonly string[];
        /** Uno por cada una de las otras. */ mensajes?: readonly string[];
      };
  /** Errores frecuentes. Se descartan los que, con esos números, coinciden con la respuesta. */
  errores?: readonly ErrorNumero[];
  pista: string;
  guia?: readonly string[];
  explicacion: string;
};

/** Ayuda para un reto concreto: lo que hace falta saber y un ejemplo parecido, con otros datos. */
export interface Apoyo {
  titulo: string;
  parrafos: readonly string[];
  /** Relaciones propias de este caso, como el perímetro o un impuesto. */
  formulas?: readonly FormulaLeida[];
  ampliar?: readonly Ampliacion[];
  ejemplo: {
    situacion: string;
    /** Se muestran de uno en uno, para pensar el siguiente antes de verlo. */
    pasos: readonly string[];
    /** El mismo ejemplo con espacios: `{{18}}` es un número que escribe el estudiante. */
    completar?: readonly string[];
  };
  /** Solo pistas, de una en una; el ejemplo queda detrás de un botón. */
  pistas?: readonly string[];
  /** Error frecuente. No puede dar la respuesta del reto. */
  cuidado: string;
}

/** Número que el estudiante mueve con un deslizador. */
export interface Parametro {
  clave: string;
  nombre: string;
  /** Símbolo en LaTeX, sin los `$`. Vacío si basta con el nombre. */
  simbolo: string;
  /** Cómo se lee el valor cuando no lleva símbolo, por ejemplo «S/ 300». */
  escribir?: (valor: number) => string;
  /** Límite que depende de los otros valores. */
  maximoDe?: (v: Valores) => number;
  /** Con signo: se elige con dos botones y el control mueve la cantidad. */
  sentidos?: { mas: string; menos: string };
  minimo: number;
  maximo: number;
  paso: number;
  inicial: number;
  decimales?: number;
}

export type Valores = Readonly<Record<string, number>>;

/** Compara lo que se lleva con lo que pide una condición. */
export interface Medidor {
  etiqueta: string;
  valor: number;
  meta: number;
}

/** Punto de la gráfica que se arrastra. Cada laboratorio decide qué valores cambia. */
export interface Tirador {
  x: number;
  y: number;
  /** Hacia dónde se mueve. */
  eje: 'x' | 'y' | 'xy';
  /** Mueve la recta punteada, no la curva: se pinta de su color. */
  guia?: boolean;
  /** Punto de una predicción: por comprobar, o ya comprobado y quieto. */
  marca?: 'prediccion' | 'cerca' | 'lejos';
  /** Valores nuevos al soltarlo en ese lugar; después se ajustan al paso y a los límites. */
  mover: (x: number, y: number) => Valores;
}

/** Situación para «Predice y comprueba»: qué valores cambian y en qué `x` se marca por dónde pasará la curva. */
export interface CasoPrediccion {
  valores: Valores;
  x: readonly number[];
}

/** Predicción a partir de un caso: se elige una alternativa y después se ve la figura con esos valores. */
export interface ApuestaCaso {
  situacion: string;
  pregunta: string;
  opciones: readonly { clave: string; texto: string }[];
  correcta: string;
  valores: Valores;
  explicacion: string;
}

/** Barra dividida en partes que se suman; todas las de un laboratorio comparten escala. */
export interface Barra {
  nombre: string;
  partes: readonly { nombre: string; valor: number; tono: 'base' | 'extra' | 'resta' }[];
}

/** Ecuación `a·x + b = c·x + d`. */
export interface EcuacionLineal {
  a: number;
  b: number;
  c: number;
  d: number;
}

/** Laboratorio de una fase: se mueven los parámetros y cambian la gráfica, los medidores y la lectura. */
export interface Laboratorio {
  titulo: string;
  /** Situación de la que parte la exploración, con una meta que se comprueba al mover los controles. */
  caso?: {
    situacion: string;
    meta: string;
    cumple: (v: Valores) => boolean;
    logro: string;
    /** Controles que se mueven hasta lograr la meta. Después se liberan todos. */
    mueve?: readonly string[];
  };
  /** Solo predicciones: lo que se explora es la ecuación, paso a paso. */
  sinExplorar?: boolean;
  /** Los datos del caso que hacen falta en todas las predicciones. Queda a la vista mientras se responden. */
  contexto?: string;
  /** Predicciones sobre el caso. Reemplazan a `predicciones`. */
  apuestas?: readonly ApuestaCaso[];
  parametros: readonly Parametro[];
  dibujo?: (v: Valores) => Dibujo;
  tiradores?: (v: Valores) => readonly Tirador[];
  /** Cantidades de dinero como barras que crecen y se achican. */
  barras?: (v: Valores) => readonly Barra[];
  /** Rectángulo a escala, con sus medidas en metros. */
  rectangulo?: (v: Valores) => { largo: number; ancho: number };
  /** Fórmula en grande, en LaTeX; puede resaltar valores con `\\htmlClass`. */
  formula?: (v: Valores) => string;
  medidores?: (v: Valores) => readonly Medidor[];
  /** Una o dos frases que dicen qué pasa con esos valores. */
  lectura: (v: Valores) => string;
  /** Solo donde al mover un valor cambia la curva. */
  predicciones?: readonly CasoPrediccion[];
}

export function valoresIniciales({ parametros }: Pick<Laboratorio, 'parametros'>): Valores {
  return Object.fromEntries(parametros.map((p) => [p.clave, p.inicial]));
}

/** Respeta los límites que dependen de otro control: no se usa un bien más años que su vida útil. */
export function limitar(parametros: readonly Parametro[], v: Valores): Valores {
  return Object.fromEntries(
    Object.entries(v).map(([k, x]) => [
      k,
      Math.min(x, parametros.find((p) => p.clave === k)?.maximoDe?.(v) ?? Infinity),
    ]),
  );
}

/** Lleva cada valor al paso más cercano, dentro de sus límites. Descarta lo que no es un número. */
export function ajustarParametro(parametros: readonly Parametro[], nuevos: Valores): Valores {
  return Object.fromEntries(
    parametros.flatMap((p) => {
      const v = nuevos[p.clave];
      if (v === undefined || Number.isNaN(v)) return [];
      const pasos = Math.round((Math.min(p.maximo, Math.max(p.minimo, v)) - p.minimo) / p.paso);
      return [[p.clave, Number((p.minimo + pasos * p.paso).toFixed(4))]];
    }),
  );
}

/** Trazos iniciales que algún parámetro modifica: sirven para comparar. Los fijos no se repiten. */
export function trazosQueCambian(l: Laboratorio): readonly Trazo[] {
  const inicio = valoresIniciales(l);
  const trazos = l.dibujo?.(inicio).trazos ?? [];
  return trazos.filter((t, i) =>
    l.parametros.some((p) =>
      [p.minimo, p.maximo].some((v) => {
        const otro = l.dibujo?.({ ...inicio, [p.clave]: v }).trazos[i];
        return JSON.stringify(otro?.funcion) !== JSON.stringify(t.funcion);
      }),
    ),
  );
}

/** Todo lo que necesita la pantalla para mostrar una certificación corta. */
export interface PaqueteCertificacion {
  contenido: Certificacion;
  respuestas: ClaveCertificacion;
  /** Clave de fase → teoría breve. */
  teoria: Readonly<Record<string, Teoria>>;
  /** Clave de fase → laboratorio. */
  laboratorios: Readonly<Record<string, Laboratorio>>;
  /** Clave de reto → gráfica. */
  graficas: Readonly<Record<string, Dibujo>>;
  /** Clave de reto → ayuda propia. Sin ella se muestra la teoría de la fase. */
  apoyos?: Readonly<Record<string, Apoyo>>;
  /** Clave de reto → laboratorio propio, en lugar del de la fase. */
  laboratoriosReto?: Readonly<Record<string, Laboratorio>>;
  /** Clave de reto → ecuaciones para despejar paso a paso en su laboratorio. */
  despejes?: Readonly<Record<string, readonly EcuacionLineal[]>>;
  curiosidad?: Curiosidad;
  glosario?: Glosario;
  /**
   * Recorrido guiado (encargo del 26/12/2026): el ejemplo antes de resolver, «Predice» antes de «Explora» y estilo nuevo.
   * Es el piloto del tema 1; los demás temas lo activan cuando la responsable lo apruebe.
   */
  guiado?: boolean;
  /** «Revisa tu base»: repaso antes del primer reto. */
  base?: readonly PreguntaBase[];
  /** Consigna de «Dilo con tus palabras», al completar los retos. */
  cierre?: string;
  /** Clave de fase → ejercicios opcionales, al completar la fase. */
  practica?: Readonly<Record<string, readonly GeneradorPractica[]>>;
  /** Clave de reto → ejercicios opcionales del mismo tipo, al resolver el reto. En lugar de `practica`. */
  practicaReto?: Readonly<Record<string, readonly GeneradorPractica[]>>;
}
