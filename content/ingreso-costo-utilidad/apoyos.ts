import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  costos: {
    titulo: 'Gastos que dependen de cuántos son',
    parrafos: [
      'Un [[costo fijo]] se paga igual con pocas o con muchas personas. Un [[costo variable]] crece con cada una.',
      'Para distinguirlos, imagina que atiendes al doble de personas y mira si el gasto cambia.',
    ],
    ejemplo: {
      situacion:
        'Un estudio jurídico paga el internet del mes, las copias de cada expediente y la licencia anual de un programa. ¿Qué es fijo y qué es variable?',
      pasos: [
        'Internet: con 5 o con 50 expedientes paga lo mismo. Es fijo.',
        'Copias: con el doble de expedientes paga el doble. Es variable.',
        'Licencia: se paga una vez al año, haya o no expedientes. Es fijo.',
      ],
    },
    cuidado: 'Fijo no quiere decir que el monto nunca suba. Quiere decir que no depende de cuántas personas atiendes.',
  },
  jardin: {
    titulo: 'Del gasto a la función costo',
    parrafos: [
      'El [[costo]] junta dos partes: lo que se gasta por cada persona, que se multiplica, y lo fijo, que se suma una sola vez.',
      'Aquí la cantidad se llama $n$ en lugar de $x$. La letra cambia; la idea es la misma.',
    ],
    formulas: [
      { tex: 'C=v\\cdot n+F', lectura: '$v$ es el gasto por persona; $n$, cuántas son, y $F$, el gasto fijo.' },
    ],
    ejemplo: {
      situacion:
        'Una academia cobra S/ 150 por alumno. Gasta S/ 90 en cada uno y S/ 1 800 fijos. Escribe su función costo.',
      pasos: [
        'Sin alumnos ya gasta 1 800 soles: es lo fijo.',
        'Con 10 alumnos gasta $90\\cdot10+1\\,800=2\\,700$ soles.',
        'Con $n$ alumnos: $C=90n+1\\,800$.',
      ],
    },
    cuidado: 'Lo que se cobra es ingreso, no costo. No todos los datos sirven para cada pregunta.',
  },
  grafica: {
    titulo: 'Leer dos rectas a la vez',
    parrafos: [
      'Ubica la cantidad en el eje horizontal y sube en línea recta. La recta que encuentres más arriba es la mayor en ese punto.',
      'Si arriba está el [[ingreso]], hay ganancia. Si arriba está el [[costo]], hay pérdida.',
    ],
    ejemplo: {
      situacion:
        'En una academia, $I=150n$ y $C=90n+1\\,800$. Las rectas se cruzan en $n=30$. ¿Qué ocurre con 40 alumnos?',
      pasos: [
        'El 40 está a la derecha del cruce.',
        'Ingreso: $150\\cdot40=6\\,000$ soles. Costo: $90\\cdot40+1\\,800=5\\,400$ soles.',
        'La recta del ingreso está más arriba: gana $6\\,000-5\\,400=600$ soles.',
      ],
    },
    cuidado: 'No mires dónde empieza cada recta, sino su altura en la cantidad que te preguntan.',
  },
  equilibrio: {
    titulo: 'La cantidad para no perder',
    parrafos: [
      'En el [[punto de equilibrio]], lo que entra alcanza justo para pagar lo que se gasta. Por eso se igualan las dos funciones.',
      'Después se resuelve como cualquier ecuación con la incógnita en los dos lados.',
    ],
    formulas: [{ tex: 'I=C', lectura: 'Lo que entra es igual a lo que se gasta.' }],
    ejemplo: {
      situacion: 'En un curso, $I=80n$ y $C=50n+900$. ¿Con cuántas personas no gana ni pierde?',
      pasos: [
        'Iguala: $80n=50n+900$.',
        'Resta $50n$ en los dos lados: $30n=900$.',
        'Divide entre 30: $n=30$ personas.',
        'Comprueba: entran $80\\cdot30=2\\,400$ y se gastan $50\\cdot30+900=2\\,400$ soles.',
      ],
    },
    cuidado: 'No dividas el costo fijo entre el precio: una parte de cada precio ya se va en el gasto de esa persona.',
  },
  signo: {
    titulo: 'Restar todo el costo',
    parrafos: [
      'La [[utilidad]] es el ingreso menos el costo completo. Como el costo tiene dos partes, se escribe entre paréntesis.',
      'Al quitar el paréntesis, el signo menos llega a las dos partes.',
    ],
    formulas: [{ tex: 'U=I-(v\\cdot n+F)', lectura: 'Se restan el gasto por persona y también el gasto fijo.' }],
    ejemplo: {
      situacion: 'En un curso, $I=80n$ y $C=50n+900$. Halla la utilidad.',
      pasos: [
        'Escribe el costo entre paréntesis: $U=80n-(50n+900)$.',
        'Quita el paréntesis: $U=80n-50n-900$.',
        'Junta los términos con $n$: $U=30n-900$.',
        'Prueba con 0 personas: $U=-900$. Tiene sentido, porque lo fijo ya se pagó.',
      ],
    },
    cuidado: 'Para revisar una utilidad, prueba con cero personas. Si sale ganancia, algo está mal.',
  },
  meta: {
    titulo: 'Llegar a una ganancia',
    parrafos: [
      'Ahora no buscas que la [[utilidad]] sea cero, sino que llegue a un monto. Iguala la función a ese monto.',
      'La cantidad será mayor que la del equilibrio: primero se cubren los gastos y después se gana.',
    ],
    formulas: [{ tex: 'U=G', lectura: '$G$ es la ganancia que se quiere alcanzar.' }],
    ejemplo: {
      situacion: 'En un curso, $U=30n-900$. ¿Cuántas personas hacen falta para ganar S/ 600?',
      pasos: [
        'Iguala la utilidad a la meta: $30n-900=600$.',
        'Suma 900 en los dos lados: $30n=1\\,500$.',
        'Divide entre 30: $n=50$ personas.',
        'Comprueba: $30\\cdot50-900=600$ soles.',
      ],
    },
    cuidado: 'Si divides solo la ganancia, $600\\div30=20$, olvidas el gasto fijo: con 20 personas todavía se pierde.',
  },
  contratos: {
    titulo: 'Comparar dos formas de cobrar',
    parrafos: [
      'Escribe una [[función]] para cada contrato y busca la cantidad con la que cuestan lo mismo.',
      'Ese cruce divide el camino: a un lado conviene un contrato y al otro lado, el otro.',
    ],
    ejemplo: {
      situacion:
        'Una psicóloga alquila un consultorio. Opción 1: S/ 300 fijos más S/ 10 por hora. Opción 2: S/ 25 por hora. ¿Cuándo cuestan lo mismo? ¿Cuál conviene con 12 horas?',
      pasos: [
        'Escribe los dos costos: $300+10x$ y $25x$.',
        'Iguala y resuelve: $300=15x$, entonces $x=20$ horas.',
        'Con 12 horas, la opción 1 cuesta $300+10\\cdot12=420$ soles y la opción 2, $25\\cdot12=300$ soles.',
        'Con 12 horas conviene la opción 2.',
      ],
    },
    cuidado: 'Hallar el cruce no basta. Calcula los dos costos con las horas que necesita el cliente.',
  },
  calzado: {
    titulo: 'Lo que deja cada unidad',
    parrafos: [
      'De cada venta, una parte paga lo que costó producir esa unidad. Lo que sobra es el [[margen por unidad]].',
      'Con esos márgenes se paga primero el costo fijo. Lo que viene después es ganancia.',
    ],
    formulas: [
      { tex: '\\text{margen}=p-v', lectura: 'Precio menos costo de producir una unidad.' },
      {
        tex: 'x=\\dfrac{\\text{por cubrir}}{\\text{margen}}',
        lectura: 'Para no perder se cubre el costo fijo; para ganar, el costo fijo más la ganancia.',
      },
    ],
    ejemplo: {
      situacion:
        'Una imprenta vende agendas a S/ 40. Producir cada una cuesta S/ 25 y tiene S/ 3 000 de costos fijos. ¿Cuántas debe vender para no perder? ¿Y para ganar S/ 1 500?',
      pasos: [
        'Cada agenda deja $40-25=15$ soles.',
        'Para no perder: $\\dfrac{3\\,000}{15}=200$ agendas.',
        'Para ganar 1 500 debe cubrir $3\\,000+1\\,500=4\\,500$ soles.',
        'Entonces: $\\dfrac{4\\,500}{15}=300$ agendas.',
      ],
    },
    cuidado: 'La ganancia se suma a los costos fijos, no al precio ni al resultado final.',
  },
  editorial: {
    titulo: 'De los números a una recomendación',
    parrafos: [
      'Para informar necesitas tres datos: el [[punto de equilibrio]], la utilidad con la venta esperada y la cantidad que cumple la condición.',
      'Después ordena las tres cantidades de menor a mayor. La recomendación sale de ver dónde queda la venta esperada.',
    ],
    ejemplo: {
      situacion:
        'Un centro ofrece un diplomado a S/ 400. Cada participante le cuesta S/ 150 y los costos fijos son S/ 10 000. Espera 50 inscritos y su socio pide ganar S/ 5 000.',
      pasos: [
        'Cada participante deja $400-150=250$ soles. Equilibrio: $\\dfrac{10\\,000}{250}=40$.',
        'Utilidad con 50: $250\\cdot50-10\\,000=2\\,500$ soles.',
        'Para ganar 5 000: $\\dfrac{10\\,000+5\\,000}{250}=60$ participantes.',
        'Los 50 esperados pasan el equilibrio, pero no llegan a 60. Hay ganancia, y aun así no se cumple lo que pide el socio.',
      ],
    },
    cuidado: 'No perder y cumplir la condición son dos cosas distintas. Revisa las dos antes de recomendar.',
  },
};
