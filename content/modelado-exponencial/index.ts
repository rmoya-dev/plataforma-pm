import { curvaExponencial, type PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { base, desplazamiento } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

const SEDANTE = curvaExponencial({ c: 75, b: Math.E, r: -0.3, s: 0.1, k: 0, x: [-1, 20], y: [-8, 100] });

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  laboratorios: { explora: base, grafica: desplazamiento },
  graficas: {
    multa: curvaExponencial({ c: 1, b: 1.03, k: 0, x: [-4, 40], y: [-0.5, 4] }),
    olvido: curvaExponencial({ c: 1, b: 0.8, k: 0, x: [-2, 12], y: [-0.2, 1.6] }),
    'rango-abajo': curvaExponencial({ c: 1, b: 2, k: -2, x: [-4, 4], y: [-4, 10] }),
    'dominio-rango': curvaExponencial({ c: 1, b: 4, r: -1, k: 1, x: [-3, 3], y: [-1, 9] }),
    testigo: curvaExponencial({ c: 60, b: Math.E, r: -0.5, k: 40, x: [-1, 8], y: [-10, 150] }),
    rumor: curvaExponencial({ c: 50, b: 1.5, k: 0, x: [-1, 8], y: [-100, 1300] }),
    practicante: SEDANTE,
    peritaje: SEDANTE,
  },
  teoria: {
    explora: {
      titulo: 'La función exponencial',
      parrafos: [
        'Una función exponencial tiene la forma $f(x)=a^{x}$, con $a>0$ y $a\\neq 1$. Lo que la distingue: la variable $x$ está en el exponente.',
      ],
      puntos: [
        'Si $a>1$, la función crece (crecimiento exponencial).',
        'Si $0<a<1$, la función decrece (decaimiento exponencial).',
        'Siempre pasa por $(0,1)$, porque $a^{0}=1$.',
        'Tiene una asíntota horizontal $y=0$: la curva se acerca al eje $x$ pero nunca lo toca.',
      ],
      idea: 'Cada vez que $x$ aumenta en 1, el valor se multiplica por la base: $f(x+1)=a\\cdot f(x)$.',
    },
    grafica: {
      titulo: 'Dominio, rango y asíntota',
      parrafos: ['Al sumar un número $k$, toda la curva sube o baja: $f(x)=a^{x}+k$.'],
      puntos: [
        'Asíntota horizontal: $y=k$.',
        'Dominio: siempre $\\mathbb{R}$.',
        'Rango: $(k,+\\infty)$ si la curva está por encima de la asíntota.',
        'Para graficar: traza la asíntota, marca el punto $(0,f(0))$, calcula 2 o 3 puntos más y únelos con una curva suave sin tocar la asíntota.',
      ],
      idea: 'La asíntota no es una llegada: la curva se acerca a $y=k$ pero nunca la toca.',
    },
    aplica: {
      titulo: 'Tu dictamen en 4 pasos',
      parrafos: ['Lee un modelo antes de calcular: ¿cuánto vale al inicio?, ¿crece o decae?, ¿hacia dónde tiende?'],
      puntos: [
        'Lee el modelo: ¿crece, decae o tiene tope?',
        'Evalúa: calcula primero el exponente completo y redondea solo al final.',
        'Interpreta: traduce el número a la situación.',
        'Concluye: responde con unidades y reconoce los límites del modelo (la asíntota).',
      ],
      idea: 'Un modelo es una simplificación: un buen abogado o psicólogo dice qué dice el modelo y qué no puede decir.',
    },
  },
};
