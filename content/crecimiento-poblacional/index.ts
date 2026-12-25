import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { tasa, proyeccion } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  laboratorios: { explora: tasa, calcula: proyeccion },
  graficas: {
    comunidad: {
      trazos: [{ funcion: { tipo: 'exponencial', c: 2800, b: 0.97, k: 0 } }],
      guias: [{ y: 0 }],
      puntos: [[0, 2800]],
      x: [-5, 100],
      y: [-400, 3300],
      ejes: { x: 'años', y: 'pobladores' },
    },
    represa: {
      trazos: [{ funcion: { tipo: 'logistica', tope: 10000, a: 4, k: 0.7 } }],
      guias: [{ y: 9000 }],
      puntos: [[0, 2000]],
      x: [-1, 14],
      y: [-800, 11500],
      ejes: { x: 'años', y: 'peces (la línea punteada marca los 9 000 exigidos)' },
    },
  },
  teoria: {
    explora: {
      titulo: 'El modelo por periodo',
      parrafos: [
        'Si una población cambia siempre en el mismo porcentaje, se escribe $N(x)=N_0\\cdot b^{x}$. El número $N_0$ es la población inicial y $b$ es la base.',
      ],
      puntos: [
        'Escribe la tasa en decimal: $2\\,\\%=0.02$.',
        'Si crece, $b=1+r$. Crecer $2\\,\\%$ es multiplicar por $1.02$.',
        'Si decrece, $b=1-r$. Perder $3\\,\\%$ es quedarse con el $97\\,\\%$: $b=0.97$.',
        'Si se duplica en cada periodo, $b=2$.',
      ],
      idea: 'Crecer un porcentaje no es sumar siempre lo mismo: es multiplicar siempre por el mismo número.',
    },
    calcula: {
      titulo: 'Proyectar y retroceder',
      parrafos: ['Con el modelo $N(x)=N_0\\cdot b^{x}$ puedes calcular cuántos habrá y también cuántos había.'],
      puntos: [
        'Para avanzar: calcula la potencia $b^{x}$ y multiplica por $N_0$.',
        'Para retroceder: divide, $N_0=\\dfrac{N(x)}{b^{x}}$.',
        'El exponente cuenta periodos de la misma unidad que la tasa. Si la tasa es trimestral, 2 años son 8 trimestres.',
        'Redondea solo al final.',
      ],
      idea: 'Regla rápida del 70: con una tasa pequeña, una población se duplica en unos $\\dfrac{70}{\\text{tasa en }\\%}$ periodos.',
    },
    aplica: {
      titulo: 'Cuando hay un tope',
      parrafos: [
        'Ninguna población crece para siempre. El modelo logístico crece rápido al inicio y luego se frena: su gráfica tiene forma de «S».',
      ],
      puntos: [
        'El tope se llama capacidad de carga: es lo máximo que el entorno puede sostener.',
        'En la tabla se reconoce porque los aumentos son cada vez menores.',
        'La curva se acerca al tope, pero no lo supera.',
        'Para concluir, compara el número del modelo con lo que exige el caso y reconoce el margen de error.',
      ],
      idea: 'Crecer cada año no significa crecer sin límite.',
    },
  },
};
