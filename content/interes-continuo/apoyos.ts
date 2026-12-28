import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  'tabla-n': {
    titulo: 'Mirar los aumentos',
    parrafos: [
      'No mires solo si el monto sube. Mira cuánto sube cada vez: resta cada valor con el anterior.',
      'Si los aumentos se achican, el monto se acerca a un [[techo]].',
    ],
    ejemplo: {
      situacion: 'Un estudiante practica más horas y su puntaje es 60, 72, 78 y 81. ¿Hacia dónde va?',
      pasos: [
        'Resta: 12, 6 y 3.',
        'El puntaje sube, pero cada aumento es la mitad del anterior.',
        'Se acerca a un tope: cerca de 84.',
      ],
    },
    cuidado: 'Subir siempre no es lo mismo que subir sin límite.',
  },
  techo: {
    titulo: 'Usar la tecla $e^{x}$',
    parrafos: [
      'El [[techo]] se calcula con el [[número e]]. Haz primero la cuenta del exponente. Después usa la tecla $e^{x}$ y al final multiplica por el capital.',
    ],
    ejemplo: {
      situacion: '¿Cuál es el máximo que dan S/ 2 000 al 5 % anual en 4 años?',
      pasos: [
        'Exponente: $0.05\\cdot4=0.2$.',
        'Potencia: $e^{0.2}\\approx1.221403$.',
        'Multiplica: $2\\,000\\cdot1.221403\\approx2\\,442.81$ soles.',
      ],
      completar: ['Tasa en decimal: {{0.05}}.', 'Exponente: $0.05\\cdot4=$ {{0.2}}.', 'Se multiplica por {{2000}}.'],
    },
    cuidado: 'La tasa va en decimal. Con 5 en lugar de $0.05$ sale un número gigantesco.',
  },
  publicidad: {
    titulo: 'Revisar una promesa',
    parrafos: [
      'Con [[interés continuo]] el banco va a [[capitalizar]] a cada instante, pero cada vez paga una parte diminuta de la tasa. Las dos cosas se compensan.',
    ],
    ejemplo: {
      situacion: 'Un anuncio dice: «Lea más seguido y su comprensión crecerá sin fin». ¿Cómo lo revisarías?',
      pasos: [
        'Separa lo cierto: leer más seguido ayuda.',
        'Busca lo exagerado: «sin fin».',
        'Pregunta cuánto mejora cada vez. Si mejora cada vez menos, hay un tope.',
        'Responde con el dato, no con una impresión.',
      ],
    },
    cuidado: '«A cada instante» dice con qué frecuencia. No dice cuánto.',
  },
  reparacion: {
    titulo: 'Monto e interés',
    parrafos: [
      'La palabra «continuamente» te dice la fórmula: $M=C\\,e^{r\\,t}$. No busques $n$, porque no se cuentan las capitalizaciones.',
      'El interés es lo que se agregó: monto menos capital.',
    ],
    ejemplo: {
      situacion: 'Una beca de S/ 30 000 se guarda 2 años al 5 % capitalizado continuamente.',
      pasos: [
        'Exponente: $0.05\\cdot2=0.1$.',
        'Monto: $30\\,000\\,e^{0.1}\\approx33\\,155.13$ soles.',
        'Interés: $33\\,155.13-30\\,000=3\\,155.13$ soles.',
      ],
    },
    cuidado: 'Lee qué te piden: el monto o el interés.',
  },
  maestria: {
    titulo: 'Cuánto depositar hoy',
    parrafos: [
      'Conoces la meta y buscas el [[valor presente]]. Para volver atrás en el tiempo se divide entre $e^{r\\,t}$. Es lo mismo que multiplicar por $e^{-r\\,t}$.',
    ],
    ejemplo: {
      situacion: '¿Cuánto depositar hoy para tener S/ 8 000 en 5 años, al 6 % continuo?',
      pasos: [
        'Escribe lo que sabes: $C\\,e^{0.06\\cdot5}=8\\,000$.',
        'La potencia multiplica: divide. $C=\\dfrac{8\\,000}{e^{0.3}}$.',
        'Con exponente negativo es una sola cuenta: $8\\,000\\,e^{-0.3}\\approx5\\,926.55$ soles.',
        'Revisa: es menos que 8 000. Tiene sentido.',
      ],
    },
    cuidado: 'El signo menos va en el exponente. El resultado sigue siendo positivo.',
  },
  mariana: {
    titulo: 'Avanzar o retroceder',
    parrafos: [
      'Antes de usar una fórmula, decide hacia dónde vas en el tiempo. Del depósito a la meta se multiplica. De la meta al depósito se divide.',
      'Una estimación rápida te dice si el resultado puede ser.',
    ],
    ejemplo: {
      situacion: 'La meta es S/ 5 000 en 4 años al 5 % continuo. Alguien obtiene S/ 6 107.01. ¿Cómo lo revisas?',
      pasos: [
        'Compara: ¿depositar 6 107 para tener 5 000? Perderías dinero.',
        'La cuenta avanzó: usó $e^{0.2}$.',
        'Para retroceder: $5\\,000\\,e^{-0.2}\\approx4\\,093.65$ soles.',
      ],
    },
    cuidado: 'Un número con muchos decimales también puede estar mal. Compáralo con la meta.',
  },
  detector: {
    titulo: 'El techo como prueba',
    parrafos: [
      'Para saber si una promesa es posible, calcula el máximo con esa tasa y ese plazo. Si promete más que el [[techo]], no puede ser cierta.',
    ],
    ejemplo: {
      situacion: '«Con 4 % anual, S/ 1 000 se convierten en S/ 1 200 en 3 años». ¿Es posible?',
      pasos: [
        'Exponente: $0.04\\cdot3=0.12$.',
        'Techo: $1\\,000\\,e^{0.12}\\approx1\\,127.50$ soles.',
        'Compara: promete 1 200 y el máximo es 1 127.50.',
        'Es exagerada.',
      ],
    },
    cuidado: 'Usa los datos de cada anuncio: cambian la tasa y el plazo.',
  },
  tea: {
    titulo: 'Poner las tasas en la misma medida',
    parrafos: [
      'Dos tasas que capitalizan distinto no se comparan a simple vista. Conviértelas en [[tasa efectiva anual]]: cuánto crece S/ 1 en un año.',
      'Si un banco capitaliza una vez al año, su tasa ya es la efectiva.',
    ],
    ejemplo: {
      situacion: '¿Cuál es la TEA de una tasa de 9 % capitalizada continuamente?',
      pasos: [
        'En un año, S/ 1 se convierte en $e^{0.09}\\approx1.094174$.',
        'Lo que ganó es lo que pasa de 1: $0.094174$.',
        'En porcentaje, con 2 decimales: $9.42$ %.',
      ],
    },
    cuidado: 'No olvides restar 1: ese 1 es el dinero que ya tenías.',
  },
  defensoria: {
    titulo: 'Comprobar una afirmación',
    parrafos: [
      'El asesor dice «siempre». Para mostrar que no es cierto, basta un caso en que falle: calcula los dos montos con los datos de la tabla.',
    ],
    pistas: [
      'Cada banco usa una fórmula distinta. ¿Cuál tiene $e$ y cuál no?',
      'Al terminar, resta los montos. ¿Quién gana y por cuánto?',
    ],
    ejemplo: {
      situacion:
        'S/ 80 000 durante 6 años. Banco 1: 5 % continuo. Banco 2: 5.1 % con capitalización anual. ¿Cuál rinde más?',
      pasos: [
        'Banco 1: exponente $0.05\\cdot6=0.3$. Monto $80\\,000\\,e^{0.3}\\approx107\\,988.70$.',
        'Banco 2: $80\\,000\\,(1.051)^{6}\\approx107\\,821.73$.',
        'Aquí gana el continuo, por unos 167 soles.',
        'Con $5.2$ % anual, el Banco 2 daría $108\\,438.73$ y ganaría. Todo depende de los números.',
      ],
    },
    cuidado: 'Compara montos con el mismo capital y el mismo plazo.',
  },
};
