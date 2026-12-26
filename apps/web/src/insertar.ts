/** Un botón del editor. Lo que esté seleccionado ocupa el lugar de `ejemplo`. */
export interface Plantilla {
  nombre: string;
  /** LaTeX que se dibuja en el botón. Sin él, el botón muestra su nombre. */
  muestra?: string;
  antes: string;
  ejemplo: string;
  despues: string;
}

export const PLANTILLAS: readonly Plantilla[] = [
  { nombre: 'Fórmula', antes: '', ejemplo: 'x', despues: '' },
  { nombre: 'Fracción', muestra: '\\frac{a}{b}', antes: '\\frac{', ejemplo: 'a', despues: '}{b}' },
  { nombre: 'Potencia', muestra: 'x^{2}', antes: '', ejemplo: 'x', despues: '^{2}' },
  { nombre: 'Subíndice', muestra: 'x_{1}', antes: '', ejemplo: 'x', despues: '_{1}' },
  { nombre: 'Raíz cuadrada', muestra: '\\sqrt{x}', antes: '\\sqrt{', ejemplo: 'x', despues: '}' },
  { nombre: 'Logaritmo', muestra: '\\log x', antes: '\\log(', ejemplo: 'x', despues: ')' },
  { nombre: 'Por', muestra: '\\times', antes: '\\times ', ejemplo: '', despues: '' },
  { nombre: 'Menor o igual', muestra: '\\leq', antes: '\\leq ', ejemplo: '', despues: '' },
  { nombre: 'Mayor o igual', muestra: '\\geq', antes: '\\geq ', ejemplo: '', despues: '' },
  { nombre: 'Distinto', muestra: '\\neq', antes: '\\neq ', ejemplo: '', despues: '' },
];

/**
 * Inserta la plantilla y pone los signos $ solo si el cursor no está ya dentro de una fórmula.
 * Devuelve también qué dejar seleccionado, para que al escribir se reemplace el ejemplo.
 */
export function insertarFormula(
  texto: string,
  inicio: number,
  fin: number,
  { antes, ejemplo, despues }: Plantilla,
): { texto: string; inicio: number; fin: number } {
  // Un signo no reemplaza nada, y una selección que cruza fórmulas o renglones no se puede envolver: van después.
  const desde = !ejemplo || /[$\n]/.test(texto.slice(inicio, fin)) ? fin : inicio;
  const dentro = (texto.slice(0, desde).match(/\$/g) ?? []).length % 2 === 1;
  const signo = dentro ? '' : '$';
  const contenido = ejemplo ? texto.slice(desde, fin) || ejemplo : '';
  const previo = texto.slice(0, desde) + signo + antes;
  return {
    texto: previo + contenido + despues + signo + texto.slice(fin),
    inicio: previo.length,
    fin: previo.length + contenido.length,
  };
}
