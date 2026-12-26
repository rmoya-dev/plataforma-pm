# ADR-0016 — Responsable de asignatura y seguimiento a docentes

- **Estado:** Propuesta. La responsable aprobó la idea el 2026-12-25; falta que confirme el detalle
- **Fecha:** 2026-12-25
- **Decide:** Flor Tapia
- **Amplía:** ADR-0005 (roles) y ADR-0010 (quién edita el banco base)

## Contexto
La coordinación del curso puede pasar a otra persona en cada periodo. Hasta ahora la única forma era hacerla administradora, con acceso a las notas de todos los estudiantes. Tampoco se sabía desde cuándo alguien tuvo un cargo ni si un docente usa la plataforma, y no se podía quitar a quien hubiera dictado una sección, aunque fuera de un periodo pasado.

## Decisión
1. **Responsable de asignatura:** un docente con un encargo sobre un periodo, uno por periodo. Agrega docentes, edita el banco base y ve los totales por sección de su periodo. No ve notas, entregas ni nombres de estudiantes ajenos, y no nombra a otros ni cierra accesos. El encargo termina solo, al acabar el periodo.
2. **Administradores:** otro administrador puede nombrarlos y quitarlos desde la pantalla, si ya ingresaron una vez. Nadie cambia su propio rol, así que siempre queda al menos uno. El primero de cada ambiente se sigue nombrando por SQL.
3. **Historial de cargos:** la base de datos anota cada cambio de rol con sus fechas. Solo lo ve la administradora.
4. **Cerrar el acceso** reemplaza a quitar: conserva secciones e historial, y la persona deja de ver a sus antiguos estudiantes. No se permite con secciones en un periodo sin terminar.
5. **Uso:** se guarda solo el último día, sin horas ni recorrido, y solo de quien aceptó el aviso de privacidad. Lo demás son totales de datos que ya existían.

## Alternativas consideradas
- Hacer administrador al responsable: más simple, pero ve las notas de todos.
- Un cuarto valor en el rol: obligaría a revisar todos los permisos y a quitarlo a mano al final de cada periodo.
- Guardar horas o cada visita: más datos personales de los necesarios para acompañar.

## Consecuencias
- El historial empieza con esta versión. De cargos anteriores se conoce el inicio solo si la autorización se hizo desde la plataforma.
- El último día mide que se abrió la plataforma, no cuánto se trabajó. No sirve para evaluar a un docente.
- El aviso de privacidad ahora menciona estos datos; la Universidad debe aprobar esa versión.
- Si un docente deja el curso a mitad de periodo, sus secciones deben pasar a otro; todavía no hay botón para hacerlo.
