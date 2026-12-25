import type { Certificacion } from '@pm/engine';

// Abreviado de legacy/certificaciones-html/parabola-mission-google-sites.html y de la guía del curso (semana 4).

export const contenido: Certificacion = {
  clave: 'maximos-minimos',
  titulo: 'Máximos y mínimos',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro del Vértice' },
  ],
  fases: [
    {
      clave: 'observa',
      etiqueta: 'Observa',
      subtitulo: '¿Máximo o mínimo?',
      retos: [
        {
          clave: 'signo',
          titulo: 'Solo mira el signo',
          relato: 'No necesitas calcular ni graficar.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'clasificar',
              enunciado: '¿Cada función tiene un máximo o un mínimo?',
              categorias: [
                { clave: 'max', texto: 'Máximo' },
                { clave: 'min', texto: 'Mínimo' },
              ],
              elementos: [
                { clave: 'a', texto: '$f(x)=-x^{2}+6x+5$' },
                { clave: 'b', texto: '$g(x)=2x^{2}-8x+20$' },
                { clave: 'c', texto: '$h(x)=-3x^{2}+18x+2$' },
              ],
            },
          ],
        },
        {
          clave: 'tabla',
          titulo: 'El vértice en una tabla',
          relato: 'Una función cuadrática toma estos valores:',
          tabla: {
            encabezado: '$x$',
            columnas: ['0', '1', '2', '3', '4'],
            filas: [{ encabezado: '$f(x)$', valores: ['3', '0', '$-1$', '0', '3'] }],
          },
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuál es el vértice?',
              opciones: [
                { clave: 'a', texto: '$(2,-1)$' },
                { clave: 'b', texto: '$(1,0)$' },
                { clave: 'c', texto: '$(0,3)$' },
                { clave: 'd', texto: '$(-1,2)$' },
              ],
            },
          ],
        },
        {
          clave: 'forma',
          titulo: 'Lee el vértice en la fórmula',
          relato: 'Un modelo está escrito así: $f(x)=(x-3)^{2}-2$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuál es su vértice?',
              opciones: [
                { clave: 'a', texto: '$(-3,-2)$' },
                { clave: 'b', texto: '$(3,-2)$' },
                { clave: 'c', texto: '$(-2,3)$' },
                { clave: 'd', texto: '$(3,2)$' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'calcula',
      etiqueta: 'Calcula',
      subtitulo: 'La fórmula del vértice',
      retos: [
        {
          clave: 'estudio',
          titulo: 'El equipo de litigios (Derecho)',
          relato:
            'Un estudio jurídico registra los casos que resuelve por semana según el número $x$ de abogados asignados: $f(x)=-x^{2}+6x+5$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Halla h',
              tipo: 'numero',
              enunciado: '¿Con cuántos abogados se resuelven más casos?',
              etiquetaCampo: 'Abogados',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Halla k',
              tipo: 'numero',
              enunciado: '¿Cuál es el máximo de casos por semana?',
              etiquetaCampo: 'Casos por semana',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'defensoria',
          titulo: 'El costo mínimo de la defensoría (Derecho)',
          relato:
            'Una defensoría estima el costo de un caso, en miles de soles, según el número $x$ de audiencias: $f(x)=2x^{2}-8x+20$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Audiencias',
              tipo: 'numero',
              enunciado: '¿Con cuántas audiencias el costo es mínimo?',
              etiquetaCampo: 'Audiencias',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Costo',
              tipo: 'numero',
              enunciado: '¿Cuál es el costo mínimo, en miles de soles?',
              etiquetaCampo: 'Costo mínimo (miles de S/)',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'error',
          titulo: 'Detecta el error del vértice',
          relato: 'Para $f(x)=x^{2}-6x+5$, un estudiante afirma: «el vértice es $(-3,5)$».',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuál es el vértice correcto?',
              opciones: [
                { clave: 'a', texto: '$(3,5)$' },
                { clave: 'b', texto: '$(-3,-4)$' },
                { clave: 'c', texto: '$(3,-4)$' },
                { clave: 'd', texto: '$(6,5)$' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'aplica',
      etiqueta: 'Aplica',
      subtitulo: 'Interpreta y decide',
      retos: [
        {
          clave: 'memoria',
          titulo: '¿Cuánto conviene repasar? (Psicología)',
          relato:
            'Un experimento mide cuántas palabras recuerda una persona según los minutos $x$ de repaso: $f(x)=-2x^{2}+12x+4$. Su vértice es $(3,22)$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué significa el vértice?',
              opciones: [
                { clave: 'a', texto: 'Con 22 minutos se recuerdan 3 palabras' },
                { clave: 'b', texto: 'Con 3 minutos se recuerda lo mínimo' },
                { clave: 'c', texto: 'Con 3 minutos se recuerda el máximo: 22 palabras' },
                { clave: 'd', texto: 'Cada minuto agrega 22 palabras' },
              ],
            },
          ],
        },
        {
          clave: 'terapia',
          titulo: 'Más sesiones, ¿más bienestar? (Psicología)',
          relato:
            'Un estudio simplificado mide el bienestar, de 0 a 20, según las sesiones semanales $x$: $f(x)=-x^{2}+4x+6$. Un practicante concluye: «mientras más sesiones, mejor».',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué dice el modelo?',
              opciones: [
                { clave: 'a', texto: 'Tiene razón: el bienestar siempre sube' },
                { clave: 'b', texto: 'El máximo es 6 con 0 sesiones' },
                { clave: 'c', texto: 'El máximo es 10 con 2 sesiones; con más, el puntaje baja' },
                { clave: 'd', texto: 'El máximo es 20, el tope de la escala' },
              ],
            },
          ],
        },
        {
          clave: 'renta',
          titulo: 'Peritaje: la renta que más ingresa',
          jefe: true,
          relato:
            'Un complejo tiene 50 oficinas a S/ 400 al mes. Por cada aumento de S/ 20, 2 quedan desocupadas. Con $x$ aumentos, el ingreso es $I(x)=(400+20x)(50-2x)=-40x^{2}+200x+20\\,000$. Un gestor propone subir la renta a S/ 500.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Aumentos',
              tipo: 'numero',
              enunciado: '¿Con qué valor de $x$ el ingreso es máximo? Usa 1 decimal.',
              etiquetaCampo: 'Valor de x',
              decimales: 1,
            },
            {
              clave: 'p2',
              etiqueta: 'Renta',
              tipo: 'numero',
              enunciado: '¿Qué renta corresponde, en soles?',
              etiquetaCampo: 'Renta (S/)',
              decimales: 0,
            },
            {
              clave: 'p3',
              etiqueta: 'Ingreso máximo',
              tipo: 'numero',
              enunciado: '¿Cuál es el ingreso máximo, en soles?',
              etiquetaCampo: 'Ingreso máximo (S/)',
              decimales: 0,
            },
            {
              clave: 'p4',
              etiqueta: 'Dictamina',
              tipo: 'opciones',
              enunciado: '¿Qué dices de la propuesta de S/ 500?',
              opciones: [
                { clave: 'a', texto: 'Conviene: a mayor renta, mayor ingreso' },
                { clave: 'b', texto: 'No conviene: ingresarían S/ 20 000, menos que el máximo' },
                { clave: 'c', texto: 'Conviene: ingresarían S/ 25 000' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
