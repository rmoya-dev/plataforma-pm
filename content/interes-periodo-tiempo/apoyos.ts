import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  aurelio: {
    titulo: 'Dónde está la incógnita',
    parrafos: [
      'Antes de operar, mira qué lugar ocupa la incógnita. Si suma, se resta. Si multiplica, se divide. Cada lugar pide una operación distinta.',
    ],
    ejemplo: {
      situacion: 'Compara $1.05+t=1.5$, $1.05\\cdot t=1.5$ y $t^{2}=1.5$.',
      pasos: [
        'En la primera, $t$ suma: se resta $1.05$.',
        'En la segunda, $t$ multiplica: se divide entre $1.05$.',
        'En la tercera, $t$ está abajo, como base: se saca raíz.',
        'Si $t$ estuviera arriba, ninguna de las tres serviría.',
      ],
    },
    cuidado: 'Reemplaza tu respuesta en la ecuación: es la forma más rápida de saber si sirve.',
  },
  asistente: {
    titulo: 'El logaritmo de una división',
    parrafos: [
      'En $\\ln\\left(\\dfrac{M}{C}\\right)$ los paréntesis mandan: primero se divide y al final se aplica el [[logaritmo]] una sola vez.',
    ],
    ejemplo: {
      situacion: 'Calcula $\\ln\\left(\\dfrac{800}{200}\\right)$ y compáralo con $\\dfrac{\\ln(800)}{\\ln(200)}$.',
      pasos: [
        'Divide dentro: $800\\div200=4$.',
        'Aplica una vez: $\\ln(4)\\approx1.3863$.',
        'Lo otro da $6.6846\\div5.2983\\approx1.2616$. No es lo mismo.',
        'Con una resta sí coincide: $6.6846-5.2983=1.3863$.',
      ],
    },
    cuidado: 'Simplifica siempre la división antes de tocar la tecla $\\ln$.',
  },
  duplicar: {
    titulo: 'El despeje completo',
    parrafos: [
      'Plantea, divide entre el [[capital]] y aplica logaritmo. Si la meta es el doble, después de dividir queda 2, sea cual sea el capital.',
    ],
    ejemplo: {
      situacion: 'S/ 3 000 al 5 % anual, con capitalización anual. ¿Cuándo serán S/ 9 000?',
      pasos: [
        'Plantea: $3\\,000\\,(1.05)^{t}=9\\,000$.',
        'Divide entre 3 000: $(1.05)^{t}=3$.',
        'Aplica $\\ln$: $t\\cdot\\ln(1.05)=\\ln(3)$.',
        'Divide: $t=\\dfrac{1.098612}{0.048790}\\approx22.52$ años.',
      ],
      completar: [
        'Divide: $9\\,000\\div3\\,000=$ {{3}}.',
        'La base es {{1.05}}.',
        'El tiempo está entre {{22}} y 23 años.',
      ],
    },
    cuidado: 'Usa al menos 5 decimales en los logaritmos, o escribe toda la cuenta de una vez.',
  },
  capital: {
    titulo: 'Qué pasa al dividir entre el capital',
    parrafos: [
      'Escribe la ecuación de cada persona y divide entre su [[capital]]. Compara lo que queda: si las ecuaciones son iguales, el tiempo también.',
    ],
    ejemplo: {
      situacion: 'Luis tiene S/ 200 y Ana S/ 7 000, al 5 % anual. ¿Quién triplica antes?',
      pasos: [
        'Luis: $200\\,(1.05)^{t}=600$. Al dividir: $(1.05)^{t}=3$.',
        'Ana: $7\\,000\\,(1.05)^{t}=21\\,000$. Al dividir: $(1.05)^{t}=3$.',
        'Compara las dos ecuaciones que quedaron.',
      ],
    },
    cuidado: 'Una meta más grande en soles no siempre es una meta más lejana.',
  },
  maria: {
    titulo: 'Primero en periodos, después en años',
    parrafos: [
      'Si capitaliza cada trimestre, usa la [[tasa por periodo]]: la anual dividida entre 4. El tiempo sale en esa misma unidad.',
      'Al final convierte a años.',
    ],
    ejemplo: {
      situacion: 'S/ 5 000 al 6 % anual, con capitalización mensual. ¿Cuándo serán S/ 7 000?',
      pasos: [
        'División: $\\dfrac{7\\,000}{5\\,000}=1.4$.',
        'Tasa por mes: $\\dfrac{0.06}{12}=0.005$.',
        'Meses: $\\dfrac{\\ln(1.4)}{\\ln(1.005)}\\approx67.46$.',
        'Años: $67.46\\div12\\approx5.62$.',
      ],
    },
    cuidado: 'Escribe la unidad junto a cada resultado: 67 meses no son 67 años.',
  },
  detector: {
    titulo: 'Comparar lo prometido con lo real',
    parrafos: [
      'Calcula cuánto tarda de verdad con esa tasa. Si el volante promete menos tiempo, no puede ser cierto. Si promete más, sí se cumple.',
    ],
    ejemplo: {
      situacion: '«Con 5 % anual, tu dinero se duplica en 10 años». ¿Es posible?',
      pasos: [
        'Tiempo real: $\\dfrac{\\ln(2)}{\\ln(1.05)}\\approx14.21$ años.',
        'Promete 10, que es menos.',
        'En 10 años el dinero solo se multiplica por $1.05^{10}\\approx1.63$.',
        'Es exagerada.',
      ],
    },
    cuidado: 'Si capitaliza cada mes, usa la tasa mensual y convierte los meses a años.',
  },
  'interes-triple': {
    titulo: 'Interés no es monto',
    parrafos: [
      'El [[monto]] incluye el dinero que pusiste. El interés es solo lo que se agregó. Traduce la frase con un número fácil, como S/ 100.',
    ],
    ejemplo: {
      situacion: '«¿Cuándo el interés será igual a lo que deposité?»',
      pasos: [
        'Supón un depósito de S/ 100.',
        'Interés igual a lo depositado: S/ 100.',
        'Monto: $100+100=200$.',
        'Entonces $\\dfrac{M}{C}=\\dfrac{200}{100}=2$.',
      ],
    },
    cuidado: 'Subraya en la pregunta si habla del interés o del dinero total.',
  },
  edad: {
    titulo: 'El tiempo está en el exponente',
    parrafos: [
      'Con el mismo capital y la misma tasa, lo único distinto es el exponente. Cuenta cuántos años creció el dinero de cada persona.',
    ],
    ejemplo: {
      situacion: 'Dos hermanos ponen S/ 1 000 al 6 %. Uno lo deja 10 años y el otro, 20.',
      pasos: [
        '10 años: $1\\,000\\,(1.06)^{10}\\approx1\\,790.85$.',
        '20 años: $1\\,000\\,(1.06)^{20}\\approx3\\,207.14$.',
        'El doble de tiempo no da el doble de interés: da mucho más.',
      ],
    },
    cuidado: 'Si las dos ponen lo mismo, el capital no cambia quién gana.',
  },
  consignacion: {
    titulo: 'Tres tiempos en la misma unidad',
    parrafos: [
      'Como todas parten del mismo capital y van a la misma meta, la división es una sola. Lo que cambia es la [[tasa por periodo]] y la unidad del resultado.',
    ],
    pistas: [
      '¿Cuánto da la meta dividida entre lo que tiene? Ese número sirve para las tres entidades.',
      'En la que capitaliza cada mes, el primer resultado sale en meses. ¿Qué falta hacer?',
    ],
    ejemplo: {
      situacion:
        'S/ 20 000 deben llegar a S/ 25 000. Entidad 1: 6 % anual. Entidad 2: 5.9 % con capitalización mensual.',
      pasos: [
        'División para las dos: $25\\,000\\div20\\,000=1.25$.',
        'Entidad 1: $\\dfrac{\\ln(1.25)}{\\ln(1.06)}\\approx3.83$ años.',
        'Entidad 2: $\\dfrac{\\ln(1.25)}{\\ln\\left(1+\\frac{0.059}{12}\\right)}\\approx45.50$ meses.',
        'En años: $45.50\\div12\\approx3.79$. Llega antes la segunda.',
      ],
    },
    cuidado: 'Aquí gana el menor número: es un tiempo, no un monto.',
  },
};
