# ADR-0020 — Los puntos por rapidez de los retos en vivo son opcionales

- **Estado:** Aceptada; cambia el punto 6 de la ADR-0017 y la decisión D17
- **Fecha:** 2026-12-26
- **Decide:** responsable de producto

## Contexto
La idea de los retos en vivo es analizar, no responder rápido. Aun así, hasta 4 de los 10 puntos premiaban la velocidad. La responsable quiere conservar esa posibilidad para los grupos que la disfrutan.

## Decisión
1. El docente decide en cada sala, al abrirla, con la casilla «Dar puntos por rapidez». Empieza **apagada**.
2. Apagada: cada acierto vale 10 puntos y el tiempo solo desempata.
3. Encendida: se mantiene la regla anterior, 6 por acierto y hasta 4 por rapidez, repartidos en el tiempo elegido.
4. Vale para los 14 temas. Las salas ya jugadas conservan sus puntos.

## Alternativas consideradas
- **Quitar la rapidez:** descartada por la responsable; motiva a quien desea avanzar rápido.
- **Configurarla por sección:** obliga a recordar un ajuste que no se ve al abrir la sala.

## Consecuencias
Con la rapidez apagada hay más empates en puntos; los resuelve el tiempo. La sala guarda la regla con que se jugó (`salas.rapidez`, esquema v19).
