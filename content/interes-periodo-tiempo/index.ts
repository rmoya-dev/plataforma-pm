import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { meta, duplicar } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  laboratorios: { despeja: meta, calcula: duplicar },
  graficas: {},
  teoria: {
    despeja: {
      titulo: 'Cómo bajar el exponente',
      parrafos: [
        'En $M=C\\,(1+i)^{t}$ el tiempo está en el exponente. Para despejarlo se usa el logaritmo: $t=\\dfrac{\\ln(M/C)}{\\ln(1+i)}$.',
      ],
      puntos: [
        'Primero divide: $\\dfrac{M}{C}=(1+i)^{t}$.',
        'Aplica logaritmo natural: $\\ln\\left(\\dfrac{M}{C}\\right)=t\\cdot\\ln(1+i)$.',
        'Divide entre el logaritmo de la base.',
        'El tiempo sale en la unidad de la tasa $i$: si es trimestral, sale en trimestres.',
      ],
      idea: '$\\ln\\left(\\dfrac{M}{C}\\right)$ es una resta de logaritmos, no una división de logaritmos.',
    },
    calcula: {
      titulo: 'Cuida la unidad',
      parrafos: [
        'Si la tasa anual $r$ capitaliza $n$ veces al año, la tasa por periodo es $i=\\dfrac{r}{n}$ y el resultado sale en periodos.',
      ],
      puntos: [
        'Para pasar a años, divide los periodos entre $n$.',
        'Si el dinero se duplica, $\\dfrac{M}{C}=2$; si se triplica, $\\dfrac{M}{C}=3$.',
        'El tiempo para duplicar no depende del capital: el capital se cancela.',
        'Triplicar tarda más que duplicar, pero no el doble.',
      ],
      idea: 'Un resultado sin unidad no sirve: 25.74 trimestres y 25.74 años son cosas muy distintas.',
    },
    aplica: {
      titulo: 'Comparar tiempos',
      parrafos: ['Cuando la meta es fija, la mejor oferta es la que llega antes.'],
      puntos: [
        'Calcula el tiempo de cada oferta en sus propios periodos.',
        'Convierte todo a años antes de comparar.',
        'Una tasa un poco menor puede ganar si capitaliza más seguido.',
        'Escribe la recomendación con los tiempos y la diferencia.',
      ],
      idea: 'Compara siempre en la misma unidad.',
    },
  },
};
