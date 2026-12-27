import { num } from './formato.ts';
import {
  ajustarParametro,
  valorEn,
  valoresIniciales,
  type Dibujo,
  type Laboratorio,
  type Parametro,
  type Trazo,
  type Valores,
} from './tipos.ts';

/** Parte de la altura visible que se acepta como «muy cerca»: se evalúa la forma, no el cálculo exacto. */
const TOLERANCIA = 0.08;

const SIN_CURVA = { tipo: 'recta', m: NaN, b: NaN } as const;

/** Una predicción lista para mostrar: qué cambia, dónde se marcan los puntos y la curva real. */
export interface Prediccion {
  valores: Valores;
  /** Parámetros que cambian respecto del inicio. */
  cambios: readonly Parametro[];
  /** Curva que se predice, después del cambio. */
  trazo: Trazo;
  /** La misma curva antes del cambio, para comparar. */
  inicial: Trazo;
  /** Altura de cada punto, como un parámetro más: parte de la curva inicial. */
  puntos: readonly (Parametro & { x: number })[];
  tolerancia: number;
  /** Lo que se ve antes de comprobar: sin la curva real ni nada que la delate. */
  oculto: Dibujo;
  real: Dibujo;
}

/** Paso redondo (1, 2 o 5 por una potencia de 10), de unas cien partes de la altura. */
function pasoRedondo(alto: number): number {
  const exacto = alto / 100;
  const potencia = 10 ** Math.floor(Math.log10(exacto));
  return potencia * ([1, 2, 5].find((n) => n * potencia >= exacto) ?? 10);
}

export function prepararPrediccion(l: Laboratorio, caso: number): Prediccion | null {
  const elegido = l.predicciones?.[caso];
  const inicio = valoresIniciales(l);
  const antes = l.dibujo?.(inicio);
  if (!elegido || !antes || !l.dibujo) return null;
  const valores = { ...inicio, ...elegido.valores };
  const real = l.dibujo(valores);
  const cambia = real.trazos.map((t, i) => JSON.stringify(t.funcion) !== JSON.stringify(antes.trazos[i]?.funcion));
  const trazo = real.trazos[cambia.indexOf(true)];
  const inicial = antes.trazos[cambia.indexOf(true)];
  if (!trazo || !inicial) return null;

  const [y0, y1] = real.y;
  const paso = pasoRedondo(y1 - y0);
  const minimo = Math.ceil(y0 / paso) * paso;
  const maximo = Math.floor(y1 / paso) * paso;
  const puntos = elegido.x.map((x, i) => {
    const p = {
      clave: `p${i}`,
      nombre: 'Altura del punto en',
      simbolo: `x=${num(x)}`,
      minimo,
      maximo,
      paso,
      inicial: 0,
      decimales: paso < 1 ? Math.ceil(-Math.log10(paso)) : 0,
      x,
    };
    return { ...p, inicial: ajustarParametro([p], { [p.clave]: valorEn(inicial.funcion, x) })[p.clave] ?? 0 };
  });

  return {
    valores,
    cambios: l.parametros.filter((p) => valores[p.clave] !== inicio[p.clave]),
    trazo,
    inicial,
    puntos,
    tolerancia: (y1 - y0) * TOLERANCIA,
    // La gráfica se crea una vez: lo que se esconde sigue en su lugar, sin coordenadas.
    oculto: {
      x: real.x,
      y: real.y,
      trazos: real.trazos.map((t, i) => (cambia[i] ? { nombre: '', funcion: SIN_CURVA } : t)),
      ...(real.guias ? { guias: real.guias.map(() => ({ y: NaN })) } : {}),
      ...(real.puntos ? { puntos: real.puntos.map(() => [NaN, NaN] as const) } : {}),
      ...(real.ejes ? { ejes: real.ejes } : {}),
      ...(real.desdeCero ? { desdeCero: true } : {}),
    },
    real: { ...real, trazos: real.trazos.map((t) => ({ ...t, nombre: t.nombre ?? 'Curva real' })) },
  };
}

export interface ResultadoPunto {
  x: number;
  real: number;
  cerca: boolean;
  /** Dónde quedó la curva respecto del punto marcado. */
  curva: 'arriba' | 'abajo';
}

export function compararPrediccion(p: Prediccion, alturas: Valores): readonly ResultadoPunto[] {
  return p.puntos.map(({ clave, inicial, x }) => {
    const real = valorEn(p.trazo.funcion, x);
    const dif = real - (alturas[clave] ?? inicial);
    return { x, real, cerca: Math.abs(dif) <= p.tolerancia, curva: dif > 0 ? 'arriba' : 'abajo' };
  });
}
