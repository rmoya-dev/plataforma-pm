import type { Certificacion } from '@pm/engine';

// Escrito a partir de la guía del curso (semana 3). Pendiente de revisión de la responsable.

export const contenido: Certificacion = {
  clave: 'ingreso-costo-utilidad',
  titulo: 'Ingreso, costo y utilidad',
  niveles: [
    { xpMinimo: 0, nombre: 'Aprendiz' },
    { xpMinimo: 40, nombre: 'Explorador' },
    { xpMinimo: 95, nombre: 'Estratega' },
    { xpMinimo: 165, nombre: 'Maestro del Equilibrio' },
  ],
  fases: [
    {
      clave: 'arma',
      etiqueta: 'Comprende',
      subtitulo: 'Las tres funciones',
      retos: [
        {
          clave: 'costos',
          titulo: '¿Fijo o variable? (Psicología)',
          relato:
            'Un centro psicológico organiza talleres. Algunos gastos dependen del número de participantes y otros no.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'clasificar',
              enunciado: 'Clasifica cada gasto.',
              categorias: [
                { clave: 'fijo', texto: 'Costo fijo' },
                { clave: 'variable', texto: 'Costo variable' },
              ],
              elementos: [
                { clave: 'a', texto: 'El alquiler mensual del local' },
                { clave: 'b', texto: 'El cuaderno de trabajo de cada participante' },
                { clave: 'c', texto: 'El sueldo mensual de la recepcionista' },
                { clave: 'd', texto: 'El certificado impreso de cada participante' },
              ],
            },
          ],
        },
        {
          clave: 'jardin',
          titulo: 'La función costo',
          relato: 'Un jardín infantil cobra S/ 450 al mes por niño. Gasta S/ 380 por cada niño y S/ 3 500 fijos.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Cuál es la función costo para $n$ niños?',
              opciones: [
                { clave: 'a', texto: '$C=380n+3\\,500$' },
                { clave: 'b', texto: '$C=3\\,880n$' },
                { clave: 'c', texto: '$C=450n-3\\,500$' },
                { clave: 'd', texto: '$C=380+3\\,500n$' },
              ],
            },
          ],
        },
        {
          clave: 'grafica',
          titulo: 'Lee la gráfica del jardín',
          relato: 'Ingreso: $I=450n$. Costo: $C=380n+3\\,500$. Las rectas se cruzan en $n=50$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué ocurre si hay 30 niños?',
              opciones: [
                { clave: 'a', texto: 'Hay ganancia: el ingreso está por encima del costo' },
                { clave: 'b', texto: 'No gana ni pierde' },
                { clave: 'c', texto: 'No se puede saber' },
                { clave: 'd', texto: 'Hay pérdida: el costo está por encima del ingreso' },
              ],
            },
          ],
        },
      ],
    },
    {
      clave: 'calcula',
      etiqueta: 'Calcula',
      subtitulo: 'Equilibrio y meta',
      retos: [
        {
          clave: 'equilibrio',
          titulo: '¿Cuántos niños para no perder?',
          relato: 'En el jardín, $I=450n$ y $C=380n+3\\,500$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: '¿Con cuántos niños no gana ni pierde?',
              etiquetaCampo: 'Niños',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'signo',
          titulo: 'Detecta el error de la utilidad',
          relato: 'Una administradora calcula la utilidad del jardín así: $U=450n-380n+3\\,500=70n+3\\,500$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'opciones',
              enunciado: '¿Qué está mal?',
              opciones: [
                { clave: 'a', texto: 'Falta restar el costo fijo: $U=70n-3\\,500$' },
                { clave: 'b', texto: 'Falta sumar el costo variable: $U=830n+3\\,500$' },
                { clave: 'c', texto: 'Debía ser $U=70n$' },
                { clave: 'd', texto: 'Nada: es correcto' },
              ],
            },
          ],
        },
        {
          clave: 'meta',
          titulo: 'Una meta de ganancia',
          relato: 'El jardín quiere ganar $2\\,100$ soles al mes. Su utilidad es $U=70n-3\\,500$.',
          pasos: [
            {
              clave: 'p1',
              tipo: 'numero',
              enunciado: '¿Cuántos niños necesita?',
              etiquetaCampo: 'Niños',
              decimales: 0,
            },
          ],
        },
      ],
    },
    {
      clave: 'aplica',
      etiqueta: 'Aplica',
      subtitulo: 'Contratos y decisiones',
      retos: [
        {
          clave: 'contratos',
          titulo: '¿Qué contrato conviene? (Derecho)',
          relato:
            'Una abogada ofrece dos contratos. Plan A: S/ 500 fijos más S/ 60 por hora. Plan B: S/ 100 por hora, sin monto fijo.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Cruce',
              tipo: 'numero',
              enunciado: '¿Con cuántas horas cuestan lo mismo? Usa 1 decimal.',
              etiquetaCampo: 'Horas',
              decimales: 1,
            },
            {
              clave: 'p2',
              etiqueta: 'Decide',
              tipo: 'opciones',
              enunciado: 'Un cliente necesita 20 horas. ¿Qué plan le conviene?',
              opciones: [
                { clave: 'a', texto: 'El Plan A: paga S/ 1 700 en lugar de S/ 2 000' },
                { clave: 'b', texto: 'El Plan B: paga S/ 1 700 en lugar de S/ 2 000' },
                { clave: 'c', texto: 'Cualquiera: cuestan lo mismo' },
              ],
            },
          ],
        },
        {
          clave: 'calzado',
          titulo: 'La cooperativa de calzado',
          relato:
            'Una cooperativa vende cada par a S/ 150. Le cuesta S/ 60 producirlo y tiene S/ 4 500 de costos fijos al mes.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Equilibrio',
              tipo: 'numero',
              enunciado: '¿Cuántos pares debe vender para no perder?',
              etiquetaCampo: 'Pares',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Meta',
              tipo: 'numero',
              enunciado: '¿Cuántos pares para ganar $9\\,900$ soles?',
              etiquetaCampo: 'Pares',
              decimales: 0,
            },
          ],
        },
        {
          clave: 'editorial',
          titulo: 'Informe: ¿se publica el libro?',
          jefe: true,
          relato:
            'Una editorial jurídica publicará un código comentado. Lo venderá a S/ 50, imprimir cada ejemplar cuesta S/ 25 y los costos fijos son S/ 500 000. Espera vender 18 000 ejemplares. El banco presta el dinero solo si la ganancia llega a S/ 150 000.',
          pasos: [
            {
              clave: 'p1',
              etiqueta: 'Equilibrio',
              tipo: 'numero',
              enunciado: '¿Cuántos ejemplares debe vender para no perder?',
              etiquetaCampo: 'Ejemplares',
              decimales: 0,
            },
            {
              clave: 'p2',
              etiqueta: 'Utilidad',
              tipo: 'numero',
              enunciado:
                '¿Cuál sería la utilidad con 18 000 ejemplares, en soles? Si es pérdida, escribe el signo menos.',
              etiquetaCampo: 'Utilidad (S/)',
              decimales: 0,
            },
            {
              clave: 'p3',
              etiqueta: 'Condición del banco',
              tipo: 'numero',
              enunciado: '¿Cuántos ejemplares dan una ganancia de $150\\,000$ soles?',
              etiquetaCampo: 'Ejemplares',
              decimales: 0,
            },
            {
              clave: 'p4',
              etiqueta: 'Recomienda',
              tipo: 'opciones',
              enunciado: '¿Qué informas al directorio?',
              opciones: [
                { clave: 'a', texto: 'Publicar: 18 000 ejemplares es una venta alta' },
                { clave: 'b', texto: 'Publicar: el precio es el doble del costo de imprimir' },
                {
                  clave: 'c',
                  texto: 'No publicar: habría pérdida y el banco no prestaría',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
