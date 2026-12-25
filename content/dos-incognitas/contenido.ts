import type { Certificacion } from '@pm/engine';

// Abreviado de legacy/certificaciones-html (sistemas 2×2, casos de aplicación).

export const contenido: Certificacion = {
  clave: 'dos-incognitas',
  titulo: 'Aplicaciones con dos incógnitas',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro del Planteo' },
  ],
  fases: [
    {
      clave: 'plantea',
      etiqueta: 'Plantea',
      subtitulo: 'Del texto a las ecuaciones',
      retos: [
        {
          clave: 'triple',
          titulo: 'El triple de horas (Derecho)',
          relato:
            'Una abogada trabaja 20 horas a la semana entre litigios ($x$) y asesoría preventiva ($y$). Dedica a litigios el triple de horas que a asesoría.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué ecuación expresa la segunda condición?',
              opciones: [
                { clave: 'a', texto: '$y=3x$' },
                { clave: 'b', texto: '$x=3y$' },
                { clave: 'c', texto: '$x+3=y$' },
                { clave: 'd', texto: '$3x+y=20$' },
              ],
            },
          ],
        },
        {
          clave: 'entradas',
          titulo: 'La feria de salud mental (Psicología)',
          relato:
            'En una feria de salud mental se vendieron 100 entradas: generales ($x$) a S/ 8 y preferentes ($y$) a S/ 15. Se recaudaron S/ 1 080.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué sistema representa el problema?',
              opciones: [
                { clave: 'a', texto: '$x+y=1\\,080$, $\\;8x+15y=100$' },
                { clave: 'b', texto: '$8x+15y=100$, $\\;23(x+y)=1\\,080$' },
                { clave: 'c', texto: '$x+y=100$, $\\;15x+8y=1\\,080$' },
                { clave: 'd', texto: '$x+y=100$, $\\;8x+15y=1\\,080$' },
              ],
            },
          ],
        },
        {
          clave: 'frases',
          titulo: 'Traduce cada frase',
          relato: 'En un estudio de hábitos, $x$ son los minutos en redes sociales e $y$, los minutos en mensajería.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'clasificar',
              enunciado: '¿Qué ecuación corresponde a cada frase?',
              categorias: [
                { clave: 'suma', texto: '$x+y=150$' },
                { clave: 'doble', texto: '$x=2y+30$' },
                { clave: 'igual', texto: '$x-y=30$' },
              ],
              elementos: [
                { clave: 'a', texto: 'Entre las dos suman 150 minutos' },
                { clave: 'b', texto: 'Redes es 30 minutos más que el doble de mensajería' },
                { clave: 'c', texto: 'Redes supera a mensajería en 30 minutos' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'resuelve',
      etiqueta: 'Resuelve',
      subtitulo: 'Halla e interpreta',
      retos: [
        {
          clave: 'horas',
          titulo: 'Las horas de la abogada',
          relato: 'Resuelve $x+y=20$, $\\;x=3y$, donde $x$ son las horas de litigios e $y$, las de asesoría.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Asesoría',
              tipo: 'numero',
              enunciado: '¿Cuántas horas dedica a la asesoría preventiva?',
              etiquetaCampo: 'Horas de asesoría',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Litigios',
              tipo: 'numero',
              enunciado: '¿Cuántas horas dedica a litigios?',
              etiquetaCampo: 'Horas de litigios',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'feria',
          titulo: 'Las entradas de la feria',
          relato: 'Resuelve $x+y=100$, $\\;8x+15y=1\\,080$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Preferentes',
              tipo: 'numero',
              enunciado: '¿Cuántas entradas preferentes se vendieron?',
              etiquetaCampo: 'Entradas preferentes',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Generales',
              tipo: 'numero',
              enunciado: '¿Cuántas entradas generales?',
              etiquetaCampo: 'Entradas generales',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'dieta',
          titulo: 'Interpreta la solución (Psicología)',
          relato:
            'Un laboratorio de conducta animal prepara una dieta con 5 porciones en total: $x$ del alimento A (4 g de proteína por porción) e $y$ del alimento B (6 g por porción). Necesita 26 g. La solución es $(2,3)$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué significa?',
              opciones: [
                { clave: 'a', texto: '2 porciones del alimento A y 3 del alimento B' },
                { clave: 'b', texto: '3 porciones del alimento A y 2 del alimento B' },
                { clave: 'c', texto: '2 gramos del alimento A y 3 gramos del B' },
                { clave: 'd', texto: '5 porciones de cada alimento' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'aplica',
      etiqueta: 'Aplica',
      subtitulo: 'Mezclas, edades e informe',
      retos: [
        {
          clave: 'mezcla',
          titulo: 'Detecta el error en la mezcla',
          relato:
            'Un laboratorio forense mezcla $x$ litros de alcohol al $20\\,\\%$ con $y$ litros al $50\\,\\%$ para obtener 12 litros al $30\\,\\%$. Un practicante plantea $x+y=12$ y $0.20x+0.50y=0.30$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué debe corregir?',
              opciones: [
                { clave: 'a', texto: 'La primera: debe ser $x+y=0.30$' },
                { clave: 'b', texto: 'La segunda: el total de alcohol puro es $0.30\\cdot12=3.6$' },
                { clave: 'c', texto: 'La segunda: debe ser $0.70(x+y)=0.30$' },
                { clave: 'd', texto: 'Nada: el sistema es correcto' },
              ],
            },
          ],
        },
        {
          clave: 'edades',
          titulo: 'Un proceso de alimentos (Derecho de familia)',
          relato:
            'En un expediente, las edades de un padre y su hijo suman 52 años. Dentro de 16 años, el padre tendrá el doble de la edad de su hijo.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Plantea',
              tipo: 'opciones',
              enunciado: 'Si $p$ es la edad actual del padre y $h$ la del hijo, ¿cuál es la segunda ecuación?',
              opciones: [
                { clave: 'a', texto: '$p+16=2h$' },
                { clave: 'b', texto: '$p=2(h+16)$' },
                { clave: 'c', texto: '$2(p+16)=h+16$' },
                { clave: 'd', texto: '$p+16=2(h+16)$' },
              ],
            },
            {
              clave: 'p2',
              etiqueta: 'Resuelve',
              tipo: 'numero',
              enunciado: '¿Qué edad tiene hoy el hijo?',
              etiquetaCampo: 'Edad del hijo',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'paquetes',
          titulo: 'Informe: los paquetes del despacho',
          jefe: true,
          relato:
            'Un despacho legal vendió 12 paquetes de asesoría: Básico a S/ 1 200 y Premium a S/ 2 500. Ingresaron S/ 19 600. La socia quiere saber cuántos vendió de cada uno y si conviene una meta de 6 y 6 para el próximo mes.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Plantea',
              tipo: 'opciones',
              enunciado: 'Con $x$ paquetes Básico e $y$ Premium, ¿qué sistema es correcto?',
              opciones: [
                { clave: 'a', texto: '$x+y=19\\,600$, $\\;1\\,200x+2\\,500y=12$' },
                { clave: 'b', texto: '$x+y=12$, $\\;3\\,700(x+y)=19\\,600$' },
                { clave: 'c', texto: '$x+y=12$, $\\;1\\,200x+2\\,500y=19\\,600$' },
              ],
            },
            {
              clave: 'p2',
              etiqueta: 'Premium',
              tipo: 'numero',
              enunciado: '¿Cuántos paquetes Premium se vendieron?',
              etiquetaCampo: 'Paquetes Premium',
              decimales: 0,
            },
            {
              clave: 'p3',
              etiqueta: 'Básico',
              tipo: 'numero',
              enunciado: '¿Cuántos paquetes Básico?',
              etiquetaCampo: 'Paquetes Básico',
              decimales: 0,
            },
            {
              clave: 'p4',
              etiqueta: 'Meta',
              tipo: 'numero',
              enunciado: '¿Cuántos soles ingresarían con 6 paquetes de cada uno?',
              etiquetaCampo: 'Ingreso (S/)',
              decimales: 0,
            },
            {
              clave: 'p5',
              etiqueta: 'Recomienda',
              tipo: 'opciones',
              enunciado: '¿Qué informas?',
              opciones: [
                { clave: 'a', texto: 'La meta daría S/ 2 600 más, si hay capacidad para atenderla' },
                { clave: 'b', texto: 'La meta daría lo mismo, porque son 12 paquetes' },
                { clave: 'c', texto: 'La meta daría menos ingresos' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
