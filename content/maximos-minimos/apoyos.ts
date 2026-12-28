import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  tabla: {
    titulo: 'Buscar el centro de los valores',
    parrafos: [
      'En una tabla, cada columna es un punto: arriba está $x$ y abajo su resultado $f(x)$.',
      'La [[parábola]] es [[simétrica]]: los resultados se repiten a ambos lados del [[vértice]].',
    ],
    ejemplo: {
      situacion: 'Para $x=1,2,3,4,5$, una función cuadrática vale $7,4,3,4,7$. ¿Cuál es su vértice?',
      pasos: [
        'Busca los resultados que se repiten: 7 y 7, 4 y 4.',
        'En el centro queda la columna de $x=3$, con resultado 3.',
        'Es el resultado más bajo de todos, así que es un mínimo.',
        'El vértice se escribe con $x$ primero: $(3,3)$.',
      ],
    },
    cuidado: 'Un punto se escribe $(x,f(x))$: primero el valor de arriba de la tabla y después el de abajo.',
  },
  signo: {
    titulo: 'Hacia dónde se abre',
    parrafos: [
      'El número que acompaña a $x^{2}$ se llama $a$. Su signo dice hacia dónde se abre la [[parábola]].',
      'Si se abre hacia arriba, tiene un punto más bajo. Si se abre hacia abajo, tiene un punto más alto.',
    ],
    ejemplo: {
      situacion: '¿Tiene máximo o mínimo $f(x)=-5x^{2}+10x+1$? ¿Y $g(x)=x^{2}-3$?',
      pasos: [
        'En $f$, junto a $x^{2}$ está $-5$: es negativo. Se abre hacia abajo.',
        'Por eso $f$ tiene un punto más alto: un máximo.',
        'En $g$, delante de $x^{2}$ no se escribe nada: es 1, positivo. Se abre hacia arriba y tiene un mínimo.',
      ],
    },
    cuidado: 'Mira solo el número de $x^{2}$. Los otros signos mueven la curva, pero no cambian hacia dónde se abre.',
  },
  forma: {
    titulo: 'Leer el vértice sin calcular',
    parrafos: [
      'Un cuadrado nunca es negativo: lo menos que puede valer es cero. Pregunta qué valor de $x$ lo hace cero.',
      'Ese valor de $x$ es $h$. Lo que queda fuera del cuadrado es $k$.',
    ],
    formulas: [{ tex: 'f(x)=a(x-h)^{2}+k', lectura: 'El [[vértice]] es $(h,k)$.' }],
    ejemplo: {
      situacion: '¿Cuál es el vértice de $f(x)=(x-5)^{2}+4$?',
      pasos: [
        'El cuadrado vale cero cuando $x-5=0$, es decir, cuando $x=5$.',
        'Ahí la función vale $f(5)=0+4=4$.',
        'El vértice es $(5,4)$.',
      ],
    },
    cuidado: 'Si dice $(x+5)$, el cuadrado se hace cero en $-5$: dentro del paréntesis el signo se ve al revés.',
  },
  estudio: {
    titulo: 'Dónde y cuánto',
    parrafos: [
      'El [[vértice]] se halla en dos pasos. Primero dónde ocurre: $h$. Después cuánto vale: se reemplaza $h$ en la función.',
      '$a$ es el número de $x^{2}$; $b$, el de $x$. Escribe los negativos entre paréntesis.',
    ],
    formulas: [{ tex: 'h=-\\dfrac{b}{2a}', lectura: 'Dice con qué valor de $x$ ocurre el máximo o el mínimo.' }],
    ejemplo: {
      situacion: 'Un centro atiende $f(x)=-x^{2}+8x+10$ casos con $x$ practicantes. ¿Con cuántos atiende más?',
      pasos: [
        'Lee los números: $a=-1$ y $b=8$.',
        'Dónde: $h=-\\dfrac{8}{2\\cdot(-1)}=-\\dfrac{8}{-2}=4$ practicantes.',
        'Cuánto: $f(4)=-(4)^{2}+8\\cdot4+10=-16+32+10=26$ casos.',
        'Comprueba con un vecino: $f(5)=-25+40+10=25$, menos que 26.',
      ],
      completar: [
        'El doble de $a$ es $2\\cdot(-1)=$ {{-2}}.',
        'Dónde: $-(8\\div(-2))=$ {{4}} practicantes.',
        'Cuánto: $-16+32+10=$ {{26}} casos.',
      ],
    },
    cuidado: 'En $-x^{2}$ primero elevas al cuadrado y después pones el signo menos.',
  },
  defensoria: {
    titulo: 'Un mínimo se halla igual',
    parrafos: [
      'La fórmula de $h$ sirve para máximos y mínimos. Aquí $a$ es positivo, así que el [[vértice]] es el costo más bajo.',
      'Fíjate en la unidad de la respuesta: el costo está en miles de soles.',
    ],
    ejemplo: {
      situacion: 'El costo de un trámite es $f(x)=3x^{2}-12x+30$ soles, con $x$ reuniones. ¿Cuál es el costo mínimo?',
      pasos: [
        'Lee los números: $a=3$ y $b=-12$.',
        'Dónde: $h=-\\dfrac{-12}{2\\cdot3}=\\dfrac{12}{6}=2$ reuniones.',
        'Cuánto: $f(2)=3\\cdot4-12\\cdot2+30=12-24+30=18$ soles.',
      ],
      completar: [
        'El doble de $a$ es $2\\cdot3=$ {{6}}.',
        'Dónde: $12\\div6=$ {{2}} reuniones.',
        'Cuánto: $12-24+30=$ {{18}} soles.',
      ],
    },
    cuidado: 'Si $b$ ya es negativo, el signo menos de la fórmula lo vuelve positivo.',
  },
  error: {
    titulo: 'Revisar un vértice ajeno',
    parrafos: [
      'Un vértice tiene dos números y cada uno se puede equivocar por separado. Revisa primero el signo de $h$ y después si $k$ se calculó de verdad.',
    ],
    ejemplo: {
      situacion: 'Para $f(x)=x^{2}-4x+7$ alguien dice que el vértice es $(-2,7)$. Corrígelo.',
      pasos: [
        'Revisa $h$: $-\\dfrac{-4}{2\\cdot1}=2$. El signo estaba mal.',
        'Revisa $k$: $f(2)=4-8+7=3$. El 7 es el resultado con $x=0$, no el mínimo.',
        'El vértice correcto es $(2,3)$.',
      ],
    },
    cuidado: 'El número solo de la fórmula es la altura en $x=0$. Casi nunca es el máximo ni el mínimo.',
  },
  memoria: {
    titulo: 'Traducir el vértice a palabras',
    parrafos: [
      'El primer número del [[vértice]] es un valor de $x$; el segundo, el resultado. Escribe la unidad de cada uno.',
      'Después decide si es el más alto o el más bajo, mirando el signo de $a$.',
    ],
    ejemplo: {
      situacion:
        'La atención de un grupo, en puntos, es $f(x)=-x^{2}+20x$ después de $x$ minutos. El vértice es $(10,100)$. ¿Qué significa?',
      pasos: [
        '$x$ mide minutos: el 10 son 10 minutos.',
        '$f(x)$ mide puntos: el 100 son 100 puntos de atención.',
        'Como $a=-1$ es negativo, es un máximo: la atención más alta es de 100 puntos y ocurre a los 10 minutos.',
      ],
    },
    cuidado: 'No inviertas los números: el primero responde cuándo; el segundo, cuánto.',
  },
  terapia: {
    titulo: 'Poner a prueba una conclusión',
    parrafos: [
      'Para saber si una afirmación es correcta, compárala con el [[modelo]]. Halla el [[vértice]] y mira qué pasa después.',
    ],
    ejemplo: {
      situacion:
        'Un modelo del rendimiento según las horas de estudio seguidas es $f(x)=-x^{2}+6x+3$. Alguien dice: «más horas, más rendimiento».',
      pasos: [
        'Dónde: $h=-\\dfrac{6}{2\\cdot(-1)}=3$ horas.',
        'Cuánto: $f(3)=-9+18+3=12$ puntos.',
        'Prueba después del vértice: $f(5)=-25+30+3=8$ puntos. Bajó.',
        'La afirmación solo vale hasta las 3 horas.',
      ],
    },
    cuidado: 'Un modelo de clase no es una recomendación médica. Sirve para practicar cómo se interpreta.',
  },
  renta: {
    titulo: 'El precio que más ingresa',
    parrafos: [
      'Al subir un precio se pierden clientes. El ingreso sube al principio y después baja: busca el [[vértice]].',
      'Ordena la respuesta: primero el número de aumentos, después la renta y al final el ingreso.',
    ],
    pistas: [
      '¿Qué número acompaña a $x^{2}$ y cuál a $x$ en la función del ingreso?',
      '$x$ cuenta aumentos. Para pasar a soles, vuelve a la primera parte de la función: la renta.',
    ],
    ejemplo: {
      situacion:
        'Una charla cuesta S/ 40 y van 100 personas. Por cada aumento de S/ 10 faltan 10. El ingreso es $I(x)=(40+10x)(100-10x)=-100x^{2}+600x+4\\,000$.',
      pasos: [
        'Aumentos: $h=-\\dfrac{600}{2\\cdot(-100)}=3$.',
        'Precio: $40+10\\cdot3=70$ soles.',
        'Asistentes: $100-10\\cdot3=70$. Ingreso máximo: $70\\cdot70=4\\,900$ soles.',
        'Con más aumentos el ingreso baja: con 6, vuelve a $100\\cdot40=4\\,000$ soles.',
      ],
    },
    cuidado: 'El precio más alto no da el ingreso más alto: también importa cuántos siguen pagando.',
  },
};
