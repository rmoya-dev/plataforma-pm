# ADR-0011 — Fotos de las entregas en un almacén privado

- **Estado:** Propuesta (falta que la responsable defina el plazo de conservación)
- **Fecha:** 2026-12-24
- **Decide:** responsable de producto

## Contexto
Las tareas del Tutor PM se entregan con foto y las califica el docente (`ACUERDO_PRODUCTO.md`, sección 6). Las fotos son datos de estudiantes: hay que limitar quién las ve, cuánto pesan y cuánto tiempo se guardan. Muchos estudiantes usan el celular con mala conexión.

## Decisión
1. Las fotos van a un almacén **privado** de Supabase Storage (`entregas`), en la ruta `sección/estudiante/archivo.jpg`, sin nombre ni correo (el correo contiene el DNI). Las ven solo su autor, el docente de la sección y la administradora, con enlaces que vencen en una hora.
2. El navegador **reduce y vuelve a codificar** cada foto antes de subirla (lado mayor de 1800 px, JPEG). Esto ahorra datos y elimina los datos ocultos de la cámara, como la ubicación. Hasta 3 fotos por ejercicio; el servidor acepta solo JPEG de hasta 3 MB.
3. Hay **una entrega por ejercicio**. El estudiante puede cambiar las fotos mientras el tema siga abierto y no tenga nota. El docente puede corregir una nota ya puesta.
4. La entrega guarda una **copia del enunciado**, para que editar u ocultar el ejercicio no altere lo ya entregado.
5. Entregar y calificar pasan por funciones en servidor. Si el estudiante cambia sus fotos mientras el docente revisa, la nota no se guarda y se avisa.

## Alternativas consideradas
- **Google Drive, como en el Tutor actual:** ata las fotos a la cuenta de una persona y no aplica los permisos por sección.
- **Guardar la foto en la base de datos:** encarece las copias de seguridad y hace lentas las listas.
- **Subir la foto original:** varios MB por entrega y conserva la ubicación.

## Consecuencias
- El plan gratuito de Supabase incluye 1 GB de archivos y el Pro 100 GB ([documentación oficial](https://supabase.com/docs/guides/storage/pricing), consultada el 24/12/2026). El gratuito solo alcanza para ensayos.
- Borrar una sección o una cuenta borra sus entregas y notas, pero **no los archivos**; tampoco se borra una foto subida cuyo envío no llegó a terminar. Falta una limpieza periódica, que se hará al definir el plazo de conservación.
- Las copias de seguridad de la base de datos no incluyen los archivos; si se necesitan, hay que respaldarlos aparte.
