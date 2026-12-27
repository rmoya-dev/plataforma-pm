import type { ClavePaso, Paso } from './contenido.ts';
import { leerNumero, toleranciaDeError, toleranciaPorDecimales } from './numeros.ts';

/**
 * Validación de respuestas. Es lógica pura: la usa el navegador en las actividades
 * formativas y la usará la función en servidor en las calificadas (ADR-0004).
 */

export type Respuesta =
  | { tipo: 'opciones'; opcion: string }
  | { tipo: 'numero'; texto: string }
  | { tipo: 'clasificar'; elementos: Readonly<Record<string, string>> };

export type Resultado =
  | { estado: 'correcta'; explicacion: string }
  /** `errores`: elementos mal clasificados; vacío en los demás tipos de paso. `mensajes`: qué pasó en ese error. */
  | { estado: 'incorrecta'; errores: readonly string[]; pista?: string; mensajes?: readonly string[] }
  /** Lo clasificado hasta ahora está bien, pero faltan elementos. */
  | { estado: 'parcial' }
  /** No se entiende la respuesta; no cuenta como intento. */
  | { estado: 'invalida' };

const FALLOS_PARA_PISTA = 2;

/**
 * Segundos de espera antes de volver a elegir. Probar alternativas al azar tarda más que leer la pista.
 * Un número escrito no se adivina, así que no espera.
 */
export function pausaTrasFallo(tipo: Paso['tipo'], fallos: number): number {
  return tipo === 'numero' ? 0 : Math.min(10 * fallos, 30);
}

export function evaluarPaso(paso: Paso, clave: ClavePaso, respuesta: Respuesta, fallosPrevios = 0): Resultado {
  const correcta: Resultado = { estado: 'correcta', explicacion: clave.explicacion };
  const incorrecta = (mensajes: readonly (string | undefined)[] = [], errores: readonly string[] = []): Resultado => ({
    estado: 'incorrecta',
    errores,
    ...(mensajes.some(Boolean) ? { mensajes: [...new Set(mensajes.filter((m) => m !== undefined))] } : {}),
    ...(clave.pista !== undefined && fallosPrevios + 1 >= FALLOS_PARA_PISTA ? { pista: clave.pista } : {}),
  });

  if (paso.tipo === 'opciones' && clave.tipo === 'opciones') {
    if (respuesta.tipo !== 'opciones' || !paso.opciones.some((o) => o.clave === respuesta.opcion)) {
      return { estado: 'invalida' };
    }
    return respuesta.opcion === clave.correcta ? correcta : incorrecta([clave.errores?.[respuesta.opcion]]);
  }

  if (paso.tipo === 'numero' && clave.tipo === 'numero') {
    const valor = respuesta.tipo === 'numero' ? leerNumero(respuesta.texto) : null;
    if (valor === null) return { estado: 'invalida' };
    const tolerancia = clave.tolerancia ?? toleranciaPorDecimales(paso.decimales);
    if (Math.abs(valor - clave.valor) <= tolerancia) return correcta;
    return incorrecta([clave.errores?.find((e) => Math.abs(valor - e.valor) <= toleranciaDeError(e.valor))?.mensaje]);
  }

  if (paso.tipo === 'clasificar' && clave.tipo === 'clasificar') {
    if (respuesta.tipo !== 'clasificar') return { estado: 'invalida' };
    const dadas = Object.entries(respuesta.elementos);
    const valida = dadas.every(
      ([elemento, categoria]) =>
        paso.elementos.some((e) => e.clave === elemento) && paso.categorias.some((c) => c.clave === categoria),
    );
    if (dadas.length === 0 || !valida) return { estado: 'invalida' };
    const errores = dadas.filter(([e, categoria]) => clave.correctas[e] !== categoria).map(([e]) => e);
    if (errores.length > 0)
      return incorrecta(
        errores.map((e) => clave.errores?.[e]?.[respuesta.elementos[e] ?? '']),
        errores,
      );
    return dadas.length === paso.elementos.length ? correcta : { estado: 'parcial' };
  }

  throw new TypeError(`La clave del paso «${paso.clave}» es de tipo «${clave.tipo}» y el paso, «${paso.tipo}»`);
}
