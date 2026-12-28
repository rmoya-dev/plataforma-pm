import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  ecuacion: {
    titulo: 'De la pregunta a la ecuación',
    parrafos: [
      'Una pregunta con «¿cuándo?» ya te da la cantidad final. Escribe el modelo igual a esa cantidad y deja la incógnita donde está: en el exponente.',
    ],
    ejemplo: {
      situacion: 'Las firmas de una petición siguen $F(x)=40\\cdot3^{x}$, con $x$ en días. ¿Cuándo serán 5 000?',
      pasos: [
        'La cantidad final es 5 000: reemplaza a $F(x)$.',
        'La [[población inicial]] es 40 y el [[factor]], 3.',
        'Ecuación: $40\\cdot3^{x}=5\\,000$.',
      ],
    },
    cuidado: 'No multipliques $40\\cdot3$: el exponente es solo del 3.',
  },
  aisla: {
    titulo: 'Dividir y después bajar el exponente',
    parrafos: [
      'Es el despeje del tema anterior. Primero divide entre la [[población inicial]]. Después aplica el [[logaritmo]] a los dos lados.',
    ],
    ejemplo: {
      situacion: 'Resuelve $40\\cdot3^{x}=5\\,000$.',
      pasos: [
        'Divide entre 40: $3^{x}=125$.',
        'Aplica $\\ln$: $x\\cdot\\ln(3)=\\ln(125)$.',
        'Divide: $x=\\dfrac{\\ln(125)}{\\ln(3)}\\approx4.39$ días.',
        'Comprueba: $3^{4}=81$ y $3^{5}=243$. El 125 está en medio.',
      ],
      completar: [
        'Divide: $5\\,000\\div40=$ {{125}}.',
        '$3^{4}=$ {{81}}: todavía no llega.',
        '$3^{5}=$ {{243}}: ya se pasó.',
      ],
    },
    cuidado: 'Si aplicas logaritmo antes de dividir, el número de adelante estorba.',
  },
  entre: {
    titulo: 'Estimar probando enteros',
    parrafos: [
      'Antes de usar logaritmos, prueba con números enteros. El tiempo está entre el último que no llega y el primero que se pasa.',
    ],
    ejemplo: {
      situacion: 'Un hongo ocupa $8\\cdot2^{x}$ cm² después de $x$ días. ¿Cuándo llega a 100?',
      pasos: [
        'Día 3: $8\\cdot2^{3}=64$. Todavía no.',
        'Día 4: $8\\cdot2^{4}=128$. Ya se pasó.',
        'Ocurre entre el día 3 y el día 4.',
      ],
    },
    cuidado: 'Esta estimación te sirve después para revisar el resultado de la calculadora.',
  },
  comunidad: {
    titulo: 'Cuando la población baja',
    parrafos: [
      'El camino es el mismo. Ahora la división da menos de 1 y el [[factor]] también es menor que 1: los dos logaritmos salen negativos.',
      'Menos entre menos da más: el tiempo es positivo.',
    ],
    ejemplo: {
      situacion: 'Un gremio de 900 afiliados pierde 5 % al año. ¿Cuándo tendrá 600?',
      pasos: [
        'Plantea: $900\\,(0.95)^{x}=600$.',
        'Divide entre 900: $(0.95)^{x}\\approx0.666667$.',
        'Logaritmos: $\\ln(0.666667)\\approx-0.405465$ y $\\ln(0.95)\\approx-0.051293$.',
        'Divide: $x=\\dfrac{-0.405465}{-0.051293}\\approx7.90$ años.',
      ],
    },
    cuidado: 'Guarda todos los decimales de la división: redondear a $0.67$ cambia el resultado.',
  },
  signo: {
    titulo: 'Qué significa un tiempo negativo',
    parrafos: [
      'En estos modelos $x=0$ es hoy. Un tiempo negativo habla del pasado. Si la pregunta es sobre el futuro, algo se escribió al revés.',
    ],
    ejemplo: {
      situacion: 'Para $50\\cdot2^{x}=400$, alguien obtiene $x=-3$. ¿Qué revisas?',
      pasos: [
        'La población crece de 50 a 400: debe ser en el futuro.',
        'Reemplaza: $50\\cdot2^{-3}=6.25$, no 400.',
        'Repite el despeje: $2^{x}=8$, así que $x=3$.',
        'Compara las dos cuentas para hallar qué cambió de lugar.',
      ],
    },
    cuidado: 'No le quites el signo sin más: busca de dónde salió.',
  },
  'base-e': {
    titulo: 'Con base $e$ es más corto',
    parrafos: [
      'Si la base es $e$, usa el [[logaritmo natural]]. Como $\\ln(e)=1$, el exponente baja solo y no hay que dividir entre otro logaritmo.',
    ],
    ejemplo: {
      situacion: 'Las consultas siguen $C(x)=300e^{0.08x}$, con $x$ en meses. ¿Cuándo serán 900?',
      pasos: [
        'Divide entre 300: $e^{0.08x}=3$.',
        'Aplica $\\ln$: $0.08x=\\ln(3)\\approx1.098612$.',
        'Divide entre $0.08$: $x\\approx13.73$ meses.',
      ],
    },
    cuidado: 'El número del exponente divide al final; no se le aplica logaritmo.',
  },
  imposible: {
    titulo: 'Mirar el tope antes de calcular',
    parrafos: [
      'En un modelo con [[tope]], el número de arriba de la fracción es lo máximo. Compáralo con la cantidad buscada antes de despejar.',
    ],
    ejemplo: {
      situacion: 'Un albergue sigue $A(x)=\\dfrac{300}{1+5e^{-0.4x}}$. ¿Llegará a 350 personas?',
      pasos: [
        'Con muchos años, $e^{-0.4x}$ se acerca a 0.',
        'La fracción se acerca a $\\dfrac{300}{1}=300$, sin pasarlo.',
        '350 es más que 300: no llega nunca.',
        'Si insistes en despejar, aparece el logaritmo de un número negativo, que no existe.',
      ],
    },
    cuidado: 'Que siga creciendo no significa que llegue a cualquier cantidad.',
  },
  orden: {
    titulo: '¿Qué te falta: la cantidad o el tiempo?',
    parrafos: [
      'Mira qué dato conoces. Si conoces el tiempo, reemplázalo y calcula la potencia. Si buscas el tiempo, la incógnita está arriba y necesitas el [[logaritmo]].',
    ],
    ejemplo: {
      situacion: 'Compara: «¿cuántos casos habrá en 3 meses?» y «¿en qué mes habrá 500 casos?».',
      pasos: [
        'En la primera ya conoces el tiempo: 3.',
        'Se calcula $N_0\\cdot b^{3}$: una potencia.',
        'En la segunda conoces la cantidad: 500.',
        'Se resuelve $N_0\\cdot b^{x}=500$: hace falta logaritmo.',
      ],
    },
    cuidado: 'Las palabras «cuándo» y «en cuánto tiempo» avisan que buscas un exponente.',
  },
  represa: {
    titulo: 'El despeje con tope, paso a paso',
    parrafos: [
      'Parece largo, pero deshaces una operación a la vez, de afuera hacia adentro. Primero el [[denominador]], después el 1, después el número que multiplica y al final el exponente.',
    ],
    pistas: [
      'Si 10 000 dividido entre algo da 8 000, ¿cómo hallas ese algo?',
      'Cuando la potencia de $e$ quede sola, aplica $\\ln$. ¿Qué signo tendrá?',
    ],
    ejemplo: {
      situacion: 'Un programa sigue $P(x)=\\dfrac{6\\,000}{1+5e^{-0.5x}}$. ¿Cuándo llega a 4 000 personas?',
      pasos: [
        'Denominador: $1+5e^{-0.5x}=\\dfrac{6\\,000}{4\\,000}=1.5$.',
        'Resta 1 y divide entre 5: $e^{-0.5x}=\\dfrac{0.5}{5}=0.1$.',
        'Aplica $\\ln$: $-0.5x=\\ln(0.1)\\approx-2.302585$.',
        'Divide entre $-0.5$: $x\\approx4.61$ años.',
        'Compara con el plazo del caso y concluye.',
      ],
    },
    cuidado: 'Resta el 1 antes de dividir: el número de adelante no multiplica al 1.',
  },
};
