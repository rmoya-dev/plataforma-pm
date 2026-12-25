import type { Certificacion } from '@pm/engine';

// Abreviado de legacy/certificaciones-html (sistemas 2×2) y de la guía del curso (semana 5).

export const contenido: Certificacion = {
  clave: 'sistemas-metodos',
  titulo: 'Sistemas de ecuaciones: métodos',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro de Sistemas' },
  ],
  fases: [
    {
      clave: 'comprende',
      etiqueta: 'Comprende',
      subtitulo: '¿Qué es resolver un sistema?',
      retos: [
        {
          clave: 'cruce',
          titulo: 'Lee el punto de cruce',
          relato: 'La gráfica muestra las rectas $x+y=5$ y $x-y=-1$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuál es la solución del sistema?',
              opciones: [
                { clave: 'a', texto: '$(2,3)$' },
                { clave: 'b', texto: '$(3,2)$' },
                { clave: 'c', texto: '$(0,5)$' },
                { clave: 'd', texto: '$(5,-1)$' },
              ],
            },
          ],
        },
        {
          clave: 'comprueba',
          titulo: '¿Es solución? (Derecho)',
          relato: 'Un asistente afirma que $(4,1)$ resuelve el sistema $x+y=5$, $2x-y=5$, porque $4+1=5$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Tiene razón?',
              opciones: [
                { clave: 'a', texto: 'Sí: cumple la primera ecuación' },
                { clave: 'b', texto: 'No: no cumple ninguna' },
                { clave: 'c', texto: 'No: cumple la primera ecuación, pero no la segunda' },
                { clave: 'd', texto: 'Sí: cumple las dos' },
              ],
            },
          ],
        },
        {
          clave: 'cuantas',
          titulo: '¿Cuántas soluciones tiene?',
          relato: 'Antes de calcular, observa si las ecuaciones se contradicen, se repiten o se cruzan.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'clasificar',
              enunciado: 'Clasifica cada sistema.',
              categorias: [
                { clave: 'una', texto: 'Una solución' },
                { clave: 'ninguna', texto: 'Ninguna' },
                { clave: 'infinitas', texto: 'Infinitas' },
              ],
              elementos: [
                { clave: 'a', texto: '$x+y=4$, $\\;x+y=7$' },
                { clave: 'b', texto: '$2x+4y=10$, $\\;x+2y=5$' },
                { clave: 'c', texto: '$x+y=7$, $\\;3x-y=1$' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'resuelve',
      etiqueta: 'Resuelve',
      subtitulo: 'Tres caminos, una respuesta',
      retos: [
        {
          clave: 'sustitucion',
          titulo: 'Método de sustitución',
          relato: 'Resuelve el sistema $x-y=1$, $\\;4x+3y=18$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Despeja',
              tipo: 'opciones',
              enunciado: 'De la primera ecuación, ¿cuánto vale $x$?',
              opciones: [
                { clave: 'a', texto: '$x=y+1$' },
                { clave: 'b', texto: '$x=y-1$' },
                { clave: 'c', texto: '$x=1-y$' },
              ],
            },
            {
              clave: 'p2',
              etiqueta: 'Halla y',
              tipo: 'numero',
              enunciado: 'Reemplaza $x=y+1$ en $4x+3y=18$. ¿Cuánto vale $y$?',
              etiquetaCampo: 'Valor de y',
              decimales: 0,
            },
            {
              clave: 'p3',
              etiqueta: 'Halla x',
              tipo: 'numero',
              enunciado: '¿Cuánto vale $x$?',
              etiquetaCampo: 'Valor de x',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'igualacion',
          titulo: 'Método de igualación',
          relato: 'Resuelve $3x+y=1$, $\\;5x+2y=1$. Al despejar $y$ en ambas queda $y=1-3x$ y $y=\\dfrac{1-5x}{2}$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Halla x',
              tipo: 'numero',
              enunciado: 'Iguala las dos expresiones. ¿Cuánto vale $x$?',
              etiquetaCampo: 'Valor de x',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Halla y',
              tipo: 'numero',
              enunciado: '¿Cuánto vale $y$? Puede ser negativo.',
              etiquetaCampo: 'Valor de y',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'reduccion',
          titulo: 'Método de reducción',
          relato: 'Resuelve $x-y=2$, $\\;2x+3y=9$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Prepara',
              tipo: 'opciones',
              enunciado: '¿Por qué número multiplicas la primera ecuación para eliminar $y$ al sumar?',
              opciones: [
                { clave: 'a', texto: 'Por 3' },
                { clave: 'b', texto: 'Por 2' },
                { clave: 'c', texto: 'Por $-1$' },
                { clave: 'd', texto: 'Por 9' },
              ],
            },
            {
              clave: 'p2',
              etiqueta: 'Halla x',
              tipo: 'numero',
              enunciado: 'Suma $3x-3y=6$ con $2x+3y=9$. ¿Cuánto vale $x$?',
              etiquetaCampo: 'Valor de x',
              decimales: 0,
            },
            {
              clave: 'p3',
              etiqueta: 'Halla y',
              tipo: 'numero',
              enunciado: '¿Cuánto vale $y$?',
              etiquetaCampo: 'Valor de y',
              decimales: 0,
            },
          ],
        },
      ],
    },
    {
      clave: 'aplica',
      etiqueta: 'Aplica',
      subtitulo: 'Detecta errores y audita',
      retos: [
        {
          clave: 'suma',
          titulo: 'Detecta el error al sumar',
          relato: 'Para resolver $2x+y=11$, $\\;x-y=1$, un estudiante suma las ecuaciones y escribe $3x=10$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuál fue su error?',
              opciones: [
                { clave: 'a', texto: 'Debía quedar $x=12$' },
                { clave: 'b', texto: 'Debía eliminar $x$, no $y$' },
                { clave: 'c', texto: 'Restó los resultados: debía ser $3x=12$ y $x=4$' },
                { clave: 'd', texto: 'No hay error' },
              ],
            },
          ],
        },
        {
          clave: 'cero-cero',
          titulo: '¿Qué significa este resultado?',
          relato: 'Al resolver $x+2y=5$, $\\;3x+6y=20$, multiplicas la primera por 3 y restas. Obtienes $0=5$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué concluyes?',
              opciones: [
                { clave: 'a', texto: 'La solución es $(0,5)$' },
                { clave: 'b', texto: 'Hay infinitas soluciones' },
                { clave: 'c', texto: 'Hay que probar con otro método para hallar la solución' },
                { clave: 'd', texto: 'No hay solución: las dos condiciones se contradicen' },
              ],
            },
          ],
        },
        {
          clave: 'facturas',
          titulo: 'Auditoría de honorarios (Derecho)',
          jefe: true,
          relato:
            'Un estudio cobra un precio fijo por consulta ($x$) y otro por escrito ($y$). El cliente pagó S/ 540 por 2 consultas y 3 escritos, y S/ 480 por 4 consultas y 1 escrito. La tercera factura cobra S/ 550 por 3 consultas y 2 escritos. El cliente reclama.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Plantea',
              tipo: 'opciones',
              enunciado: '¿Qué sistema representa las dos primeras facturas?',
              opciones: [
                { clave: 'a', texto: '$2x+4y=540$, $\\;3x+y=480$' },
                { clave: 'b', texto: '$2x+3y=540$, $\\;4x+y=480$' },
                { clave: 'c', texto: '$5x=540$, $\\;5y=480$' },
              ],
            },
            {
              clave: 'p2',
              etiqueta: 'Consulta',
              tipo: 'numero',
              enunciado: '¿Cuánto cuesta cada consulta, en soles?',
              etiquetaCampo: 'Precio de la consulta (S/)',
              decimales: 0,
            },
            {
              clave: 'p3',
              etiqueta: 'Escrito',
              tipo: 'numero',
              enunciado: '¿Cuánto cuesta cada escrito, en soles?',
              etiquetaCampo: 'Precio del escrito (S/)',
              decimales: 0,
            },
            {
              clave: 'p4',
              etiqueta: 'Factura 3',
              tipo: 'numero',
              enunciado: '¿Cuánto debía cobrar la tercera factura, en soles?',
              etiquetaCampo: 'Monto correcto (S/)',
              decimales: 0,
            },
            {
              clave: 'p5',
              etiqueta: 'Dictamina',
              tipo: 'opciones',
              enunciado: '¿Procede el reclamo?',
              opciones: [
                { clave: 'a', texto: 'No: el cobro es correcto' },
                { clave: 'b', texto: 'Sí: cobraron S/ 10 de más' },
                { clave: 'c', texto: 'Sí: cobraron S/ 40 de más' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
