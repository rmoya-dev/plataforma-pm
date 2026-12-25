import type { Certificacion } from '@pm/engine';

// Abreviado de legacy/certificaciones-html (sistemas 3×3, casos de aplicación).

export const contenido: Certificacion = {
  clave: 'tres-incognitas',
  titulo: 'Aplicaciones con tres incógnitas',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro de las Tres Incógnitas' },
  ],
  fases: [
    {
      clave: 'plantea',
      etiqueta: 'Plantea',
      subtitulo: 'Tres condiciones',
      retos: [
        {
          clave: 'comparacion',
          titulo: 'La condición escondida',
          relato:
            'Una cafetería universitaria mezcla $x$ kg de café tipo A, $y$ kg de tipo B y $z$ kg de tipo C. La receta exige la misma cantidad de tipo B que de tipo C.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cómo se escribe esa exigencia?',
              opciones: [
                { clave: 'a', texto: '$y+z=0$' },
                { clave: 'b', texto: '$y-z=0$' },
                { clave: 'c', texto: '$x=y+z$' },
                { clave: 'd', texto: '$y\\cdot z=1$' },
              ],
            },
          ],
        },
        {
          clave: 'cultivos',
          titulo: 'La cooperativa agraria (Derecho agrario)',
          relato:
            'Una cooperativa siembra maíz ($x$), papa ($y$) y quinua ($z$), en hectáreas. Cada hectárea cuesta S/ 45, S/ 60 y S/ 50.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'clasificar',
              enunciado: '¿Qué expresa cada ecuación?',
              categorias: [
                { clave: 'total', texto: 'Hectáreas disponibles' },
                { clave: 'costo', texto: 'Presupuesto' },
                { clave: 'compara', texto: 'Comparación entre cultivos' },
              ],
              elementos: [
                { clave: 'a', texto: '$x+y+z=1\\,200$' },
                { clave: 'b', texto: '$45x+60y+50z=63\\,750$' },
                { clave: 'c', texto: '$y=2x$' },
              ],
            },
          ],
        },
        {
          clave: 'faltan',
          titulo: '¿Alcanzan los datos?',
          relato:
            'En un consultorio trabajan psicólogos ($x$), internos ($y$) y administrativos ($z$). Solo se sabe que son 15 en total y que hay el doble de internos que de psicólogos.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Se puede saber cuántos hay de cada uno?',
              opciones: [
                { clave: 'a', texto: 'Sí: siempre basta con el total' },
                { clave: 'b', texto: 'No: hay tres incógnitas y solo dos condiciones' },
                { clave: 'c', texto: 'Sí: hay 5 de cada uno' },
                { clave: 'd', texto: 'No: el problema se contradice' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'resuelve',
      etiqueta: 'Resuelve',
      subtitulo: 'Elimina paso a paso',
      retos: [
        {
          clave: 'escalonado',
          titulo: 'De abajo hacia arriba',
          relato: 'Este sistema ya está escalonado: $x+2y-z=5$, $\\;y+z=5$, $\\;2z=4$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Halla z',
              tipo: 'numero',
              enunciado: '¿Cuánto vale $z$?',
              etiquetaCampo: 'Valor de z',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Halla y',
              tipo: 'numero',
              enunciado: '¿Cuánto vale $y$?',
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
          clave: 'elimina',
          titulo: 'Detecta el error al eliminar',
          relato:
            'Con $x+y+z=6$ y $2x-y+z=3$, un estudiante multiplica la primera por $-2$, la suma a la segunda y obtiene $-3y-z=3$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué debió obtener?',
              opciones: [
                { clave: 'a', texto: '$-y-z=-9$' },
                { clave: 'b', texto: '$-3y+3z=-9$' },
                { clave: 'c', texto: '$-3y-z=-9$' },
                { clave: 'd', texto: 'Lo mismo: no hay error' },
              ],
            },
          ],
        },
        {
          clave: 'cafe',
          titulo: 'La mezcla de café',
          relato:
            'Se preparan 100 kg de mezcla con costos de S/ 2.20, S/ 2.30 y S/ 2.60 por kilo. El costo total es S/ 240 y $y=z$. Al reemplazar $z$ por $y$, queda $x+2y=100$ y $2.2x+4.9y=240$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Tipo B',
              tipo: 'numero',
              enunciado: '¿Cuántos kilos de tipo B se usan?',
              etiquetaCampo: 'Kilos de tipo B',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Tipo A',
              tipo: 'numero',
              enunciado: '¿Cuántos kilos de tipo A?',
              etiquetaCampo: 'Kilos de tipo A',
              decimales: 0,
            },
          ],
        },
      ],
    },
    {
      clave: 'aplica',
      etiqueta: 'Aplica',
      subtitulo: 'Comprueba y audita',
      retos: [
        {
          clave: 'refrigerio',
          titulo: '¿Cumple la receta? (Psicología de la salud)',
          relato:
            'Un refrigerio usa $x$ porciones de avena, $y$ de yogur y $z$ de fruta. Debe cumplir $2x+2z=6$, $\\;x+5y=11$ y $100x+120y+60z=460$. Una interna propone $(2,2,1)$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Es correcta su propuesta?',
              opciones: [
                { clave: 'a', texto: 'Sí: cumple las tres' },
                { clave: 'b', texto: 'No: cumple la primera condición, pero no la segunda' },
                { clave: 'c', texto: 'No: no cumple la primera' },
                { clave: 'd', texto: 'Sí: cumple la primera y eso basta' },
              ],
            },
          ],
        },
        {
          clave: 'filas',
          titulo: 'La última fila habla',
          relato: 'Al terminar de eliminar, la última ecuación puede quedar de tres maneras.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'clasificar',
              enunciado: '¿Cuántas soluciones tiene el sistema en cada caso?',
              categorias: [
                { clave: 'una', texto: 'Una' },
                { clave: 'ninguna', texto: 'Ninguna' },
                { clave: 'infinitas', texto: 'Infinitas' },
              ],
              elementos: [
                { clave: 'a', texto: '$2z=4$' },
                { clave: 'b', texto: '$0z=5$' },
                { clave: 'c', texto: '$0z=0$' },
              ],
            },
          ],
        },
        {
          clave: 'taquilla',
          titulo: 'Auditoría de taquilla (Derecho)',
          jefe: true,
          relato:
            'En la inauguración de un estadio hubo $72\\,000$ espectadores con boletos populares ($x$), de preferencia ($y$) y de palco ($z$). El triple de la suma de populares y preferencia equivale a 13 veces los de palco. Se vendieron $6\\,500$ de preferencia más que populares. La empresa declaró $15\\,000$ boletos de palco. Tu auditoría lo comprueba.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Plantea',
              tipo: 'opciones',
              enunciado: '¿Qué ecuación expresa la segunda condición?',
              opciones: [
                { clave: 'a', texto: '$3(x+y)=13z$' },
                { clave: 'b', texto: '$3x+y=13z$' },
                { clave: 'c', texto: '$x+y=39z$' },
                { clave: 'd', texto: '$13(x+y)=3z$' },
              ],
            },
            {
              clave: 'p2',
              etiqueta: 'Palco',
              tipo: 'numero',
              enunciado: 'Como $x+y=72\\,000-z$, halla los boletos de palco.',
              etiquetaCampo: 'Boletos de palco',
              decimales: 0,
            },
            {
              clave: 'p3',
              etiqueta: 'Populares',
              tipo: 'numero',
              enunciado:
                'Quedan $58\\,500$ boletos entre populares y preferencia, y $y=x+6\\,500$. ¿Cuántos populares hubo?',
              etiquetaCampo: 'Boletos populares',
              decimales: 0,
            },
            {
              clave: 'p4',
              etiqueta: 'Preferencia',
              tipo: 'numero',
              enunciado: '¿Cuántos de preferencia?',
              etiquetaCampo: 'Boletos de preferencia',
              decimales: 0,
            },
            {
              clave: 'p5',
              etiqueta: 'Dictamina',
              tipo: 'opciones',
              enunciado: '¿Qué concluye la auditoría?',
              opciones: [
                { clave: 'a', texto: 'La cifra declarada es correcta' },
                { clave: 'b', texto: 'La cifra declarada no coincide: hay 1 500 palcos de diferencia' },
                { clave: 'c', texto: 'Faltan datos para concluir' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
