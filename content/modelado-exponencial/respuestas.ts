import type { ClaveCertificacion } from '@pm/engine';

const BASE = 'Si $a>1$ la función crece; si $0<a<1$, decrece.';

export const respuestas: ClaveCertificacion = {
  retos: {
    multa: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'crece',
          errores: {
            decrece: 'Casi 1, pero un poco más: cada semana se agranda. Mira la tabla.',
            constante: 'Solo con base 1 no cambia. Aquí a las 24 semanas ya es el doble.',
          },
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
          errores: {
            crece: 'Positivo no basta. Multiplica $1\\cdot0.8$: ¿da más o menos que 1?',
            'no-cambia': 'No cambia solo si la base es exactamente 1.',
          },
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
          errores: {
            'uno-cero': 'Los números están al revés: primero va $x$ y después la altura.',
            'cero-cero': '$a^{0}$ no es 0. La curva no pasa por el origen.',
            'uno-a': 'Ese punto sí está en la curva, pero su altura cambia con la base.',
          },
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
          errores: {
            cero: 'Eso sería para $2^{x}$. Falta el $-2$, que mueve la curva.',
            dos: 'Restar 2 baja la curva. Mira de qué lado del cero está la línea punteada.',
            debajo: 'La asíntota es correcta. Pero la curva está por encima de ella.',
          },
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
          errores: {
            cero: 'Eso sería para $4^{-x}$. Falta el $+1$, que sube la curva.',
            debajo: 'La asíntota es correcta. Pero $4^{-x}$ es positivo: la curva queda por encima.',
            vertical: 'El dominio y el rango están intercambiados, y la asíntota es horizontal.',
          },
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
          errores: {
            tope: 'Aquí nada se frena en un tope: revisa si la cantidad sube o baja.',
            crecimiento: 'El exponente es negativo: la cantidad baja.',
            decaimiento: 'Baja, pero no hasta 0. Mira el número que se suma aparte.',
          },
          pista: 'Mira el signo del exponente y si hay un número que se suma aparte.',
          explicacion: 'El exponente es negativo y se suma 40: la curva baja, pero hacia $y=40$, no hacia 0.',
        },
        asintota: {
          tipo: 'numero',
          valor: 40,
          errores: [
            { valor: 0, mensaje: 'Solo $60e^{-0.5t}$ se acerca a 0. El otro número se queda.' },
            { valor: 60, mensaje: 'Ese es el recuerdo que se pierde. Busca el que queda.' },
            { valor: 100, mensaje: 'Ese es el recuerdo al inicio, en $t=0$.' },
          ],
          pista: 'El término $60e^{-0.5t}$ se acerca a 0; ¿qué número queda?',
          explicacion:
            'El término $60e^{-0.5t}$ tiende a 0, y queda 40 %. La curva baja hacia la asíntota $y=40$. (En $t=0$ vale 100 %.)',
        },
      },
    },
    rumor: {
      pasos: {
        patron: {
          tipo: 'opciones',
          correcta: 'crecimiento',
          errores: {
            tope: 'No hay ningún tope en la fórmula: solo una multiplicación que se repite.',
            desplazado: 'La base es $1.5$, mayor que 1: no baja.',
            decaimiento: 'La base es $1.5$, mayor que 1: no baja.',
          },
          pista: 'La base es $1.5$: ¿es mayor o menor que 1?',
          explicacion: 'La base $1.5>1$ indica crecimiento: cada hora el número se multiplica por 1.5.',
        },
        inicial: {
          tipo: 'numero',
          valor: 50,
          errores: [
            { valor: 75, mensaje: 'Eso es después de 1 hora. Al inicio, $t=0$.' },
            { valor: 0, mensaje: '$1.5^{0}$ no es 0: es 1.' },
            { valor: 1, mensaje: '$1.5^{0}=1$, pero falta multiplicar por 50.' },
          ],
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
          errores: {
            si: 'El exponente eleva, no multiplica. ¿Puede haber $-183$ mg en la sangre?',
            signo: 'El signo está bien: el fármaco disminuye. El error es otro.',
            suma: 'Aunque sumara $0.1$, seguiría tratando la potencia como multiplicación.',
          },
          pista: 'Revisa si el resultado tiene sentido: ¿una cantidad de fármaco puede ser negativa?',
          explicacion:
            'El exponente no es un factor. $R(3)=75e^{-0.3\\cdot3+0.1}=75e^{-0.8}\\approx33.70$ mg. Además, una cantidad de fármaco jamás puede ser negativa: eso debió alertarlo.',
        },
      },
    },
    peritaje: {
      dictamen:
        'A las 8 h quedan $\\approx7.52$ mg (casi 9 % de la dosis inicial de 82.89 mg), no cero. La función nunca llega a 0 exactamente: cualquier umbral de «no significativo» debe fijarse por una norma médica (con 1 mg se alcanzaría a las $\\approx14.7$ h). La afirmación de la defensa no se sostiene con este modelo.',
      pasos: {
        lee: {
          tipo: 'opciones',
          correcta: 'decaimiento',
          errores: {
            tope: 'Aquí nada se frena en un tope: revisa si la cantidad sube o baja.',
            crecimiento: 'El exponente es negativo: la cantidad baja.',
            desplazado: 'El $+0.1$ está dentro del exponente: no se suma al resultado.',
          },
          pista: 'Mira el signo de $t$ en el exponente. ¿Se suma algún número fuera de la potencia?',
          explicacion: 'Exponente decreciente: decaimiento puro hacia 0 (el $+0.1$ solo ajusta la dosis inicial).',
        },
        evalua: {
          tipo: 'numero',
          valor: 75 * Math.exp(-2.3),
          errores: [
            {
              valor: 75 * Math.exp(2.3),
              mensaje: 'El exponente es negativo: $-0.3\\cdot8$. El fármaco debe disminuir.',
            },
            { valor: 75 * Math.exp(-2.4), mensaje: 'Falta sumar $0.1$ en el exponente.' },
            { valor: 75 * Math.exp(-2.5), mensaje: 'El $0.1$ se suma: $-2.4+0.1$.' },
            {
              valor: 75 * Math.exp(-2.4) + 0.1,
              mensaje: 'El $0.1$ está dentro del exponente: súmalo antes de elevar.',
            },
            { valor: -172.5, mensaje: 'El exponente no multiplica a 75: usa la tecla $e^{x}$.' },
          ],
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
          errores: {
            nada: 'Calculaste un número distinto de cero. Una exponencial nunca llega a cero.',
            mas: 'El exponente es negativo: cada hora queda menos.',
          },
          pista: 'Traduce el número que calculaste a la situación.',
          explicacion: 'Ojo con la conclusión: 7.52 mg no es cero; la función solo se acerca a su asíntota $y=0$.',
        },
        asintota: {
          tipo: 'numero',
          valor: 0,
          errores: [
            { valor: 75, mensaje: '75 es casi la dosis inicial. Mira hacia dónde baja la curva.' },
            { valor: 7.52, mensaje: 'Eso queda a las 8 horas. Después sigue bajando.' },
            { valor: 1, mensaje: '$e^{-0.3t}$ se acerca a 0, no a 1.' },
          ],
          pista: 'Es el valor de la línea punteada de la gráfica.',
          explicacion: 'La asíntota es $y=0$: el fármaco se acerca a 0, sin llegar exactamente.',
        },
      },
    },
  },
};
