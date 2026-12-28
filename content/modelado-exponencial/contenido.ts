import type { Alternativa, Certificacion } from '@pm/engine';

// Migrado y abreviado de legacy/certificaciones-html/exponenciales-mission-sites.html (39 retos en 7 fases).

const PATRONES: readonly Alternativa[] = [
  { clave: 'tope', texto: 'Crecimiento con tope: $a\\left(1-e^{-kx}\\right)$ (crece y se estabiliza)' },
  { clave: 'crecimiento', texto: 'Crecimiento puro: $a\\,b^{x}$ con $b>1$ (crece sin límite)' },
  { clave: 'desplazado', texto: 'Decaimiento desplazado: $a\\,e^{-kx}+d$ (decrece hacia $d\\neq0$)' },
  { clave: 'decaimiento', texto: 'Decaimiento puro: $a\\,e^{-kx}$ (decrece hacia $0$)' },
];

export const contenido: Certificacion = {
  clave: 'modelado-exponencial',
  titulo: 'Modelado exponencial y su gráfica',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro de Exponenciales' },
  ],
  fases: [
    {
      clave: 'explora',
      etiqueta: 'Comprende',
      subtitulo: '¿Crece o decae?',
      retos: [
        {
          clave: 'multa',
          titulo: 'Una multa que se acumula (Derecho)',
          relato:
            'Una multa administrativa aumenta 3 % por cada semana sin pagar. Si hoy equivale a 1 unidad, después de $x$ semanas equivale a $f(x)=1.03^{x}$ unidades.',
          tabla: {
            encabezado: 'Semanas sin pagar',
            columnas: ['0', '1', '10', '24', '48'],
            filas: [{ encabezado: 'Deuda (unidades)', valores: ['1', '1.03', '1.34', '2.03', '4.13'] }],
          },
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Esta función crece o decrece, y cómo se ve al principio?',
              opciones: [
                { clave: 'decrece', texto: 'Decrece, porque 1.03 es casi 1' },
                { clave: 'crece', texto: 'Crece, pero lentamente al inicio' },
                { clave: 'constante', texto: 'Es constante, porque 1.03 es casi 1' },
              ],
            },
          ],
        },
        {
          clave: 'olvido',
          titulo: 'La curva del olvido (Psicología)',
          relato:
            'Cada día recuerdas solo el 80 % de lo que recordabas el día anterior. Si hoy recuerdas 1 (el 100 %), después de $x$ días recuerdas $f(x)=0.8^{x}$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Esta función crece o decrece?',
              opciones: [
                { clave: 'crece', texto: 'Crece, porque 0.8 es positivo' },
                { clave: 'no-cambia', texto: 'No cambia, porque 0.8 es menor que 1' },
                { clave: 'decrece', texto: 'Decrece, porque $0<0.8<1$' },
              ],
            },
          ],
        },
        {
          clave: 'punto-comun',
          titulo: 'El punto común',
          relato: 'Prueba varias bases en el laboratorio y observa la curva $f(x)=a^{x}$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado:
                'Sin importar la base (mientras sea válida), todas estas curvas pasan por el mismo punto. ¿Cuál es?',
              opciones: [
                { clave: 'cero-uno', texto: '$(0,\\,1)$' },
                { clave: 'uno-cero', texto: '$(1,\\,0)$' },
                { clave: 'cero-cero', texto: '$(0,\\,0)$' },
                { clave: 'uno-a', texto: '$(1,\\,a)$' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'grafica',
      etiqueta: 'Grafica',
      subtitulo: 'Asíntota y rango',
      retos: [
        {
          clave: 'rango-abajo',
          titulo: 'Lee el rango en la gráfica',
          relato: 'Observa la gráfica de $f(x)=2^{x}-2$. La línea punteada es la asíntota.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuál describe correctamente el rango y la asíntota?',
              opciones: [
                { clave: 'cero', texto: 'Rango $(0,+\\infty)$ · Asíntota $y=0$' },
                { clave: 'dos', texto: 'Rango $(2,+\\infty)$ · Asíntota $y=2$' },
                { clave: 'menos-dos', texto: 'Rango $(-2,+\\infty)$ · Asíntota $y=-2$' },
                { clave: 'debajo', texto: 'Rango $(-\\infty,-2)$ · Asíntota $y=-2$' },
              ],
            },
          ],
        },
        {
          clave: 'dominio-rango',
          titulo: 'Dominio, rango y asíntota',
          relato: 'Ahora mira $f(x)=4^{-x}+1$. ¿Qué cambia con el «$+1$»?',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuál describe correctamente dominio, rango y asíntota?',
              opciones: [
                { clave: 'cero', texto: 'Dominio $\\mathbb{R}$ · Rango $(0,+\\infty)$ · Asíntota $y=0$' },
                { clave: 'uno', texto: 'Dominio $\\mathbb{R}$ · Rango $(1,+\\infty)$ · Asíntota $y=1$' },
                { clave: 'debajo', texto: 'Dominio $\\mathbb{R}$ · Rango $(-\\infty,1)$ · Asíntota $y=1$' },
                { clave: 'vertical', texto: 'Dominio $(0,+\\infty)$ · Rango $\\mathbb{R}$ · Asíntota $x=1$' },
              ],
            },
          ],
        },
        {
          clave: 'testigo',
          titulo: 'Memoria del testigo (Psicología forense)',
          relato:
            'Un psicólogo forense modela cuánto detalle (en %) conserva un testigo del hecho, $t$ días después. Un 40 % queda fijado de forma duradera: $P(t)=40+60e^{-0.5t}$.',
          pasos: [
            {
              clave: 'patron',
              etiqueta: 'Lee',
              tipo: 'opciones',
              enunciado: '¿Qué patrón sigue este modelo?',
              opciones: PATRONES,
            },
            {
              clave: 'asintota',
              etiqueta: 'Interpreta',
              tipo: 'numero',
              enunciado: '¿Hacia qué porcentaje tiende el recuerdo con el paso del tiempo?',
              etiquetaCampo: 'Porcentaje',
              decimales: 0,
            },
          ],
        },
      ],
    },
    {
      clave: 'aplica',
      etiqueta: 'Aplica',
      subtitulo: 'Casos y peritaje final',
      retos: [
        {
          clave: 'rumor',
          titulo: 'Un rumor en redes (Psicología social)',
          relato:
            'En un caso de acoso digital, el número de personas que han visto un rumor sobre un compañero, $t$ horas después de publicarse, es $N(t)=50\\cdot 1.5^{t}$.',
          pasos: [
            {
              clave: 'patron',
              etiqueta: 'Lee',
              tipo: 'opciones',
              enunciado: '¿Qué patrón sigue este modelo?',
              opciones: PATRONES,
            },
            {
              clave: 'inicial',
              etiqueta: 'Evalúa',
              tipo: 'numero',
              enunciado: '¿Cuántas personas lo vieron al inicio, $N(0)$?',
              etiquetaCampo: 'Personas',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'practicante',
          titulo: 'Detecta el error del practicante',
          relato:
            'Para el modelo de un sedante, $R(t)=75e^{-0.3t+0.1}$, un practicante dice que $e^{-0.3t}$ equivale a «$-0.3\\cdot t\\cdot e$», así que $R(3)\\approx75\\cdot(-0.9)\\cdot e\\approx-183$ mg.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Es correcta esta afirmación?',
              opciones: [
                { clave: 'si', texto: 'Sí: el exponente multiplica a la base' },
                { clave: 'signo', texto: 'No: debía usar $0.3$ en lugar de $-0.3$' },
                { clave: 'no', texto: 'No, tiene un error: $e^{-0.3t}$ es una potencia' },
                { clave: 'suma', texto: 'No: olvidó sumar el $0.1$; con eso queda bien' },
              ],
            },
          ],
        },
        {
          clave: 'peritaje',
          titulo: 'Peritaje médico-legal: ¿cuánto fármaco quedaba?',
          jefe: true,
          relato:
            'Una paciente recibió un sedante y presentó complicaciones 8 horas después. La cantidad de fármaco (mg) en su sangre $t$ horas tras la dosis es $R(t)=75e^{-0.3t+0.1}$. La defensa afirma que, a las 8 h, «ya no quedaba fármaco significativo»; la fiscalía sostiene lo contrario. Tu peritaje decide.',
          pasos: [
            {
              clave: 'lee',
              etiqueta: 'Lee',
              tipo: 'opciones',
              enunciado: '¿Qué patrón sigue este modelo?',
              opciones: PATRONES,
            },
            {
              clave: 'evalua',
              etiqueta: 'Evalúa',
              tipo: 'numero',
              enunciado: 'Calcula $R(8)$ con 2 decimales. Redondea solo al final.',
              etiquetaCampo: 'Fármaco a las 8 h (mg)',
              decimales: 2,
            },
            {
              clave: 'interpreta',
              etiqueta: 'Interpreta',
              tipo: 'opciones',
              enunciado: 'A las 8 horas, ¿qué dice el modelo?',
              opciones: [
                { clave: 'nada', texto: 'No queda nada: $R(8)=0$, ya se eliminó' },
                { clave: 'mas', texto: 'Queda más que a las 5 horas: se acumula' },
                {
                  clave: 'presente',
                  texto: 'Quedan $\\approx 7.52$ mg: el fármaco sigue presente',
                },
              ],
            },
            {
              clave: 'asintota',
              etiqueta: 'Grafica',
              tipo: 'numero',
              enunciado: '¿Hacia qué cantidad (mg) tiende el fármaco con el paso de las horas?',
              etiquetaCampo: 'Cantidad (mg)',
              decimales: 0,
            },
          ],
        },
      ],
    },
  ],
};
