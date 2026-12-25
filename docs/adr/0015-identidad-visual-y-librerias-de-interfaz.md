# ADR-0015 — Identidad visual y librerías de interfaz

- **Estado:** Propuesta (falta que la responsable la confirme)
- **Fecha:** 2026-12-25
- **Decide:** responsable de producto

## Contexto
La plataforma nueva conservó KaTeX y JSXGraph, pero perdió la identidad de las certificaciones de Apps Script: color, letra, íconos y camino de fases. La gráfica solo se movía con un deslizador. Muchos estudiantes entran desde el celular y con datos móviles, así que cada librería tiene que justificar su peso.

## Decisión
1. **Identidad:** el morado, Sora (títulos) y Plus Jakarta Sans (texto) de las certificaciones originales, en claro y oscuro. Los colores se definen una sola vez, al inicio de `apps/web/src/styles.css`.
2. **Fórmulas:** se mantiene KaTeX. Puede resaltar el valor que el estudiante está moviendo, solo con dos clases permitidas.
3. **Gráficas:** se mantiene JSXGraph, que se descarga solo al abrir una gráfica. Los puntos que se arrastran son elementos propios sobre la gráfica: capturan el dedo solo en el punto, y el resto deja desplazar la página.
4. **Se agrega** Lucide (íconos; solo viajan los usados) y las dos tipografías servidas desde el propio sitio, sin llamar a Google Fonts.
5. **Se posponen** hasta que una pantalla los necesite: Motion (animaciones), Radix (ventanas y menús) y MathLive (teclado matemático). Hoy bastan CSS y HTML.

## Alternativas consideradas
- **Paquete visual completo (Material, Ant):** más peso y aspecto genérico.
- **Mafs en lugar de JSXGraph:** se integra bien con React, pero obliga a rehacer las gráficas sin una ganancia clara para el estudiante.
- **Arrastre propio de JSXGraph:** toda la gráfica captura el dedo y cuesta desplazar la página en el celular.

## Consecuencias
- Una sola fuente de colores: cambiar la paleta es editar un bloque.
- Las tipografías y los íconos agregan descarga en la primera visita; las medidas están en `docs/DISENO_VISUAL.md`.
- Todo control que se arrastra necesita una alternativa con teclado; hoy son los deslizadores.
