import type { Certificacion } from '@pm/engine';

// Escrito a partir de la guía del curso (semana 15). Pendiente de revisión de la responsable.

export const contenido: Certificacion = {
  clave: 'poblacion-tiempo',
  titulo: 'Crecimiento poblacional: cálculo del tiempo',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro de la Proyección' },
  ],
  fases: [
    {
      clave: 'plantea',
      etiqueta: 'Plantea',
      subtitulo: 'De la pregunta a la ecuación',
      retos: [
        {
          clave: 'ecuacion',
          titulo: 'Escribe la ecuación',
          relato:
            'Una plaga de ratones sigue el modelo $N(x)=12\\cdot2^{x}$, con $x$ en años. El municipio quiere saber cuándo habrá 1 200 ratones.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué ecuación debe resolver?',
              opciones: [
                { clave: 'a', texto: '$x=12\\cdot2^{1\\,200}$' },
                { clave: 'b', texto: '$1\\,200\\cdot2^{x}=12$' },
                { clave: 'c', texto: '$12\\cdot2^{x}=1\\,200$' },
                { clave: 'd', texto: '$24^{x}=1\\,200$' },
              ],
            },
          ],
        },
        {
          clave: 'aisla',
          titulo: 'Deja sola la potencia',
          relato: 'Continúa con $12\\cdot2^{x}=1\\,200$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Aísla',
              tipo: 'numero',
              enunciado: '¿Cuánto vale $2^{x}$?',
              etiquetaCampo: 'Valor de la potencia',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Despeja',
              tipo: 'numero',
              enunciado: '¿En cuántos años habrá 1 200 ratones? Usa 2 decimales.',
              etiquetaCampo: 'Años',
              decimales: 2,
            },
          ],
        },
        {
          clave: 'entre',
          titulo: 'Estima antes de calcular',
          relato:
            'Un laboratorio forense cultiva 15 bacterias que se duplican cada hora: $N(x)=15\\cdot2^{x}$. Necesita saber cuándo habrá 2 000.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: 'Sin despejar, ¿entre qué horas ocurre?',
              opciones: [
                { clave: 'a', texto: 'Entre la hora 3 y la hora 4' },
                { clave: 'b', texto: 'Entre la hora 7 y la hora 8' },
                { clave: 'c', texto: 'Entre la hora 13 y la hora 14' },
                { clave: 'd', texto: 'Entre la hora 100 y la hora 200' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'calcula',
      etiqueta: 'Calcula',
      subtitulo: 'Poblaciones que bajan y base e',
      retos: [
        {
          clave: 'comunidad',
          titulo: 'La comunidad que se reduce (Derecho)',
          relato:
            'Una comunidad de $2\\,800$ personas pierde $3\\,\\%$ cada año: $N(x)=2\\,800\\,(0.97)^{x}$. Un programa de apoyo se activa cuando baja a $2\\,000$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: '¿En cuántos años se activará? Usa 2 decimales.',
              etiquetaCampo: 'Años',
              decimales: 2,
            },
          ],
        },
        {
          clave: 'signo',
          titulo: 'Un tiempo negativo',
          relato:
            'Con el mismo modelo, un practicante calcula $x=\\dfrac{\\ln\\left(\\frac{2\\,800}{2\\,000}\\right)}{\\ln(0.97)}\\approx-11.05$ y concluye que «ocurrirá en 11.05 años negativos».',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuál fue su error?',
              opciones: [
                { clave: 'a', texto: 'Debía usar base 1.03' },
                { clave: 'b', texto: 'Invirtió la división: va la cantidad final entre la inicial' },
                { clave: 'c', texto: 'Debía multiplicar los logaritmos' },
                { clave: 'd', texto: 'No hay error: el tiempo puede ser negativo en el futuro' },
              ],
            },
          ],
        },
        {
          clave: 'base-e',
          titulo: 'Usuarios de una línea de apoyo (Psicología)',
          relato:
            'Los usuarios de una línea de apoyo emocional siguen el modelo $U(x)=500\\,e^{0.045x}$, con $x$ en semanas.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: '¿En cuántas semanas serán 1 000? Usa 2 decimales.',
              etiquetaCampo: 'Semanas',
              decimales: 2,
            },
          ],
        },
      ],
    },
    {
      clave: 'aplica',
      etiqueta: 'Aplica',
      subtitulo: 'Cuando hay un tope',
      retos: [
        {
          clave: 'imposible',
          titulo: 'Una meta que no se alcanza',
          relato:
            'Las aves de una reserva siguen el modelo $A(x)=\\dfrac{11\\,200}{1+55\\,e^{-0.0456x}}$, con $x$ en años. Una autoridad promete «15 000 aves en 100 años».',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué dice el modelo?',
              opciones: [
                { clave: 'a', texto: 'Llegará justo en 100 años' },
                { clave: 'b', texto: 'Nunca llegará: el tope es $11\\,200$' },
                { clave: 'c', texto: 'Llegará antes de 100 años' },
                { clave: 'd', texto: 'Llegará, pero después de 200 años' },
              ],
            },
          ],
        },
        {
          clave: 'orden',
          titulo: '¿Cuál necesita logaritmo?',
          relato: 'Tienes tres preguntas sobre la población de una ciudad.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'clasificar',
              enunciado: '¿Qué operación resuelve cada una?',
              categorias: [
                { clave: 'potencia', texto: 'Calcular una potencia' },
                { clave: 'logaritmo', texto: 'Usar logaritmo' },
              ],
              elementos: [
                { clave: 'cuantos', texto: '¿Cuántos habitantes habrá en 8 años?' },
                { clave: 'cuando', texto: '¿Cuándo llegará a 20 000 habitantes?' },
                { clave: 'duplica', texto: '¿En cuántos años se duplicará?' },
              ],
            },
          ],
        },
        {
          clave: 'represa',
          titulo: 'Peritaje: ¿cuándo cumple la represa?',
          jefe: true,
          relato:
            'Los peces de una represa siguen el modelo $P(x)=\\dfrac{10\\,000}{1+4e^{-0.7x}}$, con $x$ en años. El contrato exige llegar a $8\\,000$ peces antes de que termine el cuarto año. Tu peritaje calcula el momento exacto.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Denominador',
              tipo: 'numero',
              enunciado: 'Si $P(x)=8\\,000$, ¿cuánto vale el denominador $1+4e^{-0.7x}$? Usa 2 decimales.',
              etiquetaCampo: 'Denominador',
              decimales: 2,
            },
            {
              clave: 'p2',
              etiqueta: 'Aísla',
              tipo: 'numero',
              enunciado: '¿Cuánto vale $e^{-0.7x}$? Usa 4 decimales.',
              etiquetaCampo: 'Valor de la potencia',
              decimales: 4,
            },
            {
              clave: 'p3',
              etiqueta: 'Despeja',
              tipo: 'numero',
              enunciado: 'Calcula $x$ en años, con 2 decimales.',
              etiquetaCampo: 'Años',
              decimales: 2,
            },
            {
              clave: 'p4',
              etiqueta: 'Dictamina',
              tipo: 'opciones',
              enunciado: '¿Cumple el contrato?',
              opciones: [
                { clave: 'a', texto: 'No: llega después del cuarto año' },
                { clave: 'b', texto: 'No: 8 000 supera el tope' },
                { clave: 'c', texto: 'Sí, por muy poco: llega antes de que termine el cuarto año' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
