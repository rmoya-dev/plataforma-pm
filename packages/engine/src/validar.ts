import type { Certificacion, ClaveCertificacion, ClavePaso, Paso } from './contenido.ts';
import { toleranciaDeError, toleranciaPorDecimales } from './numeros.ts';

/**
 * Revisa que el contenido y su clave de respuestas estén completos y encajen.
 * Devuelve los problemas encontrados; una lista vacía significa que todo está bien.
 * Se ejecuta en las pruebas de cada certificación, no en el navegador.
 */
export function validarCertificacion(certificacion: Certificacion, clave: ClaveCertificacion): string[] {
  const problemas: string[] = [];
  const { fases, niveles } = certificacion;

  if (fases.length === 0) problemas.push('La certificación no tiene fases');
  problemas.push(...repetidas(fases, 'fases'));
  if (niveles[0]?.xpMinimo !== 0) problemas.push('El primer nivel debe empezar en 0 XP');
  if (niveles.some((n, i) => i > 0 && n.xpMinimo <= (niveles[i - 1]?.xpMinimo ?? 0))) {
    problemas.push('Los niveles deben ir de menor a mayor XP');
  }

  const retos = fases.flatMap((f) => f.retos);
  problemas.push(...repetidas(retos, 'retos'));
  for (const fase of fases) if (fase.retos.length === 0) problemas.push(`Fase «${fase.clave}»: no tiene retos`);
  for (const sobrante of sobrantes(clave.retos, retos)) {
    problemas.push(`La clave tiene un reto que no existe: «${sobrante}»`);
  }

  const posiciones: number[] = [];
  for (const reto of retos) {
    const donde = `Reto «${reto.clave}»`;
    const claveReto = clave.retos[reto.clave];
    if (reto.pasos.length === 0) problemas.push(`${donde}: no tiene pasos`);
    problemas.push(...repetidas(reto.pasos, `pasos de «${reto.clave}»`));
    if (reto.pasos.length > 1 && reto.pasos.some((p) => !p.etiqueta)) {
      problemas.push(`${donde}: cada paso necesita una etiqueta`);
    }
    if (!claveReto) {
      problemas.push(`${donde}: falta su clave de respuestas`);
      continue;
    }
    for (const sobrante of sobrantes(claveReto.pasos, reto.pasos)) {
      problemas.push(`${donde}: la clave tiene un paso que no existe: «${sobrante}»`);
    }
    for (const paso of reto.pasos) {
      const clavePaso = claveReto.pasos[paso.clave];
      const dondePaso = `${donde}, paso «${paso.clave}»`;
      if (!clavePaso) problemas.push(`${dondePaso}: falta su respuesta`);
      else problemas.push(...problemasDePaso(paso, clavePaso).map((p) => `${dondePaso}: ${p}`));
      if (paso.tipo === 'opciones' && clavePaso?.tipo === 'opciones') {
        posiciones.push(paso.opciones.findIndex((o) => o.clave === clavePaso.correcta));
      }
    }
  }

  // El orden del archivo llega al navegador aunque la pantalla lo mezcle.
  if (posiciones.length >= 3 && new Set(posiciones).size === 1) {
    problemas.push('La alternativa correcta está siempre en la misma posición: el orden revela la respuesta');
  }

  problemas.push(...problemasDeTexto(certificacion, 'contenido'), ...problemasDeTexto(clave, 'clave'));
  return problemas;
}

function repetidas(lista: readonly { clave: string }[], nombre: string): string[] {
  const claves = lista.map((x) => x.clave);
  const dobles = new Set(claves.filter((c, i) => claves.indexOf(c) !== i));
  return [...dobles].map((c) => `Clave repetida en ${nombre}: «${c}»`);
}

function sobrantes(registro: Readonly<Record<string, unknown>>, lista: readonly { clave: string }[]): string[] {
  return Object.keys(registro).filter((c) => !lista.some((x) => x.clave === c));
}

function problemasDePaso(paso: Paso, clave: ClavePaso): string[] {
  if (paso.tipo === 'opciones' && clave.tipo === 'opciones') {
    const problemas = repetidas(paso.opciones, 'alternativas');
    if (paso.opciones.length < 2) problemas.push('necesita al menos dos alternativas');
    if (!paso.opciones.some((o) => o.clave === clave.correcta)) {
      problemas.push(`la respuesta «${clave.correcta}» no es una alternativa`);
    }
    for (const e of Object.keys(clave.errores ?? {}))
      if (e === clave.correcta || !paso.opciones.some((o) => o.clave === e))
        problemas.push(`el mensaje de error «${e}» no es de una alternativa incorrecta`);
    return problemas;
  }
  if (paso.tipo === 'numero' && clave.tipo === 'numero') {
    const problemas: string[] = [];
    if (!Number.isInteger(paso.decimales) || paso.decimales < 0) problemas.push('«decimales» debe ser un entero ≥ 0');
    if (!Number.isFinite(clave.valor)) problemas.push('la respuesta no es un número');
    if (clave.tolerancia !== undefined && !(clave.tolerancia >= 0)) problemas.push('la tolerancia debe ser ≥ 0');
    // Un acierto redondeado nunca puede recibir un mensaje de error, ni un error recibir el de otro.
    const holgura = clave.tolerancia ?? toleranciaPorDecimales(paso.decimales);
    (clave.errores ?? []).forEach((e, i, lista) => {
      if (Math.abs(e.valor - clave.valor) <= holgura) problemas.push(`el error ${e.valor} se acepta como correcto`);
      if (lista.some((o, j) => j < i && Math.abs(o.valor - e.valor) <= toleranciaDeError(o.valor)))
        problemas.push(`el error ${e.valor} se confunde con otro`);
    });
    return problemas;
  }
  if (paso.tipo === 'clasificar' && clave.tipo === 'clasificar') {
    const problemas = [...repetidas(paso.elementos, 'elementos'), ...repetidas(paso.categorias, 'categorías')];
    if (paso.elementos.length === 0) problemas.push('no tiene elementos');
    for (const elemento of paso.elementos) {
      const categoria = clave.correctas[elemento.clave];
      if (!paso.categorias.some((c) => c.clave === categoria)) {
        problemas.push(`el elemento «${elemento.clave}» no tiene una categoría válida`);
      }
    }
    for (const s of sobrantes(clave.correctas, paso.elementos)) problemas.push(`la clave sobra para «${s}»`);
    for (const [e, porCategoria] of Object.entries(clave.errores ?? {}))
      for (const c of Object.keys(porCategoria))
        if (clave.correctas[e] === undefined || clave.correctas[e] === c || !paso.categorias.some((x) => x.clave === c))
          problemas.push(`el mensaje de error «${e}/${c}» no es de una clasificación incorrecta`);
    return problemas;
  }
  return [`el paso es «${paso.tipo}» y su clave es «${clave.tipo}»`];
}

/** Busca fórmulas que se verían crudas: `$` sin cerrar, o `^` y comandos LaTeX fuera de `$…$`. */
function problemasDeTexto(valor: unknown, ruta: string): string[] {
  if (typeof valor === 'string') {
    const fuera = valor.replace(/\$\$[^$]+\$\$/g, '').replace(/\$[^$]+\$/g, '');
    if (fuera.includes('$')) return [`${ruta}: hay un «$» sin cerrar`];
    if (/\^|\\[a-zA-Z]+/.test(fuera)) return [`${ruta}: hay una fórmula fuera de «$…$»`];
    return [];
  }
  if (typeof valor !== 'object' || valor === null) return [];
  return Object.entries(valor).flatMap(([k, v]) => problemasDeTexto(v, `${ruta}.${k}`));
}
