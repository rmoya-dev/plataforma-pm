import type { Certificacion } from '@pm/engine';

// Escrito a partir de la guía del curso (semana 13). Pendiente de revisión de la responsable.

export const contenido: Certificacion = {
  clave: 'logaritmos',
  titulo: 'Logaritmos: modelado y gráfica',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro de Logaritmos' },
  ],
  fases: [
    {
      clave: 'descubre',
      etiqueta: 'Comprende',
      subtitulo: '¿Qué exponente falta?',
      retos: [
        {
          clave: 'definicion',
          titulo: 'Dos formas de decir lo mismo',
          relato: 'Un psicólogo lee en un artículo que $\\log_2(32)=5$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué igualdad dice lo mismo?',
              opciones: [
                { clave: 'a', texto: '$2^{5}=32$' },
                { clave: 'b', texto: '$5^{2}=32$' },
                { clave: 'c', texto: '$2\\cdot5=32$' },
                { clave: 'd', texto: '$32^{5}=2$' },
              ],
            },
          ],
        },
        {
          clave: 'cadena',
          titulo: 'La cadena de mensajes (Psicología social)',
          relato: 'Un mensaje falso se duplica en cada ronda: lo tienen $2^{x}$ personas después de $x$ rondas.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: '¿En cuántas rondas llega a 64 personas? Calcula $\\log_2(64)$.',
              etiquetaCampo: 'Rondas',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'dominio',
          titulo: '¿Dónde existe esta función?',
          relato: 'Un modelo de atención usa la función $g(x)=\\log(x-3)$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuál es su dominio?',
              opciones: [
                { clave: 'a', texto: '$x\\geq3$' },
                { clave: 'b', texto: '$x>-3$' },
                { clave: 'c', texto: 'Todos los números reales' },
                { clave: 'd', texto: '$x>3$' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'resuelve',
      etiqueta: 'Resuelve',
      subtitulo: 'Baja el exponente',
      retos: [
        {
          clave: 'potencia-sola',
          titulo: 'Primero, deja sola la potencia',
          relato: 'Resuelve la ecuación $5\\,(3^{x}-6)=10$.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Aísla',
              tipo: 'numero',
              enunciado: '¿Cuánto vale $3^{x}$?',
              etiquetaCampo: 'Valor de la potencia',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Despeja',
              tipo: 'numero',
              enunciado: 'Calcula $x$, con 2 decimales.',
              etiquetaCampo: 'Valor de x',
              decimales: 2,
            },
          ],
        },
        {
          clave: 'dentro',
          titulo: 'La incógnita dentro del logaritmo',
          relato: 'Resuelve $\\log(x+1)=2$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: '¿Cuánto vale $x$?',
              etiquetaCampo: 'Valor de x',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'error',
          titulo: 'Detecta el error del asistente (Derecho)',
          relato: 'Para resolver $1.05^{t}=1.5$, un asistente escribe $t=\\dfrac{1.5}{1.05}\\approx1.43$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué debió hacer?',
              opciones: [
                { clave: 'a', texto: 'Aplicar logaritmo: $t=\\dfrac{\\ln(1.5)}{\\ln(1.05)}\\approx8.31$' },
                { clave: 'b', texto: 'Restar: $t=1.5-1.05=0.45$' },
                { clave: 'c', texto: 'Usar $t=\\ln\\left(\\dfrac{1.5}{1.05}\\right)\\approx0.36$' },
                { clave: 'd', texto: 'Nada: su resultado es correcto' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'aplica',
      etiqueta: 'Aplica',
      subtitulo: 'Memoria, dosis y testimonio',
      retos: [
        {
          clave: 'puntaje-inicial',
          titulo: 'El puntaje al terminar el curso',
          relato:
            'Un grupo rinde el mismo examen cada mes para medir cuánto recuerda. Su puntaje promedio es $f(t)=80-17\\log(t+1)$, con $t$ en meses y $0\\leq t\\leq12$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuál fue el puntaje promedio al inicio, cuando $t=0$?',
              opciones: [
                { clave: 'a', texto: '63 puntos' },
                { clave: 'b', texto: '97 puntos' },
                { clave: 'c', texto: '0 puntos' },
                { clave: 'd', texto: '80 puntos' },
              ],
            },
          ],
        },
        {
          clave: 'dosis',
          titulo: '¿Cuándo tomar la siguiente dosis? (Psicología)',
          relato:
            'La cantidad de un medicamento en el organismo es $C(x)=75\\,e^{-0.3x}$ miligramos después de $x$ horas. La siguiente dosis se da cuando quedan 10 mg.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: '¿Después de cuántas horas? Usa 2 decimales.',
              etiquetaCampo: 'Horas',
              decimales: 2,
            },
          ],
        },
        {
          clave: 'testimonio',
          titulo: 'Peritaje: ¿cuánto recuerda el testigo?',
          jefe: true,
          relato:
            'Un equipo pericial estudió cuánto se recuerda de un hecho: $f(t)=80-17\\log(t+1)$ puntos después de $t$ meses. El equipo revisa con cuidado especial todo relato tomado cuando el promedio ya bajó de 63 puntos. En tu caso, el testigo declaró a los 12 meses.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Calcula',
              tipo: 'numero',
              enunciado: '¿Cuál es el puntaje promedio a los 12 meses? Usa 1 decimal.',
              etiquetaCampo: 'Puntaje',
              decimales: 1,
            },
            {
              clave: 'p2',
              etiqueta: 'Aísla',
              tipo: 'numero',
              enunciado:
                'Para saber cuándo el promedio fue 63, se resuelve $80-17\\log(t+1)=63$. ¿Cuánto vale $\\log(t+1)$?',
              etiquetaCampo: 'Valor del logaritmo',
              decimales: 0,
            },
            {
              clave: 'p3',
              etiqueta: 'Despeja',
              tipo: 'numero',
              enunciado: '¿En qué mes el promedio fue de 63 puntos?',
              etiquetaCampo: 'Meses',
              decimales: 0,
            },
            {
              clave: 'p4',
              etiqueta: 'Dictamina',
              tipo: 'opciones',
              enunciado: '¿Qué concluye tu informe?',
              opciones: [
                {
                  clave: 'a',
                  texto: 'Pasó el límite: se revisa con cuidado especial',
                },
                { clave: 'b', texto: 'El testigo miente, porque ya olvidó el hecho' },
                { clave: 'c', texto: 'No pasó el límite: 12 es mayor que 9' },
                { clave: 'd', texto: 'El modelo no se puede usar a los 12 meses' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
