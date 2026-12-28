import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
import { apoyos } from './apoyos.ts';
import { carrera, duplicar, meta } from './laboratorios.ts';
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
  laboratorios: { despeja: meta, calcula: duplicar, aplica: carrera },
  graficas: {},
  teoria: {
    despeja: {
      titulo: 'Ahora la incógnita es el tiempo',
      parrafos: [
        'Es la misma fórmula del interés compuesto. Antes conocías el tiempo y buscabas el [[monto]]; ahora conoces la meta y buscas cuánto tarda.',
        'El tiempo está en el exponente. Para bajarlo usas lo que aprendiste en el tema anterior: el [[logaritmo]].',
      ],
      formulas: [
        { tex: 'C\\,(1+r)^{t}=M', lectura: 'Capitaliza una vez al año: $t$ son los años.' },
        {
          tex: 't=\\dfrac{\\ln(M/C)}{\\ln(1+r)}',
          lectura: 'Primero divide la meta entre el capital. Después, los logaritmos.',
        },
      ],
      puntos: [
        'Divide entre el capital: $(1+r)^{t}=\\dfrac{M}{C}$.',
        'Aplica $\\ln$ a los dos lados: el exponente baja.',
        'Divide entre el logaritmo de la base.',
        'Comprueba: reemplaza el tiempo en la fórmula.',
      ],
      idea: 'Primero deja sola la potencia. Recién después aplica el logaritmo.',
      ampliar: [
        {
          titulo: 'Un despeje completo, línea por línea',
          parrafos: [
            'S/ 2 000 al 6 % anual, meta S/ 5 000: $2\\,000\\,(1.06)^{t}=5\\,000$.',
            'Divide entre 2 000: $(1.06)^{t}=2.5$.',
            'Aplica $\\ln$: $t\\cdot\\ln(1.06)=\\ln(2.5)$.',
            'Divide: $t=\\dfrac{0.916291}{0.058269}\\approx15.73$ años.',
          ],
        },
      ],
    },
    calcula: {
      titulo: 'El tiempo sale en periodos',
      parrafos: [
        'Si el banco capitaliza varias veces al año, se usa la [[tasa por periodo]]. El resultado sale en esa unidad: meses, trimestres o semestres.',
        'Fíjate en algo más: al dividir la meta entre el [[capital]], solo importa cuántas veces crece el dinero.',
      ],
      formulas: [
        {
          tex: 'i=\\dfrac{r}{n}',
          lectura: 'Tasa por periodo: la anual repartida entre las $n$ capitalizaciones.',
        },
        {
          tex: '\\text{periodos}=\\dfrac{\\ln(M/C)}{\\ln(1+i)}',
          lectura: 'Divide el resultado entre $n$ para tener años.',
        },
      ],
      puntos: [
        'Si se duplica, $\\dfrac{M}{C}=2$. Si se triplica, 3.',
        'El tiempo para duplicar no depende del capital.',
        'Triplicar tarda más que duplicar, pero no el doble.',
      ],
      idea: 'Un resultado sin unidad no sirve: 26 trimestres y 26 años son cosas muy distintas.',
      ampliar: [
        {
          titulo: '¿Y si capitaliza continuamente?',
          parrafos: [
            'La fórmula es $C\\,e^{r\\,t}=M$. Divide: $e^{r\\,t}=\\dfrac{M}{C}$.',
            'Aplica $\\ln$: como $\\ln(e)=1$, queda $r\\cdot t=\\ln\\left(\\dfrac{M}{C}\\right)$.',
            'Divide entre la tasa. Para duplicar al 5 %: $t=\\dfrac{\\ln(2)}{0.05}\\approx13.86$ años.',
          ],
        },
      ],
    },
    aplica: {
      titulo: 'La mejor oferta es la que llega antes',
      parrafos: [
        'Cuando la meta es fija, no comparas montos: comparas tiempos. Cada oferta sale en su propio [[periodo]], así que primero conviértelas todas a años.',
      ],
      puntos: [
        'Lee bien la meta: «el interés es el triple» no es lo mismo que «el monto es el triple».',
        'Calcula el tiempo de cada oferta en sus periodos.',
        'Convierte todo a años.',
        'Recomienda la de menor tiempo, con cifras.',
      ],
      idea: 'En los tiempos gana el número menor.',
    },
  },
};
