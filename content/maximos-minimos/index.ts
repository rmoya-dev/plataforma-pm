import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
import { apoyos } from './apoyos.ts';
import { charla, forma, vertice } from './laboratorios.ts';
import { practicaReto } from './practica.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  guiado: true,
  base,
  cierre,
  curiosidad,
  glosario,
  practicaReto,
  apoyos,
  laboratorios: { observa: forma, calcula: vertice, aplica: charla },
  graficas: {
    forma: {
      trazos: [{ funcion: { tipo: 'parabola', a: 1, b: -6, c: 7 } }],
      puntos: [[3, -2]],
      x: [-2, 8],
      y: [-4, 10],
    },
    estudio: {
      trazos: [{ funcion: { tipo: 'parabola', a: -1, b: 6, c: 5 } }],
      puntos: [[0, 5]],
      x: [-1.5, 8],
      y: [-2, 17],
      ejes: { x: 'abogados', y: 'casos por semana' },
    },
    memoria: {
      trazos: [{ funcion: { tipo: 'parabola', a: -2, b: 12, c: 4 } }],
      puntos: [[3, 22]],
      x: [-1, 8],
      y: [-3, 26],
      ejes: { x: 'minutos de repaso', y: 'palabras recordadas' },
    },
    renta: {
      trazos: [{ funcion: { tipo: 'parabola', a: -40, b: 200, c: 0 } }],
      puntos: [[0, 0]],
      x: [-1, 7],
      y: [-130, 310],
      ejes: { x: 'aumentos de S/ 20', y: 'soles de más o de menos frente al ingreso actual' },
    },
  },
  teoria: {
    observa: {
      titulo: 'Una curva con un punto especial',
      parrafos: [
        'Una [[función]] da un resultado para cada valor de $x$. Ese resultado se escribe $f(x)$. Por ejemplo, si $f(x)=x^{2}+1$, entonces $f(2)=5$.',
        'Cuando la función tiene $x^{2}$, su gráfica es una [[parábola]]. Su punto más alto o más bajo se llama [[vértice]].',
      ],
      puntos: [
        'En la gráfica, $x$ se lee en el eje horizontal y $f(x)$, en el vertical.',
        'Si el número de $x^{2}$ es positivo, la curva se abre hacia arriba y tiene un mínimo.',
        'Si es negativo, se abre hacia abajo y tiene un máximo.',
        'La curva es [[simétrica]]: a la misma distancia del vértice, los resultados se repiten.',
      ],
      idea: 'El vértice responde a dos preguntas: dónde ocurre lo máximo o lo mínimo, y cuánto vale.',
      ampliar: [
        {
          titulo: '¿Por qué el signo decide la forma?',
          parrafos: [
            'Un número al cuadrado nunca es negativo, y crece rápido al alejarse del cero.',
            'Si se multiplica por un número positivo, los extremos suben: la curva parece una U. Si se multiplica por uno negativo, los extremos bajan.',
          ],
        },
      ],
    },
    calcula: {
      titulo: 'Cómo hallar el vértice',
      parrafos: ['Para $f(x)=ax^{2}+bx+c$, el [[vértice]] $(h,k)$ se halla en dos pasos.'],
      formulas: [
        { tex: 'h=-\\dfrac{b}{2a}', lectura: 'Dónde ocurre: con qué valor de $x$.' },
        { tex: 'k=f(h)', lectura: 'Cuánto vale: escribe $h$ en lugar de $x$ y calcula.' },
      ],
      puntos: [
        '$a$ es el número de $x^{2}$ y $b$, el de $x$, cada uno con su signo.',
        'Usa paréntesis cuando $a$ o $b$ sean negativos.',
        'Comprueba con un valor vecino: debe dar menos que el máximo o más que el mínimo.',
      ],
      idea: 'No confundas las preguntas: «¿cuántos abogados?» pide $h$; «¿cuántos casos?» pide $k$.',
      ampliar: [
        {
          titulo: '¿De dónde sale esa fórmula?',
          parrafos: [
            'La función $x^{2}-6x$ vale cero en $x=0$ y en $x=6$. Como la curva es [[simétrica]], su vértice está justo en medio: en 3.',
            'La fórmula da lo mismo: $-\\dfrac{-6}{2}=3$. Sumar un número a la función sube o baja la curva, pero no mueve ese centro.',
          ],
        },
        {
          titulo: 'El rango',
          parrafos: [
            'El [[rango]] son los resultados posibles. Si hay un máximo $k$, son todos los que no lo superan: $y\\leq k$. Si hay un mínimo, $y\\geq k$.',
          ],
        },
      ],
    },
    aplica: {
      titulo: 'Interpretar y decidir',
      parrafos: [
        'Hallar el [[vértice]] es la mitad del trabajo. La otra mitad es decir qué significa y si se puede aplicar.',
      ],
      puntos: [
        '$h$ responde «¿cuándo?», «¿cuántos?» o «¿a qué precio?».',
        '$k$ responde «¿cuál es el máximo o el mínimo?».',
        'Más no siempre es mejor: después del máximo, el resultado baja.',
        'Si $h$ no es entero y la cantidad sí debe serlo, compara los enteros vecinos.',
      ],
      idea: 'Un [[modelo]] vale en un intervalo razonable; fuera de él puede dar resultados absurdos.',
    },
  },
};
