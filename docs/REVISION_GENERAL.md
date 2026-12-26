# Revisión general (26/12/2026)

Se revisó la plataforma con todo el trabajo reunido (esquema v18): pruebas, código, pantallas y lo acordado. Lo que la responsable debe decidir está en `docs/POR_REVISAR.md`; las tareas, en `docs/BACKLOG.md`.

## 1. Pruebas

Resultados sobre el código final, con las correcciones de la sección 2.

| Comprobación | Resultado |
|---|---|
| Unitarias | 452 en verde |
| Base de datos, con las 18 migraciones aplicadas desde cero | 310 en verde |
| Revertir y volver a aplicar las v16, v17 y v18 | Correcto |
| Pantalla: 320, 390 y 1200 px, en claro y oscuro | 265 en verde, 0 fallos, 5 omitidas a propósito |
| Las 14 certificaciones completas, en los seis casos | En verde. GitHub solo las recorre en dos; por eso se corrieron aquí |
| Cuentas escritas en las fórmulas de los 14 temas | 157 igualdades comprobadas, sin errores |
| Permisos | Todas las tablas tienen seguridad por fila; sin sesión solo se consulta la versión del esquema |

No se probó: celulares reales, 300 estudiantes a la vez, ni las cuentas de estudiantes de la Universidad.

## 2. Corregido en esta revisión

- **«Atrás» del celular sacaba al estudiante de la plataforma.** Ahora regresa al inicio. Durante un reto en vivo no hace nada, para que un toque sin querer no saque a nadie. En el panel docente vuelve a «Mis secciones».
- **Listas descuadradas** en «Mis secciones», «Ejercicios», «Calificar», «Notas» y «Mis notas»: dos nombres de estilo se repetían entre archivos. Una prueba nueva impide que vuelva a ocurrir.
- **La barra del reto en vivo tapaba la calculadora** en las certificaciones.
- **Montos partidos en dos renglones** en celulares angostos («S/ 1» y debajo «000»).
- **Avisos en ámbar con poco contraste** en modo claro.
- **Cuatro alertas de seguridad** en herramientas de desarrollo (`cross-spawn` y `minimatch`).
- **Comprobaciones de GitHub:** a veces fallaban al arrancar porque otro proceso ocupaba el puerto de la base de datos. Ahora los puertos se reservan antes.
- **Pantalla de carrera:** decía que servía para el duelo por equipos, que no existe. Ahora dice para qué se usa: mostrar los ejercicios que corresponden.

## 3. Conviene mejorar

| Prioridad | Qué | Por qué |
|---|---|---|
| Alta | En el celular, el reto queda entre una y dos pantallas más abajo | La portada y la pregunta de curiosidad siguen arriba aunque el estudiante ya avanzó. Propuesta: reducirlas a una línea después del primer reto |
| Alta | Eliminar los datos de un estudiante y borrar los vencidos | El aviso de privacidad lo ofrece y todavía no hay forma de hacerlo |
| Media | Recordar la pestaña al recargar | Hoy siempre se vuelve a la primera |
| Media | Nota ajustada al inicio de la unidad | Un 15 con un ejercicio de cuatro se ve como «3.8 de 20» en grande y puede desanimar. La regla es la acordada (ADR-0013); se propone mostrar también el promedio con el mismo tamaño |
| Media | «Notas» en el celular con secciones grandes | Cada estudiante ocupa unos 170 px: 40 estudiantes son unas ocho pantallas |
| Baja | «Conectado · esquema v18» en el pie | Es un dato técnico que al estudiante no le dice nada |
| Baja | Índices y reglas de permisos | Seis relaciones sin índice y diez reglas por optimizar; conviene antes del uso general |

## 4. Conviene no tocar

- La identidad visual: es consistente y se lee bien en claro y oscuro.
- «Lo siguiente» como única acción destacada del inicio del estudiante.
- La respuesta de los retos en vivo, protegida en el servidor hasta el cierre.
- El menú del docente en el orden de uso: preparar, dar la clase, revisar.
- Un solo motor para los 14 temas: no crear versiones por tema.

## 5. Comparación con lo acordado

### Requisitos que cambiaron

| Requisito | Decía | Hoy |
|---|---|---|
| RF-04, tiempo por pregunta | Fijo | Lo elige el docente, de 1 a 3 minutos, y puede sumar 30 segundos (ADR-0017) |
| RF-04, nombre en el ranking | Lo señalaba el estudiante | Automático, y se puede corregir (ADR-0017) |
| RF-05 y RF-14, exportación | CSV | Excel, con resumen y detalle (ADR-0013) |
| RF-12, roles | Tres | Se agregó el responsable de asignatura (ADR-0016, por confirmar) |
| RF-16, calificadas | El docente marca cada actividad como formativa o calificada | Las certificaciones no llevan nota y las tareas se califican a mano. No hay calificación automática |
| Datos del estudiante | Nombre, correo y avance | Se agregó cuándo tuvo abierta cada certificación (ADR-0019, por confirmar) |

### Pendientes

| Requisito | Falta |
|---|---|
| RF-04 | Duelos y equipos |
| RF-06 | Chat de ayuda, ficha de estudio y aviso por correo: por definir |
| RF-08 | Abrir la plataforma sin conexión. Si ya está abierta, se puede seguir |
| RF-11 | Juego de los bancos: falta el código |
| RF-14 | Registro auxiliar por semana; hoy es por sección y unidad |
| Capacidad | Prueba con 300 estudiantes a la vez |

### Omitidos: hay que decidir si siguen en pie

- **RF-03, insignias y racha.** Estaban en la versión anterior y no se migraron. Sí hay XP, niveles y constancia.
- **RF-05, reflexiones del estudiante.** Tampoco se migraron.
- **RF-09, mostrar la plataforma dentro de Google Sites.** No es posible: por seguridad, la página no se deja insertar en otra. Se propone cambiar el requisito a un enlace o botón.

### No considerados hasta ahora

- Cómo se atiende a un estudiante que pide ver o eliminar sus datos: quién, en qué plazo y con qué botón.
- Copias de seguridad: cada cuánto se hacen y una prueba de recuperación.
- Aviso de errores en producción: hoy nadie se entera si la página falla en el celular de un estudiante.
- Ambiente de producción: solo existe el de ensayo.
- Guía breve para docentes y para estudiantes.
- Qué pasa con las secciones y las fotos al terminar un periodo.

## 6. Antes de la primera prueba (18 de enero)

1. Aprobar el aviso de privacidad (Universidad).
2. Publicar la aplicación en Google.
3. Decidir el plan de Supabase y cuánto tiempo se guardan las fotos.
4. Probar con un celular Android y un iPhone: calculadora, botón «+/−», aviso en vivo y foto de una tarea.
5. Revisar los temas que se usarán primero, no los 14 a la vez.
