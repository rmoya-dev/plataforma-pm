# Modelo de datos, roles y seguridad — H1

- **Estado:** Aceptado (decisiones de la responsable del 21/11/2026, sección 7)
- **Fecha:** 2026-11-21
- **Alcance:** lo que necesita el hito H1: identidad, roles, periodos, secciones, matrícula e importación desde Moodle. Las tablas de avance, rondas y recursos llegan en H2, H3 y H4b, y se agregan a este documento entonces.

## 1. Datos de partida (confirmados por la responsable)

- Dominio institucional: **`@continental.edu.pe`**. Estudiantes y docentes usan cuentas Google de ese dominio.
- Moodle exporta el **correo** y los **nombres completos** del estudiante; los **grupos** solo si el aula los tiene configurados.
- El correo del estudiante es **`DNI@continental.edu.pe`**: el DNI hace de código de estudiante.

### Consecuencia: el correo es un dato sensible

Como el correo contiene el **DNI**, tratarlo como un identificador personal (Ley 29733):

1. **Nunca** se muestra a otros estudiantes (ranking, sala, duelos): ahí solo va el nombre y la inicial del apellido (D18).
2. Solo lo ven la propia persona, sus docentes y la administradora; aparece en el registro auxiliar porque la docente lo necesita para cruzar notas.
3. No se envía a servicios externos: el registro de errores (Sentry) y la analítica deben quitarlo.
4. Nunca va en una URL ni en un parámetro de consulta.
5. **Datos de prueba:** la semilla usa el dominio ficticio `@ejemplo.test` y números que no son DNI posibles (por ejemplo `T0000001`), para no inventar por accidente el DNI de una persona real.

## 2. Roles

| Rol | Quién | Cómo se asigna |
|---|---|---|
| `administrador` | Flor al inicio | El primero, por SQL en cada ambiente; los demás los nombra un administrador desde **Docentes** |
| `docente` | Docentes del curso | La administradora los da de alta por correo |
| `estudiante` | Todo el que entra con una cuenta del dominio | Por defecto en el primer inicio de sesión |

Un docente es también una cuenta `@continental.edu.pe` (sin formato DNI). Un correo con formato DNI nunca se promueve automáticamente a docente.

## 3. Tablas

| Tabla | Para qué | Campos principales |
|---|---|---|
| `perfiles` | Una fila por persona con cuenta (1:1 con `auth.users`) | `id` (= `auth.users.id`), `correo` (único, en minúsculas), `nombres`, `apellidos`, `rol`, `carrera` (`derecho`, `psicologia`, `otra`, o vacío), `consentimiento_en`, `creado_en` |
| `dominios_permitidos` | Dominios que pueden entrar | `dominio` (`continental.edu.pe` en producción; `ejemplo.test` solo en local) |
| `periodos` | Semestres | `id`, `nombre` (p. ej. «2026-II»), `inicio`, `fin`, `activo` |
| `secciones` | Grupo de clase de **un** docente | `id`, `periodo_id`, `docente_id`, `nombre` (p. ej. NRC o «Derecho A»), `creado_en` |
| `matriculas` | Quién está en qué sección (una sola por periodo) | `seccion_id`, `periodo_id`, `correo`, `estudiante_id` (vacío hasta que la persona inicie sesión), `nombres_moodle`, `grupo_moodle`, `origen` (`moodle` o `manual`), `creado_en` |

Además, la **función** `ranking_nombres(seccion)` devuelve solo `estudiante_id` y `nombre_ranking` («María Q.») a quien está matriculado en esa sección, la dicta o es administradora. El ranking nunca lee `perfiles` directamente. *(Se implementó como función y no como vista porque una vista no puede saltarse la seguridad por fila de `perfiles` de forma controlada.)*

### Cómo se nombra a la administradora en cada ambiente

El primer administrador de un ambiente no se puede nombrar desde la interfaz. Después de que la responsable inicie sesión por primera vez en un ambiente (staging o producción), se ejecuta una vez en el editor SQL de ese proyecto de Supabase:

```sql
update public.perfiles set rol = 'administrador' where correo = '<correo institucional de la responsable>';
```

Desde entonces, la administradora gestiona todo desde la pestaña **Docentes** de su panel (esquema v4):

- `autorizar_docente(correo)`: si la persona ya tiene cuenta, pasa a docente; si no, queda en `docentes_autorizados` y recibe el rol en su primer ingreso. Si el correo tiene forma de DNI, la pantalla pide confirmación.
- Desde el esquema v14, `cerrar_acceso(correo)` reemplaza a `quitar_docente`, y `seguimiento_docentes()` a `listar_docentes` (ver «Roles con vigencia»).

En la pestaña **Periodos** crea periodos y marca cuál está activo (`activar_periodo`; la base de datos admite uno solo). En local, la semilla ya crea `admin@ejemplo.test`.

### Temas, aperturas y ejercicios (esquema v5, ADR-0010)

| Tabla | Para qué | Quién escribe |
|---|---|---|
| `temas` | Los 14 temas, su unidad y su semana en cada modalidad | Migración |
| `aperturas` | Desde y hasta cuándo ve una sección cada tema y actividad (`tutor`, `certificacion`). Sin fila, está cerrado | Docente de la sección |
| `ejercicios` | Banco base (`docente_id` vacío) y ejercicios propios; `reemplaza` apunta al original que sustituyen | Administradora (base) o docente (los suyos) |
| `ejercicio_claves` | Respuestas de referencia para calificar; el estudiante no puede leerlas | Igual que `ejercicios` |
| `ejercicios_ocultos` | Lo que un docente quita de sus secciones, sin borrarlo | Cada docente |

`secciones.modalidad` es `presencial` o `semipresencial`. `guardar_ejercicio(json)` guarda ejercicio y clave juntos; `guardar_ejercicios(lista)` guarda varios, todos o ninguno.

### Entregas y calificación (esquema v6, ADR-0011)

`entregas` tiene una fila por estudiante, sección y ejercicio: copia del enunciado, rutas de las fotos, fecha de envío y de confirmación, nota (0 a 20), comentario, quién calificó y cuándo. La leen su autor, el docente de la sección y la administradora; **nadie la escribe directamente**:

| Función | Quién | Qué comprueba |
|---|---|---|
| `entregar(ejercicio, sección, fotos)` | Estudiante | Consentimiento, ejercicio abierto en su sección, de 1 a 3 fotos propias ya subidas, y que no tenga nota ni esté confirmada |
| `confirmar_entregas(entregas)` | Estudiante | Que sean suyas y sin nota. Desde ahí no cambia las fotos (esquema v13) |
| `reabrir_entrega(entrega)` | Docente de la sección o administradora | Que no tenga nota. El estudiante vuelve a poder cambiarla si el tema sigue abierto |
| `calificar_entrega(entrega, nota, comentario, versión)` | Docente de la sección o administradora | Nota entera de 0 a 20 y que las fotos no hayan cambiado desde que las abrió |

La docente puede calificar aunque el estudiante no haya confirmado: la pantalla lo marca como «Sin confirmar».

Las fotos están en el almacén privado `entregas`, con la misma regla de lectura. La nota y el comentario siguen visibles para el estudiante aunque el tema se cierre.

En la pantalla **Ejercicios**, editar uno del banco base crea la versión propia del docente. La administradora elige si el cambio va al banco base o solo a sus secciones (opción inicial). «Volver al original» borra la versión propia.

`intentos_reto`, `progreso_fase`, `rondas` y demás se agregan en sus hitos (H2, H3, H4b).

### Matrícula antes del primer inicio de sesión

La docente importa el CSV de Moodle **antes** de que los estudiantes entren. Por eso `matriculas` guarda el **correo** y no exige `estudiante_id`. Cuando un estudiante inicia sesión por primera vez, un disparador enlaza sus matrículas por correo. Así:

- Nadie se registra «a mano» con un nombre libre (lección aprendida P4).
- Un estudiante que entra sin estar en ninguna lista ve un aviso («Pide a tu docente que te agregue») y no entra a ninguna sección.

### Importación de la lista de Moodle (esquema v3)

La docente sube el CSV en su panel; el archivo se lee **en el navegador** (`apps/web/src/moodle.ts`) y al servidor solo viajan correo, nombre y grupo. La función `importar_matriculas(seccion, filas)` (máximo 500 filas) devuelve el resultado de cada correo:

| Resultado | Significado |
|---|---|
| `agregado` | Se matriculó en la sección |
| `ya_estaba` | Ya estaba en la sección; se actualizan nombre y grupo de Moodle |
| `en_otra_seccion` | Ya está en otra sección del mismo periodo: **no se mueve** (una sección por periodo) |
| `dominio_no_permitido` | No es un correo institucional |

Solo la docente de la sección o la administradora pueden importar.

### Nombre para el ranking

`nombre_ranking` = primer nombre + inicial del primer apellido.

**Comprobado el 24/12/2026 con un ingreso real:** a través de Supabase, Google entrega solo el nombre completo, sin `given_name` ni `family_name`. Todo queda en `nombres` y `apellidos` queda vacío.

Por eso, desde el esquema v9, el estudiante señala una vez cuál palabra es su nombre y cuál su primer apellido (`elegir_nombre_ranking`). Se guarda «María Q.» en `perfiles.nombre_ranking`. No puede escribir otro nombre.

Si el nombre de Moodle y el de Google difieren, gana el de Google (es el de la cuenta).

## 4. Inicio de sesión

1. **Google** con el parámetro `hd=continental.edu.pe` (solo ofrece cuentas del dominio).
2. Respaldo: **enlace por correo** (magic link) a la misma dirección institucional.
3. **Verificación en servidor**, porque `hd` se puede saltar desde el navegador: un *hook* de Supabase Auth («before user created») rechaza cualquier correo cuyo dominio no esté en `dominios_permitidos`.
4. Al crearse la cuenta, un disparador crea su fila en `perfiles` con rol `estudiante` y enlaza sus matrículas.
5. En el primer ingreso se muestra el **aviso de privacidad** y se pide el consentimiento (`consentimiento_en`). Sin consentimiento no se guarda avance. *(El texto del aviso lo aporta la responsable con la Universidad.)*

## 5. Seguridad por fila (RLS)

Funciones auxiliares (`security definer`, sin exponer datos): `es_admin()`, `es_docente()`, `dicta_seccion(seccion_id)`, `esta_matriculado(seccion_id)`.

| Tabla | Estudiante | Docente | Administradora |
|---|---|---|---|
| `perfiles` | Lee y edita **su** fila (solo `carrera` y consentimiento; nunca `rol` ni `correo`) | Lee los perfiles de estudiantes matriculados en **sus** secciones | Todo |
| `periodos` | Lee | Lee | Todo |
| `secciones` | Lee las secciones donde está matriculado | Lee y edita **sus** secciones; crea secciones a su nombre | Todo |
| `matriculas` | Lee **sus** matrículas | Todo dentro de **sus** secciones (incluida la importación) | Todo |
| `dominios_permitidos` | — | — | Todo |

Nadie puede cambiar su propio rol. Ningún estudiante puede leer el correo de otro.

### Avance de las certificaciones (esquema v7)

| Tabla | Contenido | Quién la lee |
|---|---|---|
| `certificaciones` | Clave, tema y lista de retos de cada certificación de `content/` (una prueba comprueba que coincidan) | Cualquier cuenta que ingresó |
| `avances` | Retos resueltos por estudiante, sección y certificación, fecha en que se completó y última vez que la tuvo abierta (`visto_en`) | El propio estudiante, el docente de la sección y la administradora |

Nadie escribe `avances` directamente: lo hace `registrar_avance(seccion, certificacion, retos)`, que exige consentimiento, matrícula y que el tema se haya abierto. **El avance solo crece**: al llegar datos de dos dispositivos se unen. Se acepta también cuando el tema ya cerró, porque pudo resolverse sin conexión. No es una nota: el navegador valida las respuestas (ADR-0009). `avisar_presencia` guarda el último aviso de que la tiene a la vista y `conectados` dice quién avisó en el último minuto (ADR-0019). La constancia no se guarda: se dibuja en el navegador con `completado_en`.

### Avance y nota ajustada por unidad (esquema v8)

| Tabla | Para qué | Quién la lee y la cambia |
|---|---|---|
| `metas_unidad` | Cuántos ejercicios calificados valen el 100 % de una unidad en una sección. Sin fila: todos los que la sección ya abrió | El docente de la sección y la administradora |

`registro_notas(seccion)` devuelve una fila por matrícula, con el resumen de las cuatro unidades: ejercicios exigidos, entregados y calificados, avance, promedio, nota ajustada y certificaciones completas. Solo responde al docente de la sección y a la administradora. Desde el esquema v10, `mi_avance(seccion)` devuelve al estudiante solo sus cuatro resúmenes; ambas usan `calcular_notas`, interna, así que coinciden. Las notas ajustadas no se guardan; las reglas están en la ADR-0013.

### Retos relámpago en vivo (esquema v9, ADR-0014)

| Tabla | Contenido | Quién la lee |
|---|---|---|
| `relampago_rondas`, `relampago_preguntas` | Rondas por tema; las preguntas incluyen la respuesta | Docentes y administradora |
| `salas` | Sala de una sección: ronda, tiempo, estado y pregunta actual. Una abierta por sección | El docente de la sección y la administradora, sin el secreto de la mezcla |
| `sala_participantes`, `sala_respuestas` | Quién entró y qué respondió, con puntos y tiempo | Nadie directamente |

Todo pasa por funciones. El docente usa `abrir_sala`, `avanzar_sala`, `cerrar_pregunta` y `terminar_sala`; el estudiante, `entrar_sala` y `responder_relampago`. `ver_sala(seccion)` arma lo que cada quien puede ver: la solución y el ranking aparecen solo con la pregunta cerrada. El canal privado `seccion:<id>` avisa que algo cambió, sin contenido.

Desde el esquema v15 (ADR-0017): `sumar_tiempo` agrega 30 segundos a la pregunta abierta; `entrar_sala` propone el nombre del ranking si la persona no tiene uno; y `resumen_sala(sala)`, solo con la sala terminada, entrega las preguntas jugadas con su solución, cuántos acertaron y lo que respondió quien consulta. No incluye datos de otras personas.

Desde el esquema v16 (ADR-0018): `asistencia_sala(sala)`, solo para quien dicta la sección, entrega cuántos hay matriculados, quiénes entraron (como en el ranking) y quiénes faltan, con la marca de si alguna vez ingresaron a la plataforma. `resumen_sala` agrega el tema.

Desde el esquema v19 (ADR-0020): `salas.rapidez` guarda si la sala da puntos por rapidez; `abrir_sala` la recibe y, si no se indica, queda apagada: cada acierto vale 10. `relampago_preguntas.desde` guarda cuándo se agregó una pregunta, para que el repaso de una sala anterior no la muestre. El mismo esquema cambia el orden de los retos del tema 1 sin tocar sus claves: el avance y los XP se conservan.

### Roles con vigencia y seguimiento a docentes (esquema v14, ADR-0016)

| Tabla | Contenido | Quién la lee |
|---|---|---|
| `historial_cargos` | Desde cuándo y hasta cuándo alguien fue docente o administrador. Lo llena un disparador con cada cambio de rol | Nadie directamente |
| `responsables` | Responsable de asignatura por periodo, uno a la vez. Va por correo porque puede nombrarse antes de su primer ingreso | Nadie directamente |
| `uso_docentes` | Último día en que un docente abrió la plataforma | Nadie directamente |

- `asignar_responsable(correo, periodo)` y `quitar_responsable(periodo)`: solo la administradora. Nombrar a alguien reemplaza al anterior.
- `cerrar_acceso(correo)`: solo la administradora. Conserva secciones e historial; no se permite con secciones de un periodo sin terminar.
- `es_responsable()`: si la persona tiene un encargo cuyo periodo no ha terminado. Le permite usar `autorizar_docente` y editar el banco base.
- `seguimiento_docentes()`: fichas de los docentes con totales por sección. El responsable recibe solo las secciones de sus periodos, sin historial.
- `registrar_uso()`: anota el día de hoy, solo si la persona enseña y aceptó el aviso.

`dicta_seccion`, `es_mi_estudiante` y los permisos de `secciones` también miran el rol: quien perdió el acceso de docente ya no ve sus antiguas secciones.

### Tablero «Cómo va el curso» (esquema v17)

`como_va_el_curso(periodo)` devuelve solo totales, sin nombres ni notas de estudiantes, y no guarda datos nuevos. La administradora puede pedir cualquier periodo; el responsable, solo los que tiene a cargo. Sin periodo, elige el que está en curso.

| Dato | Regla |
|---|---|
| Semana | Se cuenta desde el inicio del periodo, con la fecha de Lima |
| Ritmo | Falta un tema si su semana ya pasó y la sección nunca lo abrió, ni como tarea ni como certificación. El de la semana en curso todavía no cuenta |
| Ritmo sin calcular | Si el periodo dura distinto que la modalidad (se acepta de una semana menos a tres más que 16 u 8): no se sabe en qué semana del curso va la sección |
| Activos | Entregaron una tarea, avanzaron en una certificación o entraron a un reto en vivo en los últimos 7 días |
| Aciertos en vivo | Desde 10 estudiantes que respondieron el tema; con menos, el servidor no entrega el porcentaje |
| Avisos | Sección sin estudiantes; tareas con más de 7 días sin nota; temas sin abrir; desde la semana 2, la mitad o más sin ingresar |

El servidor entrega los totales; las reglas de ritmo y avisos están en `apps/web/src/curso.ts`.

## 6. Pruebas de aceptación de H1 (pgTAP y Playwright)

Con datos **ficticios**: 2 docentes, 3 secciones, 6 estudiantes.

1. Un estudiante no lee el perfil, el correo ni las matrículas de otro.
2. **Un docente no ve las secciones, matrículas ni estudiantes de otro docente** (criterio de salida de H1).
3. Un estudiante no puede cambiar su rol ni su correo.
4. Una cuenta de un dominio no permitido no se crea.
5. Importar un CSV de Moodle crea matrículas por correo; al iniciar sesión, el estudiante queda enlazado.
6. El ranking muestra «Nombre I.» y nunca el correo ni el apellido completo.
7. Todas las migraciones tienen su reversión y `supabase db reset` deja la base desde cero.
8. Un estudiante no puede quedar matriculado en dos secciones del mismo periodo.

## 7. Decisiones de la responsable (21/11/2026)

1. **Carrera:** el estudiante la elige una vez en su primer ingreso; la docente puede corregirla.
2. **Grupos de Moodle:** un CSV por sección; el grupo, si viene, se guarda solo como referencia (`grupo_moodle`) y la sección la elige la docente al importar.
3. **Un estudiante no puede estar en dos secciones a la vez.** Se impide en la base de datos: `matriculas` guarda también el `periodo_id` (debe coincidir con el de la sección) y hay una restricción única por (`periodo_id`, `correo`). Para cambiarlo de sección, la docente o la administradora mueve la matrícula; no se crea una segunda.
