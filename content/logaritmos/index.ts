import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { baseLogaritmo, exponenteBuscado } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  laboratorios: { descubre: baseLogaritmo, resuelve: exponenteBuscado },
  graficas: {
    dominio: {
      trazos: [{ funcion: { tipo: 'logaritmo', a: 1, base: 10, h: -3, k: 0 } }],
      guias: [{ x: 3 }],
      puntos: [[4, 0]],
      x: [-1, 14],
      y: [-2.5, 2],
    },
    'puntaje-inicial': {
      trazos: [{ funcion: { tipo: 'logaritmo', a: -17, base: 10, h: 1, k: 80 } }],
      puntos: [[0, 80]],
      x: [-1.5, 13],
      y: [-8, 95],
      ejes: { x: 'meses', y: 'puntaje promedio' },
    },
    dosis: {
      trazos: [{ funcion: { tipo: 'exponencial', c: 75, b: Math.E, k: 0, r: -0.3 } }],
      guias: [{ y: 10 }],
      puntos: [[0, 75]],
      x: [-1, 14],
      y: [-8, 85],
      ejes: { x: 'horas', y: 'miligramos (la línea punteada marca 10 mg)' },
    },
    testimonio: {
      trazos: [{ funcion: { tipo: 'logaritmo', a: -17, base: 10, h: 1, k: 80 } }],
      puntos: [[0, 80]],
      x: [-1.5, 13],
      y: [-8, 95],
      ejes: { x: 'meses', y: 'puntaje promedio (la línea punteada marca 63)' },
      guias: [{ y: 63 }],
    },
  },
  teoria: {
    descubre: {
      titulo: 'El logaritmo busca un exponente',
      parrafos: [
        '$\\log_b(a)=x$ significa lo mismo que $b^{x}=a$. El logaritmo responde a la pregunta: ¿a qué exponente elevo $b$ para obtener $a$?',
      ],
      puntos: [
        '$\\log_2(8)=3$, porque $2^{3}=8$.',
        '$\\log(a)$ sin base escrita usa la base 10.',
        '$\\ln(a)$ usa la base $e\\approx2.71828$.',
        'Solo existe el logaritmo de números positivos: $a>0$.',
      ],
      idea: 'El logaritmo deshace la potencia, igual que la división deshace la multiplicación.',
    },
    resuelve: {
      titulo: 'Ecuaciones con el exponente desconocido',
      parrafos: [
        'Si la incógnita está en el exponente, se aplica logaritmo a ambos lados: $\\ln\\left(b^{x}\\right)=x\\cdot\\ln(b)$.',
      ],
      puntos: [
        'Primero deja sola la potencia.',
        'Después aplica logaritmo: si $b^{x}=a$, entonces $x=\\dfrac{\\ln(a)}{\\ln(b)}$.',
        'Si la base es $e$, es más corto: $\\ln\\left(e^{x}\\right)=x$.',
        'Si la incógnita está dentro del logaritmo, pasa a potencia: $\\log(x)=2$ equivale a $x=10^{2}$.',
      ],
      idea: 'Cuidado: $\\dfrac{\\ln(a)}{\\ln(b)}$ no es lo mismo que $\\ln\\left(\\dfrac{a}{b}\\right)$.',
    },
    aplica: {
      titulo: 'Modelos con logaritmos',
      parrafos: ['Una función como $f(t)=80-17\\log(t+1)$ cambia rápido al inicio y después cada vez más lento.'],
      puntos: [
        'Para conocer el valor inicial, usa $t=0$ y recuerda que $\\log(1)=0$.',
        'Para hallar el tiempo, deja solo el logaritmo y pasa a potencia.',
        'Si el modelo usa $e$, aplica $\\ln$ para despejar.',
        'Revisa siempre el dominio: un modelo solo vale en el intervalo que indica.',
      ],
      idea: 'La curva del olvido es rápida al comienzo: por eso importa registrar pronto un testimonio.',
    },
  },
};
