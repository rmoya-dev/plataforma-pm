# ADR-0014 — Retos relámpago en vivo

- **Estado:** Aceptada; la ADR-0017 cambia los puntos 5 (rapidez), 6 (nombre) y 9 (tiempos)
- **Fecha:** 2026-12-24
- **Decide:** responsable de producto

## Contexto
La sala anterior consultaba el servidor cada pocos segundos, enviaba las respuestas correctas al navegador y tomaba el nombre escrito a mano. El acuerdo pide mantener los retos relámpago, con el docente a cargo de la sala y del ritmo, tiempo de 1, 1½ o 2 minutos por pregunta, y sincronía menor a 1 segundo (RF-04). El ranking muestra «María Q.» (D18), pero Google entrega el nombre completo sin separar.

## Decisión
1. **El docente controla.** Abre una sala por sección, elige ronda y tiempo, lanza cada pregunta, la cierra antes si quiere y termina la sala. No hay PIN: cada estudiante ve el aviso en su inicio y entra con su cuenta. Puede entrar tarde.
2. **La respuesta correcta sale del servidor solo cuando la pregunta cerró**, también para la pantalla del docente, que se puede proyectar. Mientras está abierta, el estudiante solo sabe que su respuesta llegó.
3. **Cada persona ve las alternativas en otro orden.** El orden depende de un secreto de la sala que ninguna cuenta puede leer.
4. **El canal en vivo solo avisa que algo cambió.** No lleva preguntas ni nombres, y solo lo escuchan la sección y su docente. Al recibirlo, cada dispositivo pide el estado. El tiempo lo marca el reloj del servidor. Si el canal falla o se pierde un aviso, el dispositivo consulta por su cuenta cada cierto tiempo.
5. **Puntos:** se conserva la regla anterior: 6 por acierto y hasta 4 por rapidez, que se agotan al minuto (D17). Fallar no resta. Vale la primera respuesta. Desempate: puntos, aciertos, menor tiempo. **No lleva nota** y los resultados quedan visibles 2 horas.
6. **Nombre para el ranking:** la primera vez que entra a una sala, el estudiante señala cuál palabra de su nombre institucional es su nombre y cuál su primer apellido. No escribe nada, así que no puede poner otro nombre.
7. **Preguntas:** las 7 rondas de 5 preguntas de Modelado exponencial (tema 8), tomadas sin cambios de la certificación original.
8. **Pistas (pedido de la responsable, 25/12/2026):** cada pregunta muestra una pista breve desde que se abre. Recuerda la regla (por ejemplo, «si $a>1$ crece; si $0<a<1$, decrece») y no dice cuál es la alternativa correcta. Son opcionales por pregunta. Las 35 del tema 8 están en `docs/PISTAS_RETOS_TEMA_8.md`.
9. **Tiempo inicial de 1½ minutos (pedido de la responsable, 25/12/2026):** 1 minuto resultó corto para analizar. El docente puede elegir 1 o 2. Los puntos por rapidez del punto 5 no cambian: se agotan al minuto.

## Medición (24/12/2026, equipo de desarrollo)
Con 150 estudiantes simulados en una sala, todos vieron la pregunta en menos de 0,3 s y las 150 respuestas, enviadas a la vez, se guardaron (95 % en menos de 0,6 s). En la primera conexión tras un rato sin uso, el aviso tardó casi 4 s; la cuenta regresiva de 4 s lo absorbió. Falta medir 300 estudiantes en una sala y 450 en varias (ADR-0008), en el servidor de ensayo o de producción.

## Alternativas consideradas
- **Enviar las preguntas por el canal:** más rápido, pero obliga a cuidar en dos lugares qué puede ver cada quien.
- **Solo consultar cada pocos segundos, como antes:** no cumple 1 segundo sin cargar el servidor.
- **Que el estudiante escriba su nombre:** permite nombres falsos o inapropiados frente a la clase.
- **Tomar siempre la tercera palabra como apellido:** falla con un solo nombre o con apellidos compuestos.

## Consecuencias
- Cada pestaña de estudiante abierta usa una conexión en vivo. El plan gratuito del ensayo admite 200; producción, 500 (ADR-0008).
- Las respuestas de estas rondas ya son públicas en `legacy/`. No importa para la nota, porque no la hay.
- Un docente todavía no puede crear sus propias rondas desde la plataforma. Duelos y equipos van después.
