import { NOMBRE_DIFICULTAD, nombreCarreraEjercicio, type CarreraEjercicio, type Dificultad } from './ejercicios.ts';
import { NOMBRE_UNIDAD, type Tema } from './temas.ts';

export type ModoPrompt = 'crear' | 'convertir';

export interface PedidoPrompt {
  modo: ModoPrompt;
  /** Vacío: la IA ubica cada ejercicio en su tema (solo al convertir). */
  tema: Tema | null;
  carrera: CarreraEjercicio | null;
  /** Vacío: niveles variados. */
  dificultad: Dificultad | null;
  cantidad: number;
  indicaciones: string;
}

export const MAXIMO_POR_PEDIDO = 10;

const FORMATO = String.raw`Tema: (solo el número)
Carrera: (Derecho, Psicología o Ambas)
Dificultad: (Básico, Intermedio, Avanzado o Reto)
Título: (corto, sin fórmulas)
Enunciado: (el caso, con todos los datos necesarios)
Preguntas:
a) (primera pregunta)
b) (segunda pregunta)
Datos: (datos que se extraen del caso)
Variables: (qué representa cada variable y su unidad)
Ecuación: (planteamiento y resolución, paso a paso)
Interpretación: (respuesta en palabras, dentro del caso)
===`;

const REGLAS_DE_FORMATO = String.raw`- Escribe las etiquetas tal como están, sin negritas, viñetas ni numeración, y no agregues otras.
- Separa un ejercicio del siguiente con una línea que contenga solo ===
- Escribe cada pregunta en una sola línea.
- Escribe todas las fórmulas en LaTeX entre signos de dólar simples. Ejemplo: $P(t) = 500 \cdot 2^{t}$. No uses \( \), \[ \] ni $$.
- Usa el signo $ solo para las fórmulas. Los montos van en soles y fuera de las fórmulas. Ejemplo: S/ 1 500.
- No uses tablas, imágenes ni enlaces.
- Responde solo con los ejercicios, sin saludo ni comentarios.`;

/** Texto que el docente copia en la IA que prefiera. La respuesta la lee `leerEjerciciosPegados`. */
export function construirPrompt(p: PedidoPrompt, temas: readonly Tema[]): string {
  const crear = p.modo === 'crear';
  const pedido: string[] = [];
  if (crear) pedido.push(`- Cantidad: ${p.cantidad}`);
  if (p.tema) {
    pedido.push(
      `- Tema: ${p.tema.numero}. ${p.tema.titulo} (unidad ${p.tema.unidad}: ${NOMBRE_UNIDAD[p.tema.unidad] ?? ''})`,
    );
  } else {
    pedido.push(
      '- Tema: ubica cada ejercicio en uno de estos temas y escribe su número:',
      ...temas.map((t) => `  ${t.numero}. ${t.titulo}`),
    );
  }
  pedido.push(
    `- Carrera: ${nombreCarreraEjercicio(p.carrera)}${p.carrera ? '' : ' (casos que sirvan para Derecho y para Psicología)'}`,
    `- Dificultad: ${p.dificultad ? NOMBRE_DIFICULTAD[p.dificultad] : `${crear ? 'variada; ' : ''}indica en cada ejercicio la que le corresponda`}`,
  );

  const reglas = crear
    ? `- Usa solo lo que corresponde al tema indicado; no adelantes contenidos de temas posteriores.
- Plantea situaciones verosímiles de la carrera, con nombres ficticios. No uses personas, empresas ni casos reales.
- Trata con respeto los temas sensibles y no cites leyes ni estudios si no estás seguro de que existen.
- Varía los contextos y los datos: ningún ejercicio debe ser copia de otro con números distintos.
- Incluye de 2 a 4 preguntas por ejercicio, de lo simple a lo complejo. La última pide interpretar el resultado.
- Resuelve cada ejercicio y comprueba el resultado antes de escribirlo. Los datos deben alcanzar para responder.`
    : `- Convierte todos los ejercicios del material que adjunto o pego al final, en el mismo orden.
- Conserva los datos, los números y las preguntas originales. No agregues ejercicios ni cambies su sentido.
- Si el material trae la solución, úsala. Si no la trae, resuélvelo tú y comprueba el resultado.
- Si algo no se lee o falta un dato, escribe [REVISAR] en ese lugar; no lo inventes.
- No copies nombres, códigos ni correos de estudiantes.`;

  const extra = p.indicaciones.trim();
  return [
    `Eres docente universitario de Pensamiento Matemático en el Perú. ${
      crear ? 'Redacta ejercicios nuevos' : 'Pasa mis ejercicios a un formato fijo'
    } para estudiantes que resuelven en su cuaderno y muestran su procedimiento. Escribe en español.`,
    `PEDIDO\n${pedido.join('\n')}`,
    ...(extra ? [`INDICACIONES ADICIONALES\n${extra}`] : []),
    `REGLAS\n${reglas}`,
    `FORMATO DE CADA EJERCICIO\n${FORMATO}`,
    `REGLAS DEL FORMATO\n${REGLAS_DE_FORMATO}`,
    ...(crear ? [] : ['MATERIAL\n(Adjunta tu archivo o pega aquí tus ejercicios)']),
  ].join('\n\n');
}
