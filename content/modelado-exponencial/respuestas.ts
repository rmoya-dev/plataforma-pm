import type { ClaveCertificacion } from '@pm/engine';

const BASE = 'Si $a>1$ la función crece; si $0<a<1$, decrece.';

export const respuestas: ClaveCertificacion = {
  retos: {
    multa: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'crece',
          pista: BASE,
          explicacion:
            'Como $1.03>1$, la función crece. Al principio parece plana, pero el crecimiento se acumula: por eso las deudas «explotan» con el tiempo (lo verás en interés compuesto).',
        },
      },
    },
    olvido: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'decrece',
          pista: BASE,
          explicacion:
            'La base 0.8 está entre 0 y 1: la función decrece. Es el modelo clásico de la curva del olvido: sin repaso, la memoria cae rápido al inicio y luego más despacio.',
        },
      },
    },
    'punto-comun': {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'cero-uno',
          pista: 'Mueve la base en el laboratorio y mira qué punto no cambia.',
          explicacion:
            'Porque $a^{0}=1$ para cualquier base. Por eso toda exponencial pura corta el eje $y$ en $(0,1)$.',
        },
      },
    },
    'rango-abajo': {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'menos-dos',
          pista: '$k$ sube o baja la curva: la asíntota pasa a $y=k$.',
          explicacion:
            'Restar 2 baja toda la curva 2 unidades: la asíntota queda en $y=-2$ y la función toma todos los valores mayores que $-2$. En la gráfica, la curva siempre queda por encima de la línea punteada.',
        },
      },
    },
    'dominio-rango': {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'uno',
          pista:
            'El dominio siempre es $\\mathbb{R}$. El rango es $(k,+\\infty)$ si la curva está por encima de la asíntota.',
          explicacion:
            'El término $4^{-x}$ nunca llega a 0, así que $f(x)$ nunca llega a 1: el rango es $(1,+\\infty)$ y la asíntota, $y=1$. El dominio de toda exponencial es $\\mathbb{R}$.',
        },
      },
    },
    testigo: {
      pasos: {
        patron: {
          tipo: 'opciones',
          correcta: 'desplazado',
          pista: 'Mira el signo del exponente y si hay un número que se suma aparte.',
          explicacion: 'El exponente es negativo y se suma 40: la curva baja, pero hacia $y=40$, no hacia 0.',
        },
        asintota: {
          tipo: 'numero',
          valor: 40,
          pista: 'El término $60e^{-0.5t}$ se acerca a 0; ¿qué número queda?',
          explicacion:
            'El término $60e^{-0.5t}$ tiende a 0, y queda 40 %. La curva baja hacia la asíntota $y=40$. (En $t=0$ vale 100 %.)',
        },
      },
    },
    rumor: {
      pasos: {
        patron: {
          tipo: 'opciones',
          correcta: 'crecimiento',
          pista: 'La base es $1.5$: ¿es mayor o menor que 1?',
          explicacion: 'La base $1.5>1$ indica crecimiento: cada hora el número se multiplica por 1.5.',
        },
        inicial: {
          tipo: 'numero',
          valor: 50,
          pista: 'Evalúa en $t=0$: $1.5^{0}=1$, así que $N(0)=50\\cdot1$.',
          explicacion: 'Evaluar en $t=0$ da el valor inicial: $N(0)=50\\cdot1.5^{0}=50$.',
        },
      },
    },
    practicante: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'no',
          pista: 'Revisa si el resultado tiene sentido: ¿una cantidad de fármaco puede ser negativa?',
          explicacion:
            'El exponente no es un factor. $R(3)=75e^{-0.3\\cdot3+0.1}=75e^{-0.8}\\approx33.70$ mg. Además, una cantidad de fármaco jamás puede ser negativa: eso debió alertarlo.',
        },
      },
    },
    peritaje: {
      dictamen:
        'A las 8 h quedan $\\approx7.52$ mg (casi 9 % de la dosis inicial de 82.89 mg), no cero. La función nunca llega a 0 exactamente: cualquier umbral de «no significativo» debe fijarse por una norma médica (con 1 mg se alcanzaría a las $\\approx14.7$ h). La afirmación de la defensa no se sostiene con este modelo.',
      pasos: {
        lee: {
          tipo: 'opciones',
          correcta: 'decaimiento',
          pista: 'Mira el signo de $t$ en el exponente. ¿Se suma algún número fuera de la potencia?',
          explicacion: 'Exponente decreciente: decaimiento puro hacia 0 (el $+0.1$ solo ajusta la dosis inicial).',
        },
        evalua: {
          tipo: 'numero',
          valor: 75 * Math.exp(-2.3),
          pista: 'Calcula primero el exponente completo, con su signo.',
          guia: [
            'Reemplaza $t=8$ en el exponente: $-0.3(8)+0.1=-2.3$.',
            'Eleva: $R(8)=75e^{-2.3}$. En tu calculadora usa la tecla $e^{x}$.',
            'Redondea solo el resultado final, a 2 decimales.',
          ],
          explicacion: '$R(8)=75e^{-0.3(8)+0.1}=75e^{-2.3}\\approx7.52$ mg.',
        },
        interpreta: {
          tipo: 'opciones',
          correcta: 'presente',
          pista: 'Traduce el número que calculaste a la situación.',
          explicacion: 'Ojo con la conclusión: 7.52 mg no es cero; la función solo se acerca a su asíntota $y=0$.',
        },
        asintota: {
          tipo: 'numero',
          valor: 0,
          pista: 'Es el valor de la línea punteada de la gráfica.',
          explicacion: 'La asíntota es $y=0$: el fármaco se acerca a 0, sin llegar exactamente.',
        },
      },
    },
  },
};
