import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
import { apoyos } from './apoyos.ts';
import { equilibrio, planes, produccion, utilidad } from './laboratorios.ts';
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
  laboratorios: { arma: equilibrio, calcula: utilidad, aplica: planes },
  laboratoriosReto: { calzado: produccion, editorial: produccion },
  graficas: {
    grafica: {
      trazos: [
        { nombre: 'Ingreso', funcion: { tipo: 'recta', m: 0.45, b: 0 } },
        { nombre: 'Costo', funcion: { tipo: 'recta', m: 0.38, b: 3.5 } },
      ],
      puntos: [[50, 22.5]],
      x: [-10, 110],
      y: [-5, 50],
      ejes: { x: 'niños', y: 'miles de soles' },
    },
    contratos: {
      trazos: [
        { nombre: 'Plan A', funcion: { tipo: 'recta', m: 60, b: 500 } },
        { nombre: 'Plan B', funcion: { tipo: 'recta', m: 100, b: 0 } },
      ],
      puntos: [[12.5, 1250]],
      x: [-3, 30],
      y: [-300, 3000],
      ejes: { x: 'horas', y: 'soles' },
    },
  },
  teoria: {
    arma: {
      titulo: 'Lo que entra, lo que sale y lo que queda',
      parrafos: [
        'Quien vende un producto o da un servicio se hace tres preguntas: cuánto entra, cuánto se gasta y cuánto queda. Cada respuesta es una [[función]] de la cantidad.',
        'La letra $x$ dice cuánto se vende o se atiende: productos, horas, pacientes. A veces se usa otra, como $n$.',
      ],
      formulas: [
        {
          tex: 'I=p\\cdot x',
          lectura: '[[Ingreso|ingreso]], lo que entra: $p$ es el precio de cada unidad y $x$, la cantidad.',
        },
        {
          tex: 'C=v\\cdot x+F',
          lectura:
            '[[Costo|costo]], lo que se gasta: $v$ es el [[costo variable]] de cada unidad y $F$, el [[costo fijo]].',
        },
        { tex: 'U=I-C', lectura: '[[Utilidad|utilidad]], lo que queda: el ingreso menos todo el costo.' },
      ],
      puntos: [
        'El costo variable se repite con cada unidad. El fijo se paga aunque no se venda nada.',
        'Si entra más de lo que se gasta, hay ganancia. Si no, la utilidad es negativa: hay pérdida.',
        'En la gráfica, el ingreso y el costo se cruzan donde no se gana ni se pierde.',
      ],
      idea: 'Que entre dinero no significa ganar: falta restar todo lo que costó.',
      ampliar: [
        {
          titulo: 'Un ejemplo con números',
          parrafos: [
            'Una librería vende cuadernos a S/ 10. Cada uno le cuesta S/ 6 y paga S/ 200 fijos.',
            'Si vende 80: $I=10\\cdot80=800$ y $C=6\\cdot80+200=680$. Entonces $U=800-680=120$ soles de ganancia.',
            'Si vende 30: $I=10\\cdot30=300$ y $C=6\\cdot30+200=380$. Entonces $U=300-380=-80$: pierde 80 soles.',
          ],
        },
      ],
    },
    calcula: {
      titulo: 'El punto de equilibrio',
      parrafos: [
        'El [[punto de equilibrio]] es la cantidad con la que no se gana ni se pierde: el ingreso es igual al costo.',
        'Cada unidad deja su precio menos lo que costó: es el [[margen por unidad]]. Con esos márgenes se paga primero el costo fijo.',
      ],
      formulas: [
        {
          tex: 'x=\\dfrac{F}{p-v}',
          lectura: 'Para no perder: el costo fijo entre lo que deja cada unidad. El precio $p$ debe ser mayor que $v$.',
        },
        { tex: 'x=\\dfrac{F+G}{p-v}', lectura: 'Para ganar $G$ soles: se cubre el costo fijo y además la ganancia.' },
      ],
      puntos: [
        'No necesitas memorizarlas: salen de resolver $U=0$ y $U=G$.',
        'Si el resultado no es entero, redondea hacia arriba: con menos no alcanza.',
      ],
      idea: 'Al calcular $U=I-C$, el signo menos afecta a todo el costo.',
      ampliar: [
        {
          titulo: '¿De dónde salen estas fórmulas?',
          parrafos: [
            'Iguala el ingreso y el costo: $p\\cdot x=v\\cdot x+F$. Resta $v\\cdot x$ en los dos lados y queda $(p-v)\\cdot x=F$.',
            'Divide entre $p-v$ y obtienes $x=\\dfrac{F}{p-v}$. Si además quieres ganar $G$, a la derecha queda $F+G$.',
          ],
        },
      ],
    },
    aplica: {
      titulo: 'Decidir con funciones',
      parrafos: [
        'Las mismas [[funciones|función]] sirven para comparar contratos, elegir un proveedor o decidir si un proyecto conviene.',
        'Donde dos rectas se cruzan, las dos opciones dan lo mismo. A cada lado del cruce conviene una distinta.',
      ],
      puntos: [
        'Escribe una función para cada opción e iguálalas para hallar el cruce.',
        'Prueba con una cantidad a cada lado para saber cuál conviene.',
        'Compara la meta con lo que realmente se puede vender o atender.',
      ],
      idea: 'Un número correcto no basta: hay que decir qué decisión recomienda.',
    },
  },
};
