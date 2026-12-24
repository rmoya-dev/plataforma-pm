# ADR-0009 — Formato de contenido y clave de respuestas separada

- **Estado:** Propuesta (pendiente de aprobación de la responsable)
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

## Pendiente de decidir antes de H3
Separar los archivos **no basta** para las actividades calificadas: el repositorio es público (D19), `legacy/` ya contiene las respuestas de las certificaciones actuales y una actividad formativa necesita la clave en el navegador para funcionar sin conexión. Un estudiante podría consultar esas respuestas aunque su sección use la misma actividad como calificada. Opciones:
- **A.** Las calificadas usan variantes propias (otros datos), guardadas solo en la base de datos. Es la recomendada.
- **B.** Una actividad es formativa o calificada para todas las secciones, y la clave de las calificadas se guarda fuera del repositorio. No protege lo ya publicado en `legacy/`.
- **C.** Aceptar el riesgo y dar poco peso en la nota a estas actividades.
