# content/

Aquí vive el contenido de cada certificación como archivos tipados (`content/<clave>/`). Lo edita solo la administradora (ADR-0002).

| Archivo | Contenido |
|---|---|
| `contenido.ts` | Fases, retos, pasos y niveles |
| `respuestas.ts` | Clave: respuesta correcta, pista, guía y explicación |
| `index.ts` | Une lo anterior con la teoría, las curvas y los laboratorios |
| `contenido.test.ts` | Ejecuta `validarCertificacion` y comprueba los números |

La primera es `modelado-exponencial` (tema 8). El formato está en `packages/engine/src/contenido.ts` (ADR-0009). Los textos son texto plano con LaTeX entre `$…$`, sin HTML.

## Publicar una certificación nueva

1. Crear su carpeta con los cuatro archivos.
2. Registrarla en `apps/web/src/certificaciones.ts` (clave y tema).
3. Agregar en una migración su fila de la tabla `certificaciones`, con la lista de retos.

Estas claves llegan al navegador porque las certificaciones **no llevan nota**. Nada calificado va en esta carpeta (ADR-0004).
