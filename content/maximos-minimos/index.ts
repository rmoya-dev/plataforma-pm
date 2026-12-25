import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { forma, vertice } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  laboratorios: { observa: forma, calcula: vertice },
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
      ejes: { x: 'aumentos de S/ 20', y: 'soles de más o de menos frente al ingreso actual' },
    },
  },
  teoria: {
    observa: {
      titulo: 'El vértice manda',
      parrafos: ['La gráfica de $f(x)=ax^{2}+bx+c$ es una parábola. Su punto más alto o más bajo se llama vértice.'],
      puntos: [
        'Si $a>0$, abre hacia arriba y tiene un mínimo.',
        'Si $a<0$, abre hacia abajo y tiene un máximo.',
        'La parábola es simétrica: a la misma distancia del vértice, los valores se repiten.',
        'En $f(x)=a(x-h)^{2}+k$ el vértice se lee directo: $(h,k)$.',
      ],
      idea: 'El signo de $a$ basta para saber si hay máximo o mínimo.',
    },
    calcula: {
      titulo: 'Cómo hallar el vértice',
      parrafos: ['Para $f(x)=ax^{2}+bx+c$, el vértice $(h,k)$ se halla en dos pasos.'],
      puntos: [
        'Primero: $h=-\\dfrac{b}{2a}$. Dice dónde ocurre.',
        'Después: $k=f(h)$. Dice cuánto vale el máximo o el mínimo.',
        'Usa paréntesis cuando $b$ o $a$ sean negativos.',
        'El rango es $y\\leq k$ si hay máximo, y $y\\geq k$ si hay mínimo.',
      ],
      idea: 'No confundas las preguntas: «¿cuántos abogados?» pide $h$; «¿cuántos casos?» pide $k$.',
    },
    aplica: {
      titulo: 'Interpretar el óptimo',
      parrafos: [
        'Hallar el vértice es la mitad del trabajo. La otra mitad es decir qué significa y si se puede aplicar.',
      ],
      puntos: [
        '$h$ responde «¿cuándo?», «¿cuántos?» o «¿a qué precio?».',
        '$k$ responde «¿cuál es el máximo o el mínimo?».',
        'Más no siempre es mejor: después del máximo, el resultado baja.',
        'Si $h$ no es entero y la cantidad sí debe serlo, compara los enteros vecinos.',
      ],
      idea: 'Un modelo vale en un intervalo razonable; fuera de él puede dar resultados absurdos.',
    },
  },
};
