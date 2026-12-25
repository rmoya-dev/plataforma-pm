# ADR-0012 — Servidor en São Paulo, con organización propia en Supabase

- **Estado:** Aceptada (aprobada por la responsable el 2026-12-24)
- **Fecha:** 2026-12-24
- **Decide:** responsable de producto

## Contexto
Al preparar el servidor de ensayo se encontró un proyecto anterior con el mismo nombre, `plataforma-pm-staging`. Estaba en pausa, en Estados Unidos (`us-east-1`) y dentro de una organización administrada desde Vercel. La región de un proyecto no se cambia después de crearlo.

## Decisión
1. Se crea un proyecto **nuevo** en **São Paulo** (`sa-east-1`), la región disponible más cercana al Perú.
2. Va en una organización **propia y gratuita**, «Plataforma PM», separada de Vercel y de otras iniciativas.
3. Se usa la cuenta personal de la responsable, como dice ADR-0006. Cloudflare también irá en su cuenta personal.
4. El proyecto anterior **no se usa ni se borra**.

## Alternativas consideradas
- **Reactivar el proyecto anterior:** seguiría en Estados Unidos y dependería de Vercel para la facturación y parte de los accesos.
- **Usar la cuenta institucional:** ya tiene proyectos de otras iniciativas, que no se reutilizan (CLAUDE.md, sección 8).

## Consecuencias
- La transferencia posterior (ADR-0006) se hace con la organización completa, sin arrastrar otros proyectos.
- El plan gratuito se pausa tras una semana sin uso (ADR-0008): sirve para el ensayo. Antes de que entren estudiantes reales hay que decidir el plan de producción.
- Hay dos proyectos con el mismo nombre en la cuenta: el correcto es el de la organización «Plataforma PM».
