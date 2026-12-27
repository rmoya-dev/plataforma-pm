import type { Certificacion } from '@pm/engine';

// Escrito a partir de la guía del curso (semana 1). Pendiente de revisión de la responsable.

export const contenido: Certificacion = {
  clave: 'ecuaciones-lineales',
  titulo: 'Ecuaciones lineales',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro de Ecuaciones' },
  ],
  fases: [
    {
      clave: 'plantea',
      etiqueta: 'Comprende',
      subtitulo: 'Del texto a la ecuación',
      retos: [
        {
          clave: 'investigador',
          titulo: 'El pago del investigador',
          relato:
            'Un investigador cobra S/ 500 fijos por preparar un estudio y S/ 60 por cada hora de entrevistas. Trabaja $x$ horas.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué expresión da su pago total?',
              opciones: [
                { clave: 'a', texto: '$560x$' },
                { clave: 'b', texto: '$500+60x$' },
                { clave: 'c', texto: '$500x+60$' },
                { clave: 'd', texto: '$60(500+x)$' },
              ],
            },
          ],
        },
        {
          clave: 'terreno',
          titulo: 'Un terreno en litigio',
          relato:
            'Un terreno rectangular tiene 120 m de largo y 540 m de perímetro. Para inscribirlo hace falta su ancho.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: 'Si $x$ es el ancho, ¿qué ecuación es correcta?',
              opciones: [
                { clave: 'a', texto: '$x+120=540$' },
                { clave: 'b', texto: '$2x+240=540$' },
                { clave: 'c', texto: '$120x=540$' },
                { clave: 'd', texto: '$2x+120=540$' },
              ],
            },
          ],
        },
        {
          clave: 'porcentajes',
          titulo: 'Porcentajes en una multiplicación',
          relato: 'Un servicio cuesta $x$ soles.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'clasificar',
              enunciado: '¿Qué expresión corresponde a cada caso?',
              categorias: [
                { clave: 'sube', texto: '$1.18x$' },
                { clave: 'baja', texto: '$0.80x$' },
                { clave: 'parte', texto: '$0.20x$' },
              ],
              elementos: [
                { clave: 'a', texto: 'El precio después de agregar 18 %' },
                { clave: 'b', texto: 'El precio después de descontar 20 %' },
                { clave: 'c', texto: 'Solo el monto del descuento de 20 %' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'resuelve',
      etiqueta: 'Resuelve',
      subtitulo: 'Deja sola la incógnita',
      retos: [
        {
          clave: 'horas',
          titulo: '¿Cuántas horas trabajó?',
          relato: 'El investigador cobra $500+60x$ soles por $x$ horas de entrevistas. Recibió S/ 1 400.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: '¿Cuántas horas de entrevistas hizo?',
              etiquetaCampo: 'Horas',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'ancho',
          titulo: 'El ancho del terreno',
          relato: 'Resuelve $2x+240=540$, donde $x$ es el ancho en metros.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: '¿Cuántos metros mide el ancho?',
              etiquetaCampo: 'Ancho (m)',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'signo',
          titulo: 'Detecta el error de signo',
          relato: 'Para resolver $5x-8=2x+7$, un estudiante escribe $5x+2x=7+8$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Detecta',
              tipo: 'opciones',
              enunciado: '¿Cuál es el error?',
              opciones: [
                { clave: 'a', texto: '$2x$ debía pasar restando: $5x-2x$' },
                { clave: 'b', texto: '8 debía pasar restando: $7-8$' },
                { clave: 'c', texto: 'Debía multiplicar ambos lados' },
                { clave: 'd', texto: 'No hay error' },
              ],
            },
            {
              clave: 'p2',
              etiqueta: 'Resuelve',
              tipo: 'numero',
              enunciado: '¿Cuánto vale $x$?',
              etiquetaCampo: 'Valor de x',
              decimales: 0,
            },
          ],
        },
      ],
    },
    {
      clave: 'aplica',
      etiqueta: 'Aplica',
      subtitulo: 'Impuestos, precios y peritaje',
      retos: [
        {
          clave: 'factura',
          titulo: 'La factura con impuesto',
          relato:
            'Un recibo por S/ 590 ya incluye el impuesto de 18 %. Un asistente calcula el valor sin impuesto así: $590\\cdot0.82=483.80$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Revisa',
              tipo: 'opciones',
              enunciado: '¿Es correcto el cálculo del asistente?',
              opciones: [
                { clave: 'a', texto: 'Sí: quitar 18 % es quedarse con el 82 % del total' },
                { clave: 'b', texto: 'No: debía restar 18 soles al total' },
                { clave: 'c', texto: 'No: el 18 % se calculó sobre un monto menor que 590' },
                { clave: 'd', texto: 'No: debía multiplicar 590 por 1.18' },
              ],
            },
            {
              clave: 'p2',
              etiqueta: 'Corrige',
              tipo: 'numero',
              enunciado: '¿Cuál es el valor correcto sin impuesto, en soles?',
              etiquetaCampo: 'Valor sin impuesto (S/)',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'margen',
          titulo: '¿Ganancia sobre costo o venta?',
          relato: 'Una librería jurídica compra un formulario a S/ 12 y quiere ganar 20 % del precio de venta.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Plantea',
              tipo: 'opciones',
              enunciado: 'Si $p$ es el precio de venta, ¿qué ecuación es correcta?',
              opciones: [
                { clave: 'a', texto: '$p=12+0.20p$' },
                { clave: 'b', texto: '$p=12+0.20\\cdot12$' },
                { clave: 'c', texto: '$p=12+0.20$' },
                { clave: 'd', texto: '$p=12-0.20p$' },
              ],
            },
            {
              clave: 'p2',
              etiqueta: 'Resuelve',
              tipo: 'numero',
              enunciado: '¿A cuánto debe venderlo, en soles?',
              etiquetaCampo: 'Precio de venta (S/)',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'peritaje',
          titulo: 'Peritaje: ¿cuánto vale el equipo?',
          jefe: true,
          relato:
            'En una liquidación de bienes se discute el valor de unos equipos. Costaron S/ 12 500 y su vida útil es de 10 años. Pierden el mismo valor cada año. Ya pasaron 6 años y una parte dice que valen S/ 6 250.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Pérdida anual',
              tipo: 'numero',
              enunciado: '¿Cuántos soles pierden de valor cada año?',
              etiquetaCampo: 'Pérdida por año (S/)',
              decimales: 0,
            },
            {
              clave: 'expresion',
              etiqueta: 'Escribe la expresión',
              tipo: 'opciones',
              enunciado: '¿Qué expresión da su valor después de $t$ años?',
              opciones: [
                { clave: 'a', texto: '$12\\,500+1\\,250t$' },
                { clave: 'b', texto: '$1\\,250t$' },
                { clave: 'c', texto: '$12\\,500-1\\,250t$' },
                { clave: 'd', texto: '$11\\,250t$' },
              ],
            },
            {
              clave: 'p2',
              etiqueta: 'Valor de hoy',
              tipo: 'numero',
              enunciado: '¿Cuánto valen después de 6 años, en soles?',
              etiquetaCampo: 'Valor actual (S/)',
              decimales: 0,
            },
            {
              clave: 'p3',
              etiqueta: 'Proyecta',
              tipo: 'numero',
              enunciado: '¿Al término de cuántos años valdrán 2 500 soles?',
              etiquetaCampo: 'Años',
              decimales: 0,
            },
            {
              clave: 'p4',
              etiqueta: 'Dictamina',
              tipo: 'opciones',
              enunciado: '¿Qué valor recomiendas para la liquidación?',
              opciones: [
                { clave: 'a', texto: 'S/ 5 000: descuenta los 6 años de uso' },
                { clave: 'b', texto: 'S/ 6 250: es la mitad del precio' },
                { clave: 'c', texto: 'S/ 12 500: es lo que costaron' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
