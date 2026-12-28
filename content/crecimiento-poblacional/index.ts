import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
import { apoyos } from './apoyos.ts';
import { frena, proyeccion, tasa } from './laboratorios.ts';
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
  laboratorios: { explora: tasa, calcula: proyeccion, aplica: frena },
  graficas: {
    comunidad: {
      trazos: [{ funcion: { tipo: 'exponencial', c: 2800, b: 0.97, k: 0 } }],
      guias: [{ y: 0 }],
      puntos: [[0, 2800]],
      x: [-5, 100],
      y: [-400, 3300],
      ejes: { x: 'años', y: 'pobladores' },
    },
    represa: {
      trazos: [{ funcion: { tipo: 'logistica', tope: 10000, a: 4, k: 0.7 } }],
      guias: [{ y: 9000 }],
      puntos: [[0, 2000]],
      x: [-1, 14],
      y: [-800, 11500],
      ejes: { x: 'años', y: 'peces (la línea punteada marca los 9 000 exigidos)' },
    },
  },
  teoria: {
    explora: {
      titulo: 'Multiplicar por el mismo número',
      parrafos: [
        'Cuando una población cambia siempre en el mismo porcentaje, cada año se multiplica por el mismo número. Ese número es el [[factor]].',
        'Solo necesitas dos datos: la [[población inicial]] y la [[tasa]].',
      ],
      formulas: [
        {
          tex: 'N(x)=N_0\\cdot b^{x}',
          lectura: '$N_0$ es lo que hay al inicio, $b$ es el factor y $x$, cuántos periodos pasaron.',
        },
      ],
      puntos: [
        'Escribe la tasa en decimal: 2 % es $0.02$.',
        'Si crece: $b=1+0.02=1.02$. Se conserva todo y se agrega 2 %.',
        'Si decrece 3 %: $b=1-0.03=0.97$. Queda el 97 %.',
        'Si se duplica en cada periodo, $b=2$.',
      ],
      idea: 'Crecer un porcentaje no es sumar siempre lo mismo: es multiplicar siempre por lo mismo.',
      ampliar: [
        {
          titulo: '¿Por qué no basta con sumar el porcentaje?',
          parrafos: [
            'Con 1 000 personas y 10 % anual, el primer año se suman 100: hay 1 100.',
            'El segundo año, el 10 % es de 1 100: se suman 110. Hay 1 210, no 1 200.',
            'La diferencia parece pequeña, pero crece: en 20 años son 6 727 personas, y sumando siempre 100 serían 3 000.',
          ],
        },
      ],
    },
    calcula: {
      titulo: 'Avanzar y retroceder',
      parrafos: [
        'El mismo modelo responde dos preguntas: cuántos habrá y cuántos había. Para avanzar se multiplica; para retroceder se divide.',
        'El exponente cuenta cada [[periodo]], no siempre años.',
      ],
      formulas: [{ tex: 'N_0=\\dfrac{N(x)}{b^{x}}', lectura: 'Para volver al inicio, divide entre la potencia.' }],
      puntos: [
        'Avanzar: calcula la potencia y multiplica por la población inicial.',
        'Tiempo y tasa deben hablar la misma unidad. Con tasa trimestral, 2 años son 8 trimestres.',
        'Redondea solo al final. Si son personas, sin decimales.',
      ],
      idea: 'Regla rápida del 70: si crece 2 % al año, se duplica en unos $70\\div2=35$ años.',
      ampliar: [
        {
          titulo: '¿Se puede usar un exponente negativo?',
          parrafos: [
            'Sí. $1.02^{-3}$ es lo mismo que $\\dfrac{1}{1.02^{3}}$: retroceder 3 años.',
            'Así, el mismo modelo sirve para el pasado y para el futuro, si la tasa no cambió.',
          ],
        },
      ],
    },
    aplica: {
      titulo: 'Cuando hay un tope',
      parrafos: [
        'Ninguna población crece para siempre: faltan espacio, agua o alimento. El [[modelo logístico]] crece rápido al inicio y después se frena.',
        'El valor al que se acerca es la [[capacidad de carga]]. Su gráfica tiene forma de «S».',
      ],
      formulas: [
        {
          tex: 'P(x)=\\dfrac{K}{1+a\\,e^{-kx}}',
          lectura:
            '$K$ es el tope. $e$ es el número $2.718\\ldots$ del tema anterior. Con los años, $e^{-kx}$ se acerca a 0 y queda $K$.',
        },
      ],
      puntos: [
        'En una tabla se reconoce porque los aumentos son cada vez menores.',
        'Calcula por partes: exponente, potencia, denominador y división.',
        'Compara el resultado con lo que exige el caso.',
        'Un modelo es una estimación: dilo en tu conclusión.',
      ],
      idea: 'Crecer cada año no significa crecer sin límite.',
    },
  },
};
