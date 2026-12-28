import type { Certificacion } from '@pm/engine';

// Abreviado de legacy/certificaciones-html/crecimiento-poblacional-sites.html.

export const contenido: Certificacion = {
  clave: 'crecimiento-poblacional',
  titulo: 'Crecimiento poblacional',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro de Poblaciones' },
  ],
  fases: [
    {
      clave: 'explora',
      etiqueta: 'Comprende',
      subtitulo: '¿Cuál es la base?',
      retos: [
        {
          clave: 'ciudad',
          titulo: 'Una ciudad que crece (Derecho urbanístico)',
          relato:
            'Un municipio tiene $10\\,000$ habitantes y crece $2\\,\\%$ cada año. Una asesora legal debe proyectar la demanda de agua, salud y colegios.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué modelo describe la población después de $x$ años?',
              opciones: [
                { clave: 'a', texto: '$P(x)=10\\,000\\,(1.02)^{x}$' },
                { clave: 'b', texto: '$P(x)=10\\,000\\cdot2^{x}$' },
                { clave: 'c', texto: '$P(x)=10\\,000\\,(0.02)^{x}$' },
                { clave: 'd', texto: '$P(x)=10\\,000+0.02x$' },
              ],
            },
          ],
        },
        {
          clave: 'comunidad',
          titulo: 'Una comunidad que pierde población (Consulta previa)',
          relato:
            'Una comunidad altoandina de $2\\,800$ personas pierde $3\\,\\%$ de su población cada año por migración.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué base usa el modelo $N(x)=2\\,800\\cdot b^{x}$?',
              opciones: [
                { clave: 'a', texto: '$b=0.97$' },
                { clave: 'b', texto: '$b=1.03$' },
                { clave: 'c', texto: '$b=0.03$' },
                { clave: 'd', texto: '$b=3$' },
              ],
            },
          ],
        },
        {
          clave: 'cultivo',
          titulo: 'Un cultivo de laboratorio forense',
          relato: 'Un laboratorio cuenta las bacterias de una muestra cada 10 horas. Estos son los registros:',
          tabla: {
            encabezado: 'Horas',
            columnas: ['0', '10', '20', '30'],
            filas: [{ encabezado: 'Bacterias', valores: ['500', '784', '1 230', '1 929'] }],
          },
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué patrón sigue el crecimiento?',
              opciones: [
                { clave: 'a', texto: 'Se multiplica casi por el mismo factor cada 10 horas' },
                { clave: 'b', texto: 'Aumenta la misma cantidad cada 10 horas' },
                { clave: 'c', texto: 'Crece y se frena en un tope' },
                { clave: 'd', texto: 'Decrece poco a poco' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'calcula',
      etiqueta: 'Calcula',
      subtitulo: 'Avanza y retrocede en el tiempo',
      retos: [
        {
          clave: 'tres-anios',
          titulo: 'La ciudad dentro de 3 años',
          relato: 'La población de la ciudad sigue el modelo $P(x)=10\\,000\\,(1.02)^{x}$, con $x$ en años.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: 'Calcula la población dentro de 3 años, sin decimales.',
              etiquetaCampo: 'Habitantes',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'app',
          titulo: '¿Con cuántos usuarios empezó? (Psicología)',
          relato:
            'Una app de apoyo emocional creció $25\\,\\%$ cada año. Hoy, 10 años después de su lanzamiento, tiene $1\\,200$ usuarios: $N_0\\cdot1.25^{10}=1\\,200$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: '¿Cuántos usuarios tenía al lanzarse? Redondea a un número entero.',
              etiquetaCampo: 'Usuarios al inicio',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'trimestres',
          titulo: 'Detecta el error del asistente',
          relato:
            'Otra app tiene $1\\,200$ usuarios y crece $25\\,\\%$ por trimestre. Un asistente calcula los usuarios dentro de 2 años así: $1\\,200\\cdot1.25^{2}=1\\,875$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuál fue el error?',
              opciones: [
                { clave: 'a', texto: 'El exponente debía contar trimestres, no años' },
                { clave: 'b', texto: 'La base debía ser 25, en lugar de 1.25' },
                { clave: 'c', texto: 'Debía sumar 50 %: 25 % por cada año' },
                { clave: 'd', texto: 'No hay error: 2 años, exponente 2' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'aplica',
      etiqueta: 'Aplica',
      subtitulo: 'Topes y peritaje final',
      retos: [
        {
          clave: 'patrones',
          titulo: '¿Qué patrón sigue cada caso?',
          relato: 'Un buen perito reconoce el patrón antes de calcular.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'clasificar',
              enunciado: 'Clasifica cada situación.',
              categorias: [
                { clave: 'crece', texto: 'Crece sin tope' },
                { clave: 'decae', texto: 'Decae' },
                { clave: 'tope', texto: 'Tiene tope' },
              ],
              elementos: [
                { clave: 'ratones', texto: 'Los ratones de una isla: $12$, $24$, $48$, $96$…' },
                { clave: 'peces', texto: 'Los peces de una represa: $8\\,043$, $9\\,434$, $9\\,854$, $9\\,964$…' },
                { clave: 'pacientes', texto: 'Los pacientes de un programa: $1\\,000$, $900$, $810$, $729$…' },
                { clave: 'usuarios', texto: 'Los usuarios de una app: $N(x)=1\\,200\\,(1.25)^{x}$' },
              ],
            },
          ],
        },
        {
          clave: 'treinta-y-tres',
          titulo: '¿Se quedará sin habitantes?',
          relato:
            'La comunidad de $2\\,800$ personas pierde $3\\,\\%$ cada año. Un asesor concluye: «como $100\\div3\\approx33$, en 33 años no quedará nadie».',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Es correcta su conclusión?',
              opciones: [
                { clave: 'a', texto: 'No: cada año el 3 % sale de una cantidad menor' },
                { clave: 'b', texto: 'Sí: pierde 3 % por cada año' },
                { clave: 'c', texto: 'Sí, pero solo si la población inicial es de 100' },
                { clave: 'd', texto: 'No: la población crecerá' },
              ],
            },
          ],
        },
        {
          clave: 'represa',
          titulo: 'Peritaje: ¿cumplió la empresa?',
          jefe: true,
          relato:
            'El contrato de una represa piscícola exige llegar a $9\\,000$ peces en el quinto año o pagar una penalidad. La empresa asegura que cumplió. El modelo de la consultora es $P(x)=\\dfrac{10\\,000}{1+4e^{-0.7x}}$, con $x$ en años. Tu peritaje decide.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Lee',
              tipo: 'opciones',
              enunciado: '¿Qué patrón sigue este modelo?',
              opciones: [
                { clave: 'a', texto: 'Crece cada vez más, sin límite' },
                { clave: 'b', texto: 'Crece y se estabiliza en un tope' },
                { clave: 'c', texto: 'Decae poco a poco hacia cero' },
              ],
            },
            {
              clave: 'p2',
              etiqueta: 'Evalúa',
              tipo: 'numero',
              enunciado: 'Calcula cuántos peces hay en el año 5, sin decimales.',
              etiquetaCampo: 'Peces en el año 5',
              decimales: 0,
            },
            {
              clave: 'p3',
              etiqueta: 'Interpreta',
              tipo: 'opciones',
              enunciado: '¿Qué dice el modelo sobre la exigencia del contrato?',
              opciones: [
                { clave: 'a', texto: 'No llegó a $9\\,000$, aunque le faltó muy poco' },
                { clave: 'b', texto: 'Cumplió: superó los $10\\,000$ peces' },
                { clave: 'c', texto: 'Cumplió: llegó exactamente a $9\\,000$' },
              ],
            },
            {
              clave: 'p4',
              etiqueta: 'Proyecta',
              tipo: 'numero',
              enunciado: '¿A qué número de peces se acerca la represa con el paso de los años?',
              etiquetaCampo: 'Peces a largo plazo',
              decimales: 0,
            },
          ],
        },
      ],
    },
  ],
};
