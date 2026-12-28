import type { Certificacion } from '@pm/engine';

// Escrito a partir de la guía del curso (semana 2). Pendiente de revisión de la responsable.

export const contenido: Certificacion = {
  clave: 'ecuaciones-cuadraticas',
  titulo: 'Ecuaciones cuadráticas',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro de Cuadráticas' },
  ],
  fases: [
    {
      clave: 'reconoce',
      etiqueta: 'Comprende',
      subtitulo: 'Forma y número de soluciones',
      retos: [
        {
          clave: 'cortes',
          titulo: 'Lee las soluciones en la gráfica',
          relato: 'La gráfica corresponde a $f(x)=x^{2}-2x-3$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuáles son las soluciones de $x^{2}-2x-3=0$?',
              opciones: [
                { clave: 'a', texto: '$x=1$ y $x=-3$' },
                { clave: 'b', texto: '$x=-1$ y $x=3$' },
                { clave: 'c', texto: '$x=-3$ y $x=0$' },
                { clave: 'd', texto: '$x=1$ y $x=-4$' },
              ],
            },
          ],
        },
        {
          clave: 'coeficientes',
          titulo: 'Ordena antes de empezar',
          relato: 'Para resolver $2x^{2}-5x=3$ con la fórmula general, primero hay que ordenarla.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuáles son los valores de $a$, $b$ y $c$?',
              opciones: [
                { clave: 'a', texto: '$a=2,\\;b=-5,\\;c=3$' },
                { clave: 'b', texto: '$a=2,\\;b=5,\\;c=3$' },
                { clave: 'c', texto: '$a=2,\\;b=-5,\\;c=-3$' },
                { clave: 'd', texto: '$a=-5,\\;b=2,\\;c=-3$' },
              ],
            },
          ],
        },
        {
          clave: 'cuantas',
          titulo: '¿Cuántas soluciones reales tiene?',
          relato: 'Calcula $\\Delta=b^{2}-4ac$ en cada caso.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'clasificar',
              enunciado: 'Clasifica cada ecuación.',
              categorias: [
                { clave: 'dos', texto: 'Dos' },
                { clave: 'una', texto: 'Una' },
                { clave: 'ninguna', texto: 'Ninguna' },
              ],
              elementos: [
                { clave: 'a', texto: '$x^{2}-6x+5=0$' },
                { clave: 'b', texto: '$x^{2}-6x+9=0$' },
                { clave: 'c', texto: '$x^{2}+x+5=0$' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'resuelve',
      etiqueta: 'Resuelve',
      subtitulo: 'Factoriza o usa la fórmula',
      retos: [
        {
          clave: 'factoriza',
          titulo: 'Encuentra los factores',
          relato: 'Resuelve $x^{2}-7x+10=0$ por factorización.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuál es la factorización correcta?',
              opciones: [
                { clave: 'a', texto: '$(x+2)(x+5)=0$' },
                { clave: 'b', texto: '$(x-1)(x-10)=0$' },
                { clave: 'c', texto: '$(x-2)(x-5)=0$' },
                { clave: 'd', texto: '$(x+2)(x-5)=0$' },
              ],
            },
          ],
        },
        {
          clave: 'formula',
          titulo: 'Usa la fórmula general',
          relato: 'Resuelve $2x^{2}-5x-3=0$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Discriminante',
              tipo: 'numero',
              enunciado: '¿Cuánto vale $\\Delta=b^{2}-4ac$?',
              etiquetaCampo: 'Discriminante',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Solución mayor',
              tipo: 'numero',
              enunciado: '¿Cuál es la solución mayor?',
              etiquetaCampo: 'Solución mayor',
              decimales: 0,
            },
            {
              clave: 'p3',
              etiqueta: 'Solución menor',
              tipo: 'numero',
              enunciado: '¿Cuál es la solución menor? Usa 1 decimal.',
              etiquetaCampo: 'Solución menor',
              decimales: 1,
            },
          ],
        },
        {
          clave: 'perdida',
          titulo: 'La solución perdida',
          relato: 'Para resolver $x^{2}=5x$, un estudiante divide ambos lados entre $x$ y responde solo $x=5$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué se le escapó?',
              opciones: [
                { clave: 'a', texto: 'La solución $x=0$' },
                { clave: 'b', texto: 'La solución $x=-5$' },
                { clave: 'c', texto: 'Debía responder $x=25$' },
                { clave: 'd', texto: 'Nada: la respuesta está completa' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'aplica',
      etiqueta: 'Aplica',
      subtitulo: '¿Qué solución sirve?',
      retos: [
        {
          clave: 'mural',
          titulo: 'El mural del consultorio (Psicología)',
          relato:
            'Un consultorio pintará un mural de 48 m². Su largo mide 2 m más que su alto. Si $x$ es el alto, $x(x+2)=48$, es decir, $x^{2}+2x-48=0$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Alto',
              tipo: 'numero',
              enunciado: '¿Cuántos metros mide el alto?',
              etiquetaCampo: 'Alto (m)',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Explica',
              tipo: 'opciones',
              enunciado: '¿Por qué se descarta $x=-8$?',
              opciones: [
                { clave: 'a', texto: 'Porque no cumple la ecuación' },
                { clave: 'b', texto: 'Porque es menor que 6' },
                { clave: 'c', texto: 'No se descarta: el largo es 8' },
                { clave: 'd', texto: 'Porque una medida no puede ser negativa' },
              ],
            },
          ],
        },
        {
          clave: 'aforo',
          titulo: 'Dos soluciones positivas',
          relato:
            'Un seminario con $x$ asistentes deja una utilidad (lo que queda después de pagar los gastos) de $30x-0.1x^{2}$ soles. Para ganar $1\\,250$ soles, la ecuación da $x=50$ y $x=250$. La sala tiene un aforo de 100 personas.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuántos asistentes necesita?',
              opciones: [
                { clave: 'a', texto: '50, porque 250 supera el aforo' },
                { clave: 'b', texto: '250, porque más asistentes es mejor' },
                { clave: 'c', texto: '150, el promedio de las dos' },
                { clave: 'd', texto: '50 o 250, da lo mismo' },
              ],
            },
          ],
        },
        {
          clave: 'alquiler',
          titulo: 'Peritaje: la renta de las oficinas',
          jefe: true,
          relato:
            'Un complejo tiene 50 oficinas. A S/ 400 al mes se alquilan todas, y por cada aumento de S/ 20 quedan 2 desocupadas. El dueño quiere ingresar S/ 20 240 al mes, pero el contrato marco prohíbe rentas mayores que S/ 450.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Plantea',
              tipo: 'opciones',
              enunciado: 'Si $x$ es el número de aumentos de 20 soles, ¿qué ecuación es correcta?',
              opciones: [
                { clave: 'a', texto: '$(400+20x)(50+2x)=20\\,240$' },
                { clave: 'b', texto: '$(400+x)(50-x)=20\\,240$' },
                { clave: 'c', texto: '$(400+20x)(50-2x)=20\\,240$' },
                { clave: 'd', texto: '$400\\cdot50+20x-2x=20\\,240$' },
              ],
            },
            {
              clave: 'p2',
              etiqueta: 'Ordena',
              tipo: 'opciones',
              enunciado: '¿Cuál es la ecuación simplificada?',
              opciones: [
                { clave: 'a', texto: '$x^{2}+5x+6=0$' },
                { clave: 'b', texto: '$x^{2}-5x-6=0$' },
                { clave: 'c', texto: '$x^{2}-5x+6=0$' },
              ],
            },
            {
              clave: 'p3',
              etiqueta: 'Menor',
              tipo: 'numero',
              enunciado: '¿Cuál es la solución menor?',
              etiquetaCampo: 'Aumentos',
              decimales: 0,
            },
            {
              clave: 'p4',
              etiqueta: 'Renta',
              tipo: 'numero',
              enunciado: '¿Qué renta corresponde a $x=2$, en soles?',
              etiquetaCampo: 'Renta (S/)',
              decimales: 0,
            },
            {
              clave: 'p5',
              etiqueta: 'Dictamina',
              tipo: 'opciones',
              enunciado: '¿Qué renta recomiendas?',
              opciones: [
                { clave: 'a', texto: 'S/ 460: da el mismo ingreso' },
                { clave: 'b', texto: 'S/ 450: es el máximo permitido' },
                { clave: 'c', texto: 'S/ 440: cumple la meta y el contrato' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
