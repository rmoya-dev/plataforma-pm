import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
import { apoyos } from './apoyos.ts';
import { baseLogaritmo, exponenteBuscado, recuerdo } from './laboratorios.ts';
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
  laboratorios: { descubre: baseLogaritmo, resuelve: exponenteBuscado, aplica: recuerdo },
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
      titulo: '¿A qué exponente elevo?',
      parrafos: [
        'Hasta ahora conocías el exponente y calculabas la potencia. Ahora es al revés: conoces el resultado y buscas el exponente.',
        'Ese exponente se llama [[logaritmo]]. La [[base]] es la misma en las dos formas de escribirlo.',
      ],
      formulas: [
        {
          tex: '\\log_b(a)=x\\iff b^{x}=a',
          lectura: '«Logaritmo de $a$ en base $b$»: ¿a qué exponente elevo $b$ para obtener $a$?',
        },
      ],
      puntos: [
        '$\\log_2(8)=3$, porque $2^{3}=8$.',
        '$\\log(a)$ sin base escrita usa la base 10: $\\log(100)=2$.',
        '$\\ln(a)$ usa la base $e$, el número $2.718\\ldots$ que ya conoces.',
        'Solo hay logaritmo de números positivos.',
      ],
      idea: 'El logaritmo deshace la potencia, igual que la división deshace la multiplicación.',
      ampliar: [
        {
          titulo: '¿Por qué no hay logaritmo de cero?',
          parrafos: [
            'Preguntaría: ¿a qué exponente elevo 10 para obtener 0?',
            '$10^{-1}=0.1$, $10^{-2}=0.01$, $10^{-9}$ es diminuto, pero nunca llega a 0. No hay respuesta.',
            'Con un número negativo pasa lo mismo: una potencia de 10 siempre es positiva.',
          ],
        },
      ],
    },
    resuelve: {
      titulo: 'Bajar el exponente',
      parrafos: [
        'Para [[despejar]] una incógnita que está en el exponente se aplica logaritmo a los dos lados. Así el exponente baja y queda multiplicando.',
        'La calculadora trae dos teclas: $\\log$ y $\\ln$, el [[logaritmo natural]]. Para dividir dos logaritmos sirve cualquiera, si usas la misma arriba y abajo.',
      ],
      formulas: [
        {
          tex: 'b^{x}=a\\;\\Rightarrow\\;x=\\dfrac{\\ln(a)}{\\ln(b)}',
          lectura: 'Logaritmo del resultado, dividido entre el logaritmo de la base.',
        },
        { tex: 'e^{x}=a\\;\\Rightarrow\\;x=\\ln(a)', lectura: 'Con base $e$ es más corto, porque $\\ln(e)=1$.' },
      ],
      puntos: [
        'Primero deja sola la potencia. Recién después aplica logaritmo.',
        'Si la incógnita está dentro del logaritmo, pasa a potencia: $\\log(x)=2$ es $x=10^{2}$.',
        'Comprueba siempre: reemplaza tu respuesta en la ecuación.',
      ],
      idea: 'Dividir dos logaritmos no es lo mismo que el logaritmo de una división.',
      ampliar: [
        {
          titulo: '¿Por qué baja el exponente?',
          parrafos: [
            '$\\log(100)=2$ y $\\log(100^{3})=\\log(1\\,000\\,000)=6$.',
            'Elevar al cubo multiplicó el logaritmo por 3: $\\log(100^{3})=3\\cdot\\log(100)$.',
            'Eso pasa siempre: $\\ln(b^{x})=x\\cdot\\ln(b)$.',
          ],
        },
      ],
    },
    aplica: {
      titulo: 'Cambios rápidos al inicio y lentos después',
      parrafos: [
        'Una función con [[logaritmo]] cambia mucho al comienzo y cada vez menos. Así se comporta el olvido: por eso conviene registrar pronto un testimonio.',
      ],
      formulas: [
        {
          tex: 'f(t)=80-17\\log(t+1)',
          lectura: '80 es el valor al inicio, porque $\\log(1)=0$. El 17 dice qué tan rápido baja.',
        },
      ],
      puntos: [
        'Valor inicial: usa $t=0$.',
        'Para hallar un tiempo: deja solo el logaritmo y pásalo a potencia de 10.',
        'Si el modelo usa $e$: deja sola la potencia y aplica $\\ln$.',
        'Un modelo solo vale en el intervalo que indica.',
      ],
      idea: 'Un modelo de promedios orienta, pero no decide sobre una persona.',
    },
  },
};
