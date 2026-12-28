import { curvaExponencial, type PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
import { apoyos } from './apoyos.ts';
import { desplazamiento, laBase, sedante } from './laboratorios.ts';
import { practicaReto } from './practica.ts';
import { respuestas } from './respuestas.ts';

const SEDANTE = curvaExponencial({ c: 75, b: Math.E, r: -0.3, s: 0.1, k: 0, x: [-1, 20], y: [-8, 100] });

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
  laboratorios: { explora: laBase, grafica: desplazamiento, aplica: sedante },
  graficas: {
    multa: curvaExponencial({ c: 1, b: 1.03, k: 0, x: [-4, 40], y: [-0.5, 4] }),
    olvido: curvaExponencial({ c: 1, b: 0.8, k: 0, x: [-2, 12], y: [-0.2, 1.6] }),
    'rango-abajo': curvaExponencial({ c: 1, b: 2, k: -2, x: [-4, 4], y: [-4, 10] }),
    'dominio-rango': curvaExponencial({ c: 1, b: 4, r: -1, k: 1, x: [-3, 3], y: [-1, 9] }),
    testigo: curvaExponencial({ c: 60, b: Math.E, r: -0.5, k: 40, x: [-1, 8], y: [-10, 150] }),
    rumor: curvaExponencial({ c: 50, b: 1.5, k: 0, x: [-1, 8], y: [-100, 1300] }),
    practicante: SEDANTE,
    peritaje: SEDANTE,
  },
  teoria: {
    explora: {
      titulo: 'Crecer multiplicando',
      parrafos: [
        'Algunas cantidades no suman siempre lo mismo: se multiplican siempre por lo mismo. Una deuda con recargo o un rumor en redes cambian así.',
        'Eso se escribe con una [[función exponencial]]: la variable está en el exponente. El número que se repite es la [[base]].',
      ],
      formulas: [
        { tex: 'f(x)=a^{x}', lectura: '$a$ se multiplica por sí mismo $x$ veces. Debe ser positivo y distinto de 1.' },
      ],
      puntos: [
        'Si la base es mayor que 1, crece. Aumentar 3 % es multiplicar por $1.03$.',
        'Si está entre 0 y 1, decrece. Quedarse con el 80 % es multiplicar por $0.80$.',
        'Al inicio, cuando $x=0$, siempre vale 1: $a^{0}=1$.',
      ],
      idea: 'Compara la base con 1: eso te dice si crece o decrece.',
      ampliar: [
        {
          titulo: '¿Por qué la base no puede ser 1 ni negativa?',
          parrafos: [
            'Con base 1 no cambia nada: $1\\cdot1\\cdot1=1$. Sale una recta horizontal.',
            'Con base negativa el signo salta: $(-2)^{2}=4$ y $(-2)^{3}=-8$. No se forma una curva.',
          ],
        },
      ],
    },
    grafica: {
      titulo: 'Subir y bajar la curva',
      parrafos: [
        'Una potencia de base positiva puede ser muy pequeña, pero nunca llega a 0. Por eso la curva se acerca a una recta sin tocarla: es la [[asíntota]].',
        'Si sumas un número, toda la curva sube, y la asíntota sube con ella. Los $x$ que puedes usar son el [[dominio]]; las alturas que salen, el [[rango]].',
        'Muchos modelos usan como base el [[número e]]. No es una letra por descubrir: es un número fijo.',
      ],
      formulas: [
        { tex: 'f(x)=a^{x}+k', lectura: 'Asíntota: $y=k$. La curva queda por encima.' },
        {
          tex: 'e\\approx2.718',
          lectura: 'Base usada para cambios continuos. Con exponente negativo, $e^{-t}$ baja hacia 0.',
        },
      ],
      puntos: [
        'Dominio: puedes usar cualquier $x$. Se escribe $\\mathbb{R}$.',
        'Rango: son las alturas que salen. Aquí, todas las mayores que $k$: $(k,+\\infty)$.',
        'Para graficar, traza la asíntota, marca $(0,f(0))$ y calcula dos o tres puntos más.',
      ],
      idea: 'La asíntota no es una llegada: es un límite al que la curva solo se acerca.',
      ampliar: [
        {
          titulo: '¿De dónde sale el número e?',
          parrafos: [
            'Imagina 1 sol que gana 100 % en un año. Si se paga todo al final, tienes 2 soles.',
            'Si se paga la mitad cada seis meses, tienes $1.5^{2}=2.25$. Si se paga cada mes, $2.61$. Cada día, $2.71$.',
            'Al repartirlo más y más, el resultado se acerca a $2.718\\ldots$: ese es $e$. Lo usarás en el tema de interés continuo.',
          ],
        },
      ],
    },
    aplica: {
      titulo: 'Leer un modelo antes de calcular',
      parrafos: [
        'Un modelo es una fórmula que imita una situación. Antes de usar la calculadora, pregúntale tres cosas: cuánto hay al inicio, si crece o decrece y hacia dónde va.',
      ],
      formulas: [
        {
          tex: 'c\\cdot b^{t}',
          lectura: '$c$ es la cantidad al inicio y $b$, el número por el que se multiplica en cada paso.',
        },
      ],
      puntos: [
        'Inicio: reemplaza $t=0$. Toda potencia con exponente 0 vale 1.',
        'Evalúa: calcula primero el exponente completo y redondea solo al final.',
        'Interpreta: di qué significa el número en el caso, con su unidad.',
        'Concluye: reconoce lo que el modelo no puede decir.',
      ],
      idea: 'Si el resultado no tiene sentido, como un fármaco negativo, revisa la cuenta.',
    },
  },
};
