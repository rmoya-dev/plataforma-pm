import type { Certificacion } from '@pm/engine';

// Abreviado de legacy/certificaciones-html/periodo-tiempo (fuente en legacy/fuente-tiempo).

export const contenido: Certificacion = {
  clave: 'interes-periodo-tiempo',
  titulo: 'Interés compuesto: periodo de tiempo',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro del Tiempo' },
  ],
  fases: [
    {
      clave: 'despeja',
      etiqueta: 'Despeja',
      subtitulo: 'El tiempo está en el exponente',
      retos: [
        {
          clave: 'aurelio',
          titulo: 'El ahorro de don Aurelio',
          relato:
            'Don Aurelio tiene S/ 10 000 y quiere llegar a S/ 15 000. Con una tasa de 5 % anual, la ecuación es $(1.05)^{t}=1.5$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Por qué no se despeja $t$ con una resta o una división?',
              opciones: [
                { clave: 'a', texto: 'Porque falta conocer el capital' },
                { clave: 'b', texto: 'Porque la tasa es muy pequeña' },
                { clave: 'c', texto: 'Porque $t$ está en el exponente y hace falta el logaritmo' },
                { clave: 'd', texto: 'Sí se puede: basta dividir $1.5$ entre $1.05$' },
              ],
            },
          ],
        },
        {
          clave: 'asistente',
          titulo: '¿Qué error cometió el asistente? (Derecho)',
          relato:
            'Un estudio jurídico debe hallar $\\ln\\left(\\dfrac{30\\,000}{25\\,000}\\right)$. Su asistente escribe $\\dfrac{\\ln(30\\,000)}{\\ln(25\\,000)}\\approx1.0180$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cómo se corrige?',
              opciones: [
                { clave: 'a', texto: 'Multiplicar los dos logaritmos' },
                { clave: 'b', texto: 'Usar $\\log$ en lugar de $\\ln$' },
                { clave: 'c', texto: 'No hay error' },
                { clave: 'd', texto: 'Dividir primero y aplicar $\\ln$ una sola vez: $\\ln(1.2)\\approx0.1823$' },
              ],
            },
          ],
        },
        {
          clave: 'duplicar',
          titulo: '¿Cuándo se duplica?',
          relato:
            'Una consultora psicológica deposita S/ 1 000 al 4 % anual, con capitalización anual. Quiere saber cuándo tendrá S/ 2 000.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: 'Calcula el tiempo en años, con 2 decimales.',
              etiquetaCampo: 'Años',
              decimales: 2,
            },
          ],
        },
      ],
    },
    {
      clave: 'calcula',
      etiqueta: 'Calcula',
      subtitulo: 'Metas, trimestres y años',
      retos: [
        {
          clave: 'capital',
          titulo: '¿El que tiene más duplica antes?',
          relato: 'Manuel invierte S/ 500 y Rosa S/ 50 000, ambos al 3.25 % anual con capitalización anual.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Quién duplica primero su dinero?',
              opciones: [
                { clave: 'a', texto: 'Rosa, porque invirtió más' },
                { clave: 'b', texto: 'Los dos tardan lo mismo' },
                { clave: 'c', texto: 'Manuel, porque su meta es menor' },
                { clave: 'd', texto: 'Ninguno lo duplicará' },
              ],
            },
          ],
        },
        {
          clave: 'maria',
          titulo: 'La meta de María',
          relato:
            'María tiene S/ 8 000 y quiere llegar a S/ 12 000. Su tasa es 6.35 % anual con capitalización trimestral.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Trimestres',
              tipo: 'numero',
              enunciado: '¿Cuántos trimestres necesita? Usa 2 decimales.',
              etiquetaCampo: 'Trimestres',
              decimales: 2,
            },
            {
              clave: 'p2',
              etiqueta: 'Años',
              tipo: 'numero',
              enunciado: '¿Cuántos años son? Usa 2 decimales.',
              etiquetaCampo: 'Años',
              decimales: 2,
            },
          ],
        },
        {
          clave: 'detector',
          titulo: 'Detector de promesas (Derecho del consumidor)',
          relato: 'Revisas tres volantes que ofrecen multiplicar el dinero.',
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
                { clave: 'uno', texto: '«Con 6 % anual, tu dinero se duplica en 12 años»' },
                { clave: 'dos', texto: '«Con 8 % anual, tu dinero se triplica en 10 años»' },
                { clave: 'tres', texto: '«Con 24 % anual, capitalizable cada mes, tu dinero se duplica en 3 años»' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'aplica',
      etiqueta: 'Aplica',
      subtitulo: '¿Quién llega primero?',
      retos: [
        {
          clave: 'interes-triple',
          titulo: 'Una frase con trampa',
          relato: 'Un cliente pregunta: «¿Cuánto falta para que el interés ganado sea el triple de lo que deposité?».',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué valor de $\\dfrac{M}{C}$ usas?',
              opciones: [
                { clave: 'a', texto: '3: el triple' },
                { clave: 'b', texto: '2: el doble' },
                { clave: 'c', texto: '4: el capital más tres veces el capital' },
                { clave: 'd', texto: '$\\dfrac{1}{3}$: la tercera parte' },
              ],
            },
          ],
        },
        {
          clave: 'edad',
          titulo: 'Empezar antes',
          relato:
            'Dos amigas invierten la misma cantidad a la misma tasa y sin retirar nada. Una empieza a los 25 años y la otra a los 35. Ambas revisan su cuenta a los 60.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué ocurre?',
              opciones: [
                { clave: 'a', texto: 'Tienen lo mismo: invirtieron igual' },
                { clave: 'b', texto: 'La que empezó a los 25 tiene más: su dinero creció 10 años más' },
                { clave: 'c', texto: 'La que empezó a los 35 tiene más' },
                { clave: 'd', texto: 'No se puede comparar sin conocer el capital' },
              ],
            },
          ],
        },
        {
          clave: 'consignacion',
          titulo: 'Dictamen: la reparación civil',
          jefe: true,
          relato:
            'Una abogada debe consignar S/ 60 000 y necesita llegar a S/ 90 000 lo antes posible para pagar una reparación civil. Tres entidades responden.',
          tabla: {
            encabezado: 'Entidad',
            columnas: ['Tasa anual', 'Capitaliza'],
            filas: [
              { encabezado: 'Caja Andina', valores: ['5.4 %', 'Cada año'] },
              { encabezado: 'Cooperativa Sol', valores: ['5.35 %', 'Cada mes'] },
              { encabezado: 'Banco Nuevo', valores: ['5.3 %', 'Cada semestre'] },
            ],
          },
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Caja Andina',
              tipo: 'numero',
              enunciado: '¿Cuántos años tarda? Usa 2 decimales.',
              etiquetaCampo: 'Años',
              decimales: 2,
            },
            {
              clave: 'p2',
              etiqueta: 'Cooperativa Sol',
              tipo: 'numero',
              enunciado: '¿Cuántos años tarda? Usa 2 decimales.',
              etiquetaCampo: 'Años',
              decimales: 2,
            },
            {
              clave: 'p3',
              etiqueta: 'Banco Nuevo',
              tipo: 'numero',
              enunciado: '¿Cuántos años tarda? Usa 2 decimales.',
              etiquetaCampo: 'Años',
              decimales: 2,
            },
            {
              clave: 'p4',
              etiqueta: 'Dictamina',
              tipo: 'opciones',
              enunciado: '¿Qué entidad recomiendas?',
              opciones: [
                { clave: 'a', texto: 'La Caja Andina: tiene la tasa más alta' },
                { clave: 'b', texto: 'La Cooperativa Sol: llega antes a la meta' },
                { clave: 'c', texto: 'El Banco Nuevo: capitaliza cada semestre' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
