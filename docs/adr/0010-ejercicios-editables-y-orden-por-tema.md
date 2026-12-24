# ADR-0010 — Ejercicios editables por el docente y contenido ordenado por tema

- **Estado:** Aceptada (acuerdo con la responsable, 24/12/2026)
- **Fecha:** 2026-12-24
- **Decide:** Flor Tapia
- **Reemplaza:** la decisión D10 y, en lo que se refiere a ejercicios, ADR-0002

## Contexto
La plataforma une las certificaciones (en clase) y el Tutor PM (tareas de la semana). El docente necesita agregar, editar y ocultar ejercicios, y abrir y cerrar temas, sin tocar código. El curso se dicta en 16 semanas (presencial) o en 8 (semipresencial) con los mismos temas.

## Decisión
1. **Los ejercicios viven en la base de datos.** Hay un banco base, que edita la administradora, y versiones propias de cada docente que valen solo en sus secciones. Ocultar o reemplazar no altera el banco base.
2. **Teoría, gráficas y simulaciones siguen siendo código** en `content/` (ADR-0002).
3. **El contenido se ordena por tema** (14 temas en 4 unidades). La modalidad de la sección indica la semana.
4. **Todo está cerrado por defecto.** El docente abre por sección, tema y actividad, con fecha de cierre opcional. El servidor no entrega al estudiante temas futuros ni ejercicios de un tema cerrado.
5. **La clave de respuestas está en otra tabla**, que el estudiante no puede leer.
6. **El banco del Tutor PM no se sube al repositorio**, que es público e incluye sus respuestas: se carga directamente en la base de datos.

## Alternativas consideradas
- Mantener los ejercicios como código: cada cambio dependería de la administradora y de una publicación.
- Copiar el banco completo por docente: las correcciones del banco base no llegarían a nadie.

## Consecuencias
- El banco base necesita respaldo, porque ya no lo cubre Git.
- Quitar o agregar ejercicios puede cambiar el porcentaje de avance de quien ya entregó. Se resuelve al construir la nota ajustada.
