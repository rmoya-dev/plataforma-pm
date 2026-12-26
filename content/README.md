# content/

Aquí vive el contenido de cada certificación como archivos tipados (`content/<clave>/`). Lo edita solo la administradora (ADR-0002).

| Archivo | Contenido |
|---|---|
| `contenido.ts` | Fases, retos, pasos y niveles |
| `respuestas.ts` | Clave: respuesta correcta, pista, guía y explicación |
| `laboratorios.ts` | Controles que el estudiante mueve, con su gráfica, puntos que se arrastran (`tiradores`), medidores y lectura; donde la curva cambia, los casos de «Predice y comprueba» (`predicciones`) |
| `apoyos.ts` | Opcional. Ayuda de cada reto: idea, ejemplo resuelto con otros datos y error frecuente. Por ahora, solo el tema 1 |
| `index.ts` | Une lo anterior con la teoría y las gráficas de los retos |

Un reto puede tener laboratorio propio (`laboratoriosReto`) y ecuaciones para despejar (`despejes`, con las reglas de `despeje.ts`); si no, usa el de su fase. El ejemplo de la ayuda nunca repite los datos ni la respuesta del reto.

`tipos.ts` define las gráficas disponibles (recta, parábola, exponencial, logística y logaritmo) y los laboratorios. `formato.ts` escribe números y soles. `paquetes.test.ts` revisa todas las carpetas: que contenido y respuestas encajen, que cada paso tenga pista, que no haya fórmulas crudas, que los laboratorios funcionen en todo su recorrido y que la base de datos conozca los mismos retos.

Hay una por cada uno de los 14 temas. El formato está en `packages/engine/src/contenido.ts` (ADR-0009). Los textos son texto plano con LaTeX entre `$…$`, sin HTML.

## Publicar una certificación nueva

1. Crear su carpeta con los cuatro archivos.
2. Registrarla en `apps/web/src/certificaciones.ts` (clave y tema).
3. Agregar en una migración su fila de la tabla `certificaciones`, con la lista de retos.

Estas claves llegan al navegador porque las certificaciones **no llevan nota**. Nada calificado va en esta carpeta (ADR-0004).
