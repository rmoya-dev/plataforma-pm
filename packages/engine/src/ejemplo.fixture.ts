import type { Certificacion, ClaveCertificacion } from './contenido.ts';

/** Certificación mínima solo para pruebas; no es contenido del curso. */
export const EJEMPLO: Certificacion = {
  clave: 'ejemplo',
  titulo: 'Ejemplo',
  niveles: [
    { xpMinimo: 0, nombre: 'Inicial' },
    { xpMinimo: 40, nombre: 'Medio' },
    { xpMinimo: 80, nombre: 'Final' },
  ],
  fases: [
    {
      clave: 'uno',
      etiqueta: 'Uno',
      subtitulo: 'Primera',
      retos: [
        {
          clave: 'a1',
          titulo: 'Opciones',
          relato: 'Suma $1+1$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuánto es?',
              opciones: [
                { clave: 'x', texto: '$3$' },
                { clave: 'y', texto: '$2$' },
              ],
            },
          ],
        },
        {
          clave: 'a2',
          titulo: 'Número',
          relato: 'Divide $1$ entre $3$.',
          pasos: [{ clave: 'p1', tipo: 'numero', enunciado: 'Calcula.', etiquetaCampo: 'Resultado', decimales: 2 }],
        },
      ],
    },
    {
      clave: 'dos',
      etiqueta: 'Dos',
      subtitulo: 'Segunda',
      retos: [
        {
          clave: 'b1',
          titulo: 'Clasificar',
          relato: '¿Par o impar?',
          pasos: [
            {
              clave: 'p1',
              tipo: 'clasificar',
              enunciado: 'Clasifica.',
              categorias: [
                { clave: 'par', texto: 'Par' },
                { clave: 'impar', texto: 'Impar' },
              ],
              elementos: [
                { clave: 'e1', texto: '$4$' },
                { clave: 'e2', texto: '$7$' },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export const CLAVE_EJEMPLO: ClaveCertificacion = {
  retos: {
    a1: { pasos: { p1: { tipo: 'opciones', correcta: 'y', explicacion: 'Son $2$.' } } },
    a2: { pasos: { p1: { tipo: 'numero', valor: 1 / 3, explicacion: 'Es $0.33$.', pista: 'Usa la calculadora.' } } },
    b1: {
      dictamen: 'Listo.',
      pasos: { p1: { tipo: 'clasificar', correctas: { e1: 'par', e2: 'impar' }, explicacion: 'Mira el residuo.' } },
    },
  },
};
