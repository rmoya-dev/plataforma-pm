import type { Certificacion } from '@pm/engine';

// Abreviado de legacy/certificaciones-html/interes-compuesto-sites.html.

export const contenido: Certificacion = {
  clave: 'interes-compuesto',
  titulo: 'Interés compuesto',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro del Interés' },
  ],
  fases: [
    {
      clave: 'descubre',
      etiqueta: 'Comprende',
      subtitulo: 'Interés sobre interés',
      retos: [
        {
          clave: 'segundo-anio',
          titulo: '¿Sobre qué se calcula el interés?',
          relato:
            'Depositas S/ 1 000 al 2 % anual y los intereses se capitalizan cada año. Al final del primer año tienes S/ 1 020.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Sobre qué monto se calcula el interés del segundo año?',
              opciones: [
                { clave: 'a', texto: 'Sobre S/ 1 020: el capital más el interés ganado' },
                { clave: 'b', texto: 'Sobre S/ 1 000: el capital depositado al inicio' },
                { clave: 'c', texto: 'Sobre S/ 20: solo el interés' },
              ],
            },
          ],
        },
        {
          clave: 'tabla',
          titulo: 'Lee el estado de cuenta',
          relato: 'Una cuenta de ahorro muestra estos montos al final de cada año:',
          tabla: {
            encabezado: 'Año',
            columnas: ['0', '1', '2', '3'],
            filas: [{ encabezado: 'Monto (S/)', valores: ['1 000', '1 060', '1 123.60', '1 191.02'] }],
          },
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué tipo de interés es y cuál es su tasa?',
              opciones: [
                { clave: 'a', texto: 'Simple, al 6 % anual' },
                { clave: 'b', texto: 'Compuesto, al 60 % anual' },
                { clave: 'c', texto: 'Simple, al 1.06 % anual' },
                { clave: 'd', texto: 'Compuesto, al 6 % anual' },
              ],
            },
          ],
        },
        {
          clave: 'diferencia',
          titulo: 'La reserva del estudio jurídico (Derecho)',
          relato: 'Un estudio guarda S/ 1 000 al 6 % anual durante 10 años. Con interés simple tendría S/ 1 600.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: '¿Cuántos soles más gana si el interés es compuesto y capitaliza cada año? Usa 2 decimales.',
              etiquetaCampo: 'Diferencia (S/)',
              decimales: 2,
            },
          ],
        },
      ],
    },
    {
      clave: 'calcula',
      etiqueta: 'Calcula',
      subtitulo: 'La fórmula y sus partes',
      retos: [
        {
          clave: 'frecuencias',
          titulo: '¿Cada cuánto capitaliza?',
          relato: 'El número $n$ cuenta cuántas veces al año se suman los intereses al capital.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'clasificar',
              enunciado: 'Relaciona cada caso con su $n$.',
              categorias: [
                { clave: 'dos', texto: '$n=2$' },
                { clave: 'cuatro', texto: '$n=4$' },
                { clave: 'doce', texto: '$n=12$' },
              ],
              elementos: [
                { clave: 'mes', texto: 'Un fondo que capitaliza cada mes' },
                { clave: 'trimestre', texto: 'Una caja con capitalización trimestral' },
                { clave: 'semestre', texto: 'Un banco que capitaliza cada 6 meses' },
                { clave: 'tres-meses', texto: 'Una cooperativa que capitaliza cada 3 meses' },
              ],
            },
          ],
        },
        {
          clave: 'investigacion',
          titulo: 'Mientras llegan los permisos (Psicología)',
          relato:
            'Un equipo recibe S/ 25 000 para un estudio de salud mental, pero los permisos tardan 3 años. El banco paga 5.5 % anual con capitalización trimestral.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Exponente',
              tipo: 'numero',
              enunciado: '¿Cuántas capitalizaciones habrá en total, $n\\cdot t$?',
              etiquetaCampo: 'Capitalizaciones',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Monto',
              tipo: 'numero',
              enunciado: 'Calcula el monto al cabo de los 3 años, con 2 decimales.',
              etiquetaCampo: 'Monto (S/)',
              decimales: 2,
            },
            {
              clave: 'p3',
              etiqueta: 'Interés',
              tipo: 'numero',
              enunciado: '¿Cuánto fue el interés ganado, con 2 decimales?',
              etiquetaCampo: 'Interés (S/)',
              decimales: 2,
            },
          ],
        },
        {
          clave: 'valor-presente',
          titulo: '¿Cuánto depositar hoy? (Psicología)',
          relato:
            'Una clínica necesitará S/ 45 000 dentro de 5 años para renovar sus equipos de evaluación. El banco paga 7.2 % anual con capitalización mensual.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: '¿Cuánto debe depositar hoy? Usa 2 decimales.',
              etiquetaCampo: 'Depósito de hoy (S/)',
              decimales: 2,
            },
          ],
        },
      ],
    },
    {
      clave: 'aplica',
      etiqueta: 'Aplica',
      subtitulo: 'Compara ofertas y dictamina',
      retos: [
        {
          clave: 'practicante',
          titulo: 'Detecta el error del practicante',
          relato:
            'Un banco paga $6\\,\\%$ anual con capitalización semestral. Para 10 años, un practicante escribe $M=40\\,000\\,(1.06)^{20}$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué debe corregir?',
              opciones: [
                { clave: 'a', texto: 'El exponente: debe ser $10$' },
                { clave: 'b', texto: 'La base: debe ser $1+\\dfrac{0.06}{2}=1.03$' },
                { clave: 'c', texto: 'La base: debe ser $1.12$' },
                { clave: 'd', texto: 'Nada: la fórmula es correcta' },
              ],
            },
          ],
        },
        {
          clave: 'dos-bancos',
          titulo: '¿Qué banco conviene? (Derecho)',
          relato:
            'Un estudio jurídico reservará S/ 40 000 durante 10 años. El Banco A paga 6 % anual y capitaliza una vez al año. El Banco B también paga 6 %, pero capitaliza cada semestre y termina con S/ 72 244.45.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Calcula',
              tipo: 'numero',
              enunciado: 'Calcula el monto del Banco A, con 2 decimales.',
              etiquetaCampo: 'Monto del Banco A (S/)',
              decimales: 2,
            },
            {
              clave: 'p2',
              etiqueta: 'Decide',
              tipo: 'opciones',
              enunciado: '¿Qué le recomiendas al estudio?',
              opciones: [
                { clave: 'a', texto: 'El Banco B: rinde S/ 610.54 más con la misma tasa' },
                { clave: 'b', texto: 'Cualquiera: los dos pagan 6 %' },
                { clave: 'c', texto: 'El Banco A: capitaliza menos veces y es más seguro' },
              ],
            },
          ],
        },
        {
          clave: 'defensoria',
          titulo: 'Dictamen: el fondo de la Defensoría',
          jefe: true,
          relato:
            'La Defensoría invertirá S/ 150 000 durante 8 años para un programa de asistencia legal y psicológica. Recibe tres ofertas y te pide un dictamen.',
          tabla: {
            encabezado: 'Oferta',
            columnas: ['Tasa anual', 'Capitaliza'],
            filas: [
              { encabezado: 'Banco Diario', valores: ['4.5 %', 'Cada día ($n=360$)'] },
              { encabezado: 'Banco Anual', valores: ['4.6 %', 'Cada año'] },
              { encabezado: 'Banco Trimestral', valores: ['4.55 %', 'Cada trimestre'] },
            ],
          },
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Banco Diario',
              tipo: 'numero',
              enunciado: 'Calcula el monto del Banco Diario, con 2 decimales.',
              etiquetaCampo: 'Monto (S/)',
              decimales: 2,
            },
            {
              clave: 'p2',
              etiqueta: 'Banco Anual',
              tipo: 'numero',
              enunciado: 'Calcula el monto del Banco Anual, con 2 decimales.',
              etiquetaCampo: 'Monto (S/)',
              decimales: 2,
            },
            {
              clave: 'p3',
              etiqueta: 'Banco Trimestral',
              tipo: 'numero',
              enunciado: 'Calcula el monto del Banco Trimestral, con 2 decimales.',
              etiquetaCampo: 'Monto (S/)',
              decimales: 2,
            },
            {
              clave: 'p4',
              etiqueta: 'Dictamina',
              tipo: 'opciones',
              enunciado: '¿Qué oferta recomiendas?',
              opciones: [
                { clave: 'a', texto: 'El Banco Trimestral: termina con el mayor monto' },
                { clave: 'b', texto: 'El Banco Diario: capitaliza todos los días' },
                { clave: 'c', texto: 'El Banco Anual: tiene la tasa más alta' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
