import { toleranciaDeError, type ClavePaso, type ClaveReto, type Paso, type Reto } from '@pm/engine';
import type { Azar, GeneradorPractica } from './tipos.ts';

/** Un entero entre `minimo` y `maximo`, contando de `paso` en `paso`. */
export function azarCon(aleatorio: () => number): Azar {
  return (minimo, maximo, paso = 1) =>
    minimo + paso * Math.floor(aleatorio() * (Math.floor((maximo - minimo) / paso) + 1));
}

/** Arma un ejercicio de un solo paso con el mismo formato de los retos. */
export function crearPractica(
  generador: GeneradorPractica,
  azar: Azar = azarCon(Math.random),
): { reto: Reto; clave: ClaveReto } {
  const { titulo, relato, enunciado, respuesta, errores = [], pista, guia, explicacion } = generador(azar);
  const comun = { clave: 'practica', enunciado };
  const textos = { pista, explicacion, ...(guia ? { guia } : {}) };
  // Con algunos números, un error da la respuesta correcta o lo mismo que otro error: ese mensaje no va.
  const distintos = errores.filter(
    (e, i) =>
      respuesta.tipo === 'numero' &&
      Math.abs(e.valor - respuesta.valor) > 1 &&
      !errores.some((o, j) => j < i && Math.abs(o.valor - e.valor) <= toleranciaDeError(o.valor)),
  );
  const [paso, clave]: [Paso, ClavePaso] =
    respuesta.tipo === 'numero'
      ? [
          { ...comun, tipo: 'numero', etiquetaCampo: respuesta.campo, decimales: respuesta.decimales ?? 0 },
          { ...textos, tipo: 'numero', valor: respuesta.valor, errores: distintos },
        ]
      : [
          {
            ...comun,
            tipo: 'opciones',
            opciones: [respuesta.correcta, ...respuesta.otras].map((texto, i) => ({ clave: `o${i}`, texto })),
          },
          {
            ...textos,
            tipo: 'opciones',
            correcta: 'o0',
            errores: Object.fromEntries((respuesta.mensajes ?? []).map((m, i) => [`o${i + 1}`, m])),
          },
        ];
  return {
    reto: { clave: 'practica', titulo, relato, pasos: [paso] },
    clave: { pasos: { practica: clave } },
  };
}
