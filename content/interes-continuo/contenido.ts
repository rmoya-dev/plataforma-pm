import type { Certificacion } from '@pm/engine';

// Abreviado de legacy/certificaciones-html/interes-continuo-sites.html.

export const contenido: Certificacion = {
  clave: 'interes-continuo',
  titulo: 'Interés compuesto continuo',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro del Continuo' },
  ],
  fases: [
    {
      clave: 'descubre',
      etiqueta: 'Descubre',
      subtitulo: 'El techo de la capitalización',
      retos: [
        {
          clave: 'tabla-n',
          titulo: '¿Hacia dónde van los montos?',
          relato:
            'Una cooperativa compara qué pasa con S/ 1 000 al 8 % anual durante 3 años si capitaliza cada vez más seguido:',
          tabla: {
            encabezado: 'Capitaliza',
            columnas: ['Monto (S/)'],
            filas: [
              { encabezado: 'Cada año', valores: ['1 259.71'] },
              { encabezado: 'Cada semestre', valores: ['1 265.32'] },
              { encabezado: 'Cada trimestre', valores: ['1 268.24'] },
              { encabezado: 'Cada mes', valores: ['1 270.24'] },
              { encabezado: 'Cada día', valores: ['1 271.22'] },
            ],
          },
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué ocurre con el monto al capitalizar más veces?',
              opciones: [
                { clave: 'a', texto: 'Sube, pero cada vez menos' },
                { clave: 'b', texto: 'Sube siempre lo mismo' },
                { clave: 'c', texto: 'Sube sin límite' },
                { clave: 'd', texto: 'Baja' },
              ],
            },
          ],
        },
        {
          clave: 'techo',
          titulo: 'Calcula el techo',
          relato: 'Con los mismos datos (S/ 1 000, 8 % anual, 3 años), el techo es $M=1\\,000\\,e^{0.08\\cdot3}$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: 'Calcula ese monto máximo, con 2 decimales.',
              etiquetaCampo: 'Monto máximo (S/)',
              decimales: 2,
            },
          ],
        },
        {
          clave: 'publicidad',
          titulo: 'Una promesa sospechosa (Derecho)',
          relato:
            'Una financiera anuncia: «Con nuestra capitalización continua, su dinero crecerá sin límite». Un cliente te pide asesoría antes de firmar.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué le dices?',
              opciones: [
                { clave: 'a', texto: 'Es cierta: continuo significa infinito' },
                { clave: 'b', texto: 'Da igual: continuo y anual rinden lo mismo' },
                { clave: 'c', texto: 'Es engañosa: con una tasa y un plazo dados, el máximo es $C\\,e^{r\\,t}$' },
                { clave: 'd', texto: 'Que firme: la tasa no importa' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'calcula',
      etiqueta: 'Calcula',
      subtitulo: 'Avanza y retrocede',
      retos: [
        {
          clave: 'reparacion',
          titulo: 'El fondo de reparación (Derecho)',
          relato:
            'Un juzgado ordena depositar S/ 20 000 de una reparación civil al 4 % anual, capitalizado continuamente, durante 3 años.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Monto',
              tipo: 'numero',
              enunciado: 'Calcula el monto final, con 2 decimales.',
              etiquetaCampo: 'Monto (S/)',
              decimales: 2,
            },
            {
              clave: 'p2',
              etiqueta: 'Interés',
              tipo: 'numero',
              enunciado: '¿Cuánto fue el interés ganado, con 2 decimales?',
              etiquetaCampo: 'Interés (S/)',
              decimales: 2,
            },
          ],
        },
        {
          clave: 'maestria',
          titulo: 'La maestría de Valeria (Psicología)',
          relato:
            'Valeria necesita S/ 5 000 dentro de 3 años para su maestría. Su banco paga 6.13 % anual, capitalizado continuamente.',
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
        {
          clave: 'mariana',
          titulo: 'Mariana desconfía',
          relato:
            'Mariana necesita S/ 3 000 dentro de 3 años, con una tasa de 5.15 % continua. Su compañero calcula $3\\,000\\,e^{0.1545}\\approx3\\,501$ y le dice: «deposita S/ 3 501».',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Detecta',
              tipo: 'opciones',
              enunciado: '¿Por qué el resultado no tiene sentido?',
              opciones: [
                { clave: 'a', texto: 'Porque la tasa debía ser 51.5 %' },
                { clave: 'b', texto: 'Porque faltó sumar el interés' },
                { clave: 'c', texto: 'Porque el depósito de hoy no puede ser mayor que la meta' },
                { clave: 'd', texto: 'Sí tiene sentido' },
              ],
            },
            {
              clave: 'p2',
              etiqueta: 'Corrige',
              tipo: 'numero',
              enunciado: 'Calcula el depósito correcto, con 2 decimales.',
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
      subtitulo: 'Detecta promesas y dictamina',
      retos: [
        {
          clave: 'detector',
          titulo: 'Detector de promesas (Derecho del consumidor)',
          relato: 'Revisas tres anuncios. Todos dicen que capitalizan continuamente.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'clasificar',
              enunciado: '¿Cada promesa es posible o exagerada?',
              categorias: [
                { clave: 'posible', texto: 'Posible' },
                { clave: 'exagerada', texto: 'Exagerada' },
              ],
              elementos: [
                { clave: 'uno', texto: '«Con 6 % anual, S/ 1 000 se convierten en S/ 2 000 en 5 años»' },
                { clave: 'dos', texto: '«Con 5 % anual, S/ 1 000 se convierten en S/ 1 100 en 2 años»' },
                { clave: 'tres', texto: '«Con 10 % anual, S/ 1 000 se convierten en S/ 1 300 en 1 año»' },
              ],
            },
          ],
        },
        {
          clave: 'tea',
          titulo: '¿Qué banco rinde más?',
          relato:
            'Un centro de atención familiar tiene S/ 50 000. El Banco Delta paga 6 % capitalizado continuamente. El Banco Eco paga 6.15 % y capitaliza una vez al año.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'TEA',
              tipo: 'numero',
              enunciado: 'Calcula la tasa efectiva anual del Banco Delta, en porcentaje y con 2 decimales.',
              etiquetaCampo: 'TEA (%)',
              decimales: 2,
            },
            {
              clave: 'p2',
              etiqueta: 'Compara',
              tipo: 'opciones',
              enunciado: '¿Qué banco rinde más?',
              opciones: [
                { clave: 'a', texto: 'El Banco Eco: 6.15 es mayor que 6' },
                { clave: 'b', texto: 'El Banco Delta, por poco' },
                { clave: 'c', texto: 'Rinden lo mismo' },
              ],
            },
          ],
        },
        {
          clave: 'defensoria',
          titulo: 'Dictamen: ¿el continuo siempre gana?',
          jefe: true,
          relato:
            'La Defensoría invertirá S/ 150 000 durante 8 años. Un asesor afirma: «el Banco Continuo gana siempre, porque capitaliza al máximo». Tu dictamen lo comprueba.',
          tabla: {
            encabezado: 'Oferta',
            columnas: ['Tasa anual', 'Capitaliza'],
            filas: [
              { encabezado: 'Banco Continuo', valores: ['4.55 %', 'Continuamente'] },
              { encabezado: 'Banco Anual', valores: ['4.7 %', 'Cada año'] },
            ],
          },
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Exponente',
              tipo: 'numero',
              enunciado: 'En el Banco Continuo, ¿cuánto vale el exponente $r\\cdot t$? Usa 3 decimales.',
              etiquetaCampo: 'Exponente',
              decimales: 3,
            },
            {
              clave: 'p2',
              etiqueta: 'Banco Continuo',
              tipo: 'numero',
              enunciado: 'Calcula su monto final, con 2 decimales.',
              etiquetaCampo: 'Monto (S/)',
              decimales: 2,
            },
            {
              clave: 'p3',
              etiqueta: 'Banco Anual',
              tipo: 'numero',
              enunciado: 'Calcula su monto final, con 2 decimales.',
              etiquetaCampo: 'Monto (S/)',
              decimales: 2,
            },
            {
              clave: 'p4',
              etiqueta: 'Dictamina',
              tipo: 'opciones',
              enunciado: '¿Qué recomiendas?',
              opciones: [
                { clave: 'a', texto: 'El Banco Continuo: el continuo siempre gana' },
                { clave: 'b', texto: 'Cualquiera: rinden lo mismo' },
                { clave: 'c', texto: 'El Banco Anual: su tasa más alta le da el mayor monto' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
