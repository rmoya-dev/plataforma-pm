# ADR-0009 — Formato de contenido y clave de respuestas separada

- **Estado:** Aceptada (aprobada por la responsable el 2026-12-24)
- **Fecha:** 2026-12-24
- **Decide:** Flor Tapia

## Contexto
ADR-0002 fija que el contenido vive como código en `content/<clave>/`, y ADR-0004, que en las actividades calificadas la respuesta correcta no llega al navegador. En `legacy/`, cada reto mezcla enunciado, respuesta, pista y explicación, y la alternativa correcta es siempre la primera del arreglo.

## Decisión
1. Cada certificación tiene dos objetos tipados, en archivos distintos: `Certificacion` (lo que se ve antes de responder) y `ClaveCertificacion` (respuestas y todo texto que las revela: pistas, explicaciones, guías y dictámenes).
2. Todo reto es una lista de uno o más pasos. Hay tres tipos de paso: `opciones`, `numero` y `clasificar`. Con ellos se cubren los 33 retos de «Periodo de Tiempo», incluidos los casos por pasos y el detector de promesas.
3. `packages/engine` es lógica pura. La misma función `evaluarPaso` sirve en el navegador (formativas) y en el servidor (calificadas).
4. `validarCertificacion` comprueba en la CI que contenido y clave encajen, que no haya fórmulas fuera de `$…$` y que el orden de las alternativas no revele la respuesta.

## Alternativas consideradas
- Un solo archivo del que se quitan las respuestas al compilar: más cómodo de escribir, pero un descuido las publica.
- Un tipo de reto distinto por fase, como en `legacy/`: duplica la lógica de avance y de repaso.

## Consecuencias
- Migrar exige repartir cada reto en dos archivos y cambiar la posición de la alternativa correcta.
- Los laboratorios interactivos (gráficas) no forman parte de este formato: serán componentes registrados (especificación, sección 5.1).

## Ajuste por el acuerdo de producto (ADR-0010)
- Este formato vale para las certificaciones cortas, no solo para «Periodo de Tiempo».
- Los ejercicios que el docente agrega o edita viven en la base de datos, con su clave en una tabla que el estudiante no puede leer. La teoría, las gráficas y los retos incluidos de fábrica siguen como código.

## Laboratorios y gráficas (25/12/2026)
Con los 14 temas, un componente por laboratorio habría repetido mucho código. Cada laboratorio es ahora una descripción (parámetros, dibujo, medidores y lectura) en `content/<clave>/laboratorios.ts`, y una sola pantalla los muestra todos. Las gráficas se describen igual, con cinco tipos de función.

## Protección de las respuestas
Separar los archivos no basta para una actividad con nota: el repositorio es público (D19) y `legacy/` ya contiene respuestas.

- **Hoy no hay riesgo para la nota:** las certificaciones dan avance y constancia, sin nota. La nota la pone el docente sobre las tareas del Tutor PM.
- **Si más adelante una actividad se califica automáticamente,** usará variantes propias, con otros datos, guardadas solo en la base de datos y validadas en el servidor (ADR-0004).

Se descartaron: fijar cada actividad como formativa o calificada para todas las secciones, porque no protege lo ya publicado; y aceptar el riesgo dándole poco peso en la nota.
