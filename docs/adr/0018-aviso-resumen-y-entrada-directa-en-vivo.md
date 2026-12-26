# ADR-0018 — Aviso, entrada directa y resumen en los retos en vivo

- **Estado:** Aceptada por la responsable (26/12/2026)
- **Fecha:** 2026-12-26
- **Decide:** responsable de producto
- **Cambia:** los puntos 2, 3 y 7 de la ADR-0017

## Contexto
Al usar «En vivo» en el ensayo, la responsable observó que el estudiante no se entera de que empezó la actividad, que el cierre muestra solo texto y preguntas, y que la proyección con el QR informa poco.

## Decisión
1. **Aviso sobre cualquier pantalla del estudiante:** ventana con animación, un sonido corto, vibración donde el dispositivo lo permita y cambio del título de la pestaña. «Ahora no» deja una barra fija para entrar después.
2. **Entrar no borra lo que estaba haciendo:** el ejercicio o la certificación queda en pausa detrás de la sala.
3. **Entrada directa (`/entrar`):** es la dirección del QR y del enlace para el chat. La intención se guarda 10 minutos en el dispositivo, porque el ingreso con Google o por correo vuelve a la página de inicio. No lleva identificadores: el servidor decide a qué sala puede entrar cada persona.
4. **Proyección mientras entran:** tema, preguntas, tiempo, cuántos entraron y sus nombres como en el ranking. Al final, la pregunta más difícil con su explicación.
5. **Quiénes faltan** lo ve solo quien dicta la sección, en «En vivo». No se proyecta. Sale de `asistencia_sala`.
6. **Resumen del estudiante:** aciertos, puesto, qué preguntas acertó, un logro si acertó una que resolvió la mitad de la sala o menos, y «Practicar este tema» si esa certificación está abierta.

## Alternativas consideradas
- **Notificaciones con el celular bloqueado:** cada estudiante tendría que aceptarlas y, en iPhone, instalar la plataforma en la pantalla de inicio. Queda para después; por ahora se usa el enlace en el chat.
- **Entrar a la sala sin preguntar:** interrumpe a quien está resolviendo un ejercicio.

## Consecuencias
- El aviso llega solo con la plataforma abierta.
- El iPhone no permite que una página web vibre. El navegador tampoco deja vibrar ni sonar antes de que la persona toque la página.
- El esquema pasa a v16.
- Falta probar el sonido y la vibración en celulares reales.
