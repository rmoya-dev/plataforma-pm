# BACKLOG

Estado vivo del proyecto. Se actualiza en cada iteración (ver `docs/PLATAFORMA_UNIFICADA.md`, sección 8, para el detalle).

## Hecho
- [x] 8 certificaciones de Pensamiento Matemático (código en `legacy/`).
- [x] Auditoría de «Periodo de Tiempo»: 33/33 retos, 480/480 XP, sin LaTeX crudo, sin desbordes a 320/390/768/1200 px.
- [x] Sala en vivo, ranking, duelos, panel docente (versión Apps Script).
- [x] Batería de pruebas Playwright (26 scripts y `data.json`) y simulador de backend.
- [x] Especificación v0.5 y decisiones D1 a D14 y D16.

## H0 Fundamentos — cerrado (21/11/2026), salvo la lista de transferencia
- [x] Revisión técnica de `legacy/` → `docs/REVISION_LEGACY.md`
- [x] Estructura del monorepo (`apps/web`, `packages/engine`, `content/`, `supabase/`, `docs/`, `legacy/`, `.github/workflows/`)
- [x] TypeScript, Vite, ESLint, Prettier, Vitest y Playwright (320/390/1200 px, claro y oscuro)
- [x] Supabase local con migración inicial reversible, semilla ficticia y pruebas pgTAP (puertos 556xx)
- [x] `npm run dev` levanta el front conectado a Supabase local (verificación de versión de esquema)
- [x] Verificar cuotas de Supabase Pro frente a 300–500 estudiantes → ADR-0008
- [x] Correcciones de la especificación (v0.6)
- [x] Workflow de CI escrito (tipos, lint, formato, unitarias, base de datos, e2e)
- [x] Repositorio `rmoya-dev/plataforma-pm` creado y CI en verde en GitHub (21/11/2026); se recrea **público** con historial limpio (D19)
- [x] Repositorio público con historial limpio y `main` protegida (PR obligatorio + CI en verde) (21/11/2026)
- [x] Tablero abierto: https://github.com/users/rmoya-dev/projects/1 (un issue por hito)
- [x] ADR-0001 a ADR-0008 aprobados (21/11/2026)
- [x] I2: el bono por rapidez se mantiene (D17)
- [x] I3: el ranking muestra nombre e inicial del apellido; sin apodo (D18)
- [x] Cuentas de Supabase y Cloudflare creadas por la responsable (21/11/2026); se usarán las personales, separadas de otras iniciativas (24/12/2026)
- [ ] Lista de verificación de transferencia de cuentas (ADR-0006) — issue #1

## En curso — H1 Modelo de datos, roles y seguridad (issue #2)
- [x] Modelo de datos aprobado → `docs/MODELO_DATOS.md`
- [x] Migración: perfiles, dominios permitidos, periodos, secciones y matrículas (una por periodo); reversión probada
- [x] Seguridad por fila: estudiante / docente / administradora; carrera elegible una vez; consentimiento solo propio
- [x] Filtro de dominio en Auth (hook, 403) y respaldo en base de datos
- [x] Semilla ficticia (`@ejemplo.test`) y 36 pruebas pgTAP de aislamiento
- [x] Interfaz: ingreso por enlace al correo (botón de Google listo, se activa con `VITE_GOOGLE_HABILITADO`), aviso de privacidad (borrador) y consentimiento, elección de carrera, «pide a tu docente que te agregue»
- [x] Interfaz docente: ver solo sus secciones (con número de estudiantes) y crear secciones
- [x] e2e del flujo con Supabase local y Mailpit (también en la CI)
- [x] Interfaz docente: importar el CSV de Moodle (español o inglés; coma, punto y coma o tabulación), ver la lista, corregir la carrera y quitar estudiantes; función `importar_matriculas` (esquema v3)
- [x] Interfaz de administración: periodos (un solo activo) y alta de docentes por correo, también antes de su primer ingreso (esquema v4)
- [x] Preparación para la nube: guía de despliegue, cabeceras de seguridad, mensajes de error al volver de Google y opción de ocultar el enlace por correo → `docs/DESPLIEGUE.md`
- [x] Comprobar en el primer ingreso real si Google entrega nombre y apellido separados: no, solo el nombre completo (24/12/2026)
- [ ] Quitar «Borrador» del aviso y completar responsable, contacto y plazo cuando la Universidad lo apruebe
- [x] Apellido para el ranking: el estudiante señala su nombre y su primer apellido al entrar a su primera sala (esquema v9)
- [ ] Servicio de correo propio (SMTP): el de Supabase no escribe a estudiantes; necesario para el enlace de respaldo y los avisos por correo
- [x] Decidir dónde va el servidor: organización propia y región São Paulo → ADR-0012 (24/12/2026)
- [x] Proyecto de ensayo en Supabase (São Paulo), con tablas, permisos y filtro de correos comprobado (24/12/2026)
- [x] Anular el token de acceso al terminar la configuración (24/12/2026)
- [x] Página de ensayo publicada en Cloudflare Pages: <https://plataforma-pm-staging.pages.dev> (24/12/2026)
- [x] Ingreso con Google configurado y probado con la cuenta institucional de la responsable (24/12/2026)
- [x] Comprobar desde la página que una cuenta de Gmail es rechazada (24/12/2026)
- [x] Páginas públicas, sin iniciar sesión: inicio que explica la plataforma y aviso de privacidad completo en `/privacidad`; Google las pide para publicar
- [x] Aplicar el esquema v8 en el servidor de ensayo (24/12/2026)
- [x] Anular el token temporal usado para el esquema v8 (24/12/2026)
- [x] Aplicar el esquema v9 en el servidor de ensayo y comprobar permisos, sala y avisos en vivo (24/12/2026)
- [x] Anular el token temporal usado para el esquema v9 (24/12/2026)
- [ ] Crear en el ensayo el primer periodo y una sección, para probar la sala con cuentas reales
- [ ] Publicar la aplicación en Google antes de que entren estudiantes: completar «Branding» y cambiar el correo de contacto personal
- [ ] Comprobar con una cuenta de estudiante, o preguntar a TI, si la Universidad permite aplicaciones externas (con la cuenta de la responsable funcionó)
- [ ] Decidir el plan de Supabase para producción antes de que entren estudiantes
- [x] Borrador completo del aviso de privacidad → `docs/AVISO_PRIVACIDAD.md`
- [x] Borrador de la solicitud a la Universidad → `docs/SOLICITUD_APROBACION_AVISO.md`
- [ ] La Universidad aprueba el aviso y se completan sus datos pendientes (responsable, contacto, plazo)

## En curso — H5 Tutor PM: tareas, con H4b temas y fechas (issues #7 y #6)
- [x] Acuerdo de producto aprobado (24/12/2026) → `docs/ACUERDO_PRODUCTO.md`, ADR-0010
- [x] 14 temas y modalidad por sección (16 u 8 semanas)
- [x] Apertura y cierre por sección, tema y actividad; el estudiante solo ve lo abierto
- [x] Banco de ejercicios en la base de datos: base, versiones por docente, ocultar y clave protegida (esquema v5)
- [x] Pantalla del banco: agregar, editar, ocultar, restaurar y pegar varios (mismo formato del Tutor PM), con vista previa y avisos de fórmulas
- [x] «Crear con ayuda de IA»: la plataforma arma el prompt (ejercicios nuevos o conversión de los que ya tiene el docente), lee la respuesta aunque traiga otro formato y permite revisar, corregir y guardar uno por uno. La IA se usa fuera de la plataforma, sin costo ni claves
- [x] «Pegar varios» ya no pierde ejercicios cuando faltan las líneas `===`, y un error en uno no impide guardar los demás
- [x] Banco en lista con el ejercicio completo al costado (en celular, uno a la vez), con buscador y «Duplicar» para crear variantes
- [x] Banco: etiqueta de color y filtro «Origen» para distinguir lo propio del banco base (lo recién pegado se muestra aparte), y «Eliminar» con aviso si ya hay entregas; el banco base solo lo elimina quien lo administra
- [x] Editor manual en tres pasos (caso, preguntas y clave opcional), con botones que escriben las fórmulas y vista previa al costado
- [x] Aviso de posible repetido al pegar ejercicios; no impide guardar, porque puede ser una variante
- [x] Banco: número de entregas en la lista y «Seleccionar varios» para ocultar o eliminar a la vez (solo se eliminan los propios)
- [x] Convertir los 114 ejercicios del Tutor PM (fórmulas a LaTeX) y cargarlos en el banco base **local**; el archivo no está en el repositorio
- [x] Cargar los 114 ejercicios en el servidor de ensayo y compararlos uno por uno con el original (24/12/2026)
- [x] Formular 18 ejercicios del tema 5 a partir de la guía, por encargo de la responsable; soluciones comprobadas y cargados en el banco base **local** (24/12/2026)
- [ ] Cargar los 18 ejercicios del tema 5 en el servidor de ensayo con «Pegar varios», en el banco base
- [ ] La responsable revisa los ejercicios del tema 5 y las observaciones de contenido halladas en la carga
- [x] Entrega con foto (hasta 3, reducidas en el celular, con reintentos) y calificación manual de 0 a 20: cola con filtros, girar y acercar, clave, comentarios reutilizables y corrección de notas (esquema v6, ADR-0011)
- [ ] Limpieza periódica de fotos sin entrega o vencidas (espera la política de retención)
- [x] Avance, nota ajustada por unidad y exportación en CSV: pestaña «Notas» del docente, con meta opcional de ejercicios por unidad (esquema v8, ADR-0013)
- [x] La descarga de notas pasa de CSV a Excel, con hojas «Notas» y «Detalle» (25/12/2026, ADR-0013)
- [x] Rediseño de «Notas» del docente y «Mis notas» del estudiante, una unidad a la vez (25/12/2026). Reemplaza «Mi avance» y «Mis entregas»
- [ ] La responsable revisa las dos pantallas de notas en su celular
- [x] La responsable confirma la ADR-0013: el 100 % son los ejercicios ya abiertos o la meta de la unidad (24/12/2026)
- [x] El estudiante ve «Mi avance»: avance, promedio y nota ajustada por unidad (esquema v10)
- [x] Aplicar el esquema v10 en el servidor de ensayo y comprobar datos y permisos (25/12/2026)
- [ ] Anular el token temporal usado para el esquema v10
- [x] Conectar el ensayo con GitHub para que las migraciones se apliquen al integrar, sin tokens (25/12/2026)
- [x] Comprobar esa conexión con una migración real: v10 → v11, aplicada al integrar y sin token (25/12/2026)
- [x] Crear en el ensayo el periodo «Ensayo enero–febrero 2027» (4/1 al 28/2/2027) y la «Sección de prueba», semipresencial y sin estudiantes (25/12/2026)
- [x] Ensayar con esa sección: tema 8 abierto y una ronda en vivo como docente (25/12/2026). Resultado: 1 minuto es corto y faltan pistas
- [x] Retos en vivo: 1½ minutos como tiempo inicial y una pista por pregunta en las 7 rondas del tema 8 (esquema v11, ADR-0014)
- [ ] La responsable revisa las 35 pistas (`docs/PISTAS_RETOS_TEMA_8.md`)
- [ ] Ensayar una ronda en el servidor con una cuenta de estudiante, cuando se apruebe el aviso
- [ ] Permitir borrar o renombrar periodos y secciones desde la plataforma (hoy no hay botón)
- [ ] Chat de ayuda, ficha de estudio y aviso por correo

## En curso — H2 Motor único (issue #3)
- [x] Formato de contenido con la clave de respuestas separada → ADR-0009 (aprobada el 24/12/2026)
- [x] Motor (`packages/engine`): validación de respuestas, desbloqueo de fases y retos, XP y niveles, unión de avance entre dispositivos, orden aleatorio y validador de contenido, con pruebas unitarias
- [x] Protección de respuestas: las certificaciones no llevan nota; si algo se califica automáticamente, usará variantes guardadas solo en la base de datos
- [x] Pantallas del motor: fases, retos, casos por pasos, pistas y repaso de ejercicios resueltos; vista del docente para demostrar en clase
- [x] Teoría breve y laboratorio interactivo (base y desplazamiento de la curva)
- [x] Guardado del avance: en el dispositivo y en el servidor, con reintentos y unión entre dispositivos (esquema v7)
- [x] Certificación corta de Modelado exponencial (tema 8): 9 retos en 3 fases, tomados de los 39 de la original
- [ ] La responsable revisa la selección de retos de Modelado exponencial
- [x] Constancia por tema: imagen descargable al completar la certificación y en «Mis constancias», también con el tema cerrado; sin cambios en la base de datos
- [x] Calculadora flotante que se pueda mover, en las certificaciones y en los retos en vivo (26/12/2026)
- [ ] La responsable prueba la calculadora en su celular
- [ ] Glosario
- [ ] Abrir la página sin conexión (PWA): hoy, si ya está abierta, se puede seguir resolviendo sin señal
- [x] El docente ve, por estudiante y unidad, cuántas certificaciones completó su sección (pestaña «Notas»)

## En curso — H3 Retos en vivo
- [x] Retos relámpago controlados por el docente: sala por sección, tiempo de 1, 1½ o 2 minutos, respuesta protegida hasta el cierre, ranking y recuperación tras perder la conexión (esquema v9, ADR-0014)
- [x] Migrar las 7 rondas (35 preguntas) de Modelado exponencial, tema 8
- [x] Medir con 150 estudiantes simulados en local: la pregunta aparece en menos de 0,3 s
- [x] La responsable confirma la ADR-0014, con los cambios de la ADR-0017 (25/12/2026)
- [x] En vivo para celular y laptop: nombre automático, hasta 3 minutos, «+30 segundos», podio y repaso de lo fallado (esquema v15, ADR-0017)
- [x] Ventana para proyectar, con código QR y enlace para el chat; el docente ve la pregunta más difícil
- [x] Integrar el esquema v15 después del v14 y aplicarlo en el ensayo (26/12/2026)
- [x] En vivo: aviso que se nota, entrada directa por QR o enlace, proyección con quiénes entraron, lista de quiénes faltan y resumen del estudiante (esquema v16, ADR-0018)
- [x] Aplicar el esquema v16 en el ensayo (26/12/2026)
- [ ] Probar en celulares reales el sonido, la vibración y la lectura del QR
- [ ] Probar una ronda con la videollamada abierta en un celular real
- [ ] Prueba de carga con 300 estudiantes en una sala y 450 en varias, fuera del equipo de desarrollo
- [ ] Ensayo con celulares reales en el aula
- [ ] Que cada docente pueda crear sus propias rondas

## En curso — Diseño visual y experiencia de uso
- [x] Corregir las curvas, que no se dibujaban en la página publicada: la política de seguridad bloqueaba la librería de gráficas. El entorno de pruebas usa ahora la misma restricción (25/12/2026)
Detalle y pendientes en `docs/DISENO_VISUAL.md`.
- [x] Base visual, certificación, laboratorio con arrastre, inicio del estudiante y menú del docente
- [ ] La responsable confirma la ADR-0015 y revisa el diseño en su celular
- [x] «Predice y comprueba»: el estudiante marca por dónde pasará la curva antes de verla, en 12 de los 14 temas (25/12/2026)
- [ ] La responsable elige las siguientes innovaciones
- [x] Barrido de todas las pestañas a partir de la primera prueba de la responsable: ruta del docente, alta manual de estudiantes, fechas a la vista, ejercicios tipo cuestionario, avance por ejercicio y modo claro u oscuro (25/12/2026)
- [x] Segunda prueba de la responsable, tema 1 y tareas (25/12/2026):
  - [x] Certificación por partes: «Aprende», «Laboratorio» y «Tu reto», con anterior y siguiente siempre visibles
  - [x] Tema 1 como modelo: ayuda propia por reto con ejemplo resuelto, y laboratorios que siguen la pregunta (terreno, porcentajes, impuesto, ganancia, despeje y depreciación)
  - [x] Contra las respuestas al azar: elegir y comprobar, espera creciente tras un error y alternativas de largo parecido
  - [x] La factura pregunta primero si el cálculo es correcto y después pide el valor
  - [x] Envío definitivo de tareas (esquema v13); la docente puede permitir cambiar una foto
  - [x] Inicio del estudiante en tres pestañas, con «Lo siguiente»
  - [x] Calificar agrupado por estudiante o por ejercicio, con notas rápidas
  - [x] Inicio del estudiante más corto y con color: una unidad a la vez, cada tema en una línea (verde «Completo», ámbar «Pendiente» con lo que falta, gris «Cerrado») que se despliega al tocarla; lo terminado ya no pide «Repasar». Color también en «Mis notas» y «Constancias» (26/12/2026)
  - [x] El estudiante solo ve los temas abiertos: los cerrados salen de la lista (sus notas y constancias siguen en sus pestañas), entra en una unidad con temas abiertos y la lista se actualiza al volver a la página (26/12/2026)
  - [ ] La responsable revisa el inicio nuevo en Android y en iPhone
- [x] Signo negativo en el celular: botón «+/−» en todos los campos de respuesta numérica (temas 2, 3 y 5 tienen respuestas negativas); el despeje acepta dividir entre un número negativo (26/12/2026)
- [ ] La responsable prueba el botón «+/−» en su celular Android
- [ ] Teclas matemáticas propias (ln, log, potencia, fracción), cuando un reto pida escribir una expresión; hoy todas las respuestas escritas son números → `docs/DISENO_VISUAL.md`
- [x] Tema 1 como modelo, segunda parte (26/12/2026): pregunta de curiosidad, laboratorios y predicciones a partir de un caso, teoría con un color por función, términos que se amplían y «Practica más» con números al azar
- [x] Tema 1, ajustes de la responsable (26/12/2026): la teoría es general y va primero; lo propio de cada caso (pago fijo, perímetro, impuesto, depreciación) está en la ayuda de su reto. Las predicciones terminan con un resumen, en todos los temas
- [x] Tema 3 con la estructura nueva: se hizo junto con los demás; la rama `feat/tema-3-ingreso-costo-utilidad` ya no se usa (27/12/2026)
- [x] Encargo de mejora pedagógica, etapa 0 del tema 1: matriz de cobertura, diferencias y plan (`docs/matriz-cobertura.md`, 26/12/2026)
- [x] La responsable responde las dudas de la etapa 0 (26/12/2026)
- [x] Piloto del tema 1 construido y probado en local (esquema v19, 26/12/2026): secuencia nueva, «Revisa tu base», ayuda que disminuye, un mensaje por cada error, laboratorios con predicción primero, cierre y cuatro tipos de práctica
- [x] Puntos por rapidez opcionales en los retos en vivo de todos los temas (ADR-0020)
- [x] Si la plataforma se actualizó con la pestaña abierta, ofrece «Actualizar» en vez de un error sin salida
- [x] Recargar con una certificación abierta ya no hace retroceder la página
- [x] Integrar el piloto y aplicar el esquema v19 en el ensayo; antes, respaldo y revisar si hay salas jugadas del tema 1 (26/12/2026)
- [x] Tema 1, primera revisión de la responsable (27/12/2026): la definición sale junto a la palabra, cada predicción trae los datos del caso, las ecuaciones para despejar terminan, «Practica más» es del mismo tipo que el reto y tiene tres ejercicios, y se dice qué es opcional
- [ ] Publicar en el ensayo los ajustes de la primera revisión del tema 1
- [ ] La responsable revisa las situaciones nuevas de «Practica más» y los textos de «El caso» en las predicciones
- [ ] Prueba del tema 1 con 3 a 5 estudiantes
- [x] La responsable aprueba llevar la estructura del tema 1 a los demás temas (27/12/2026)
- [x] Temas 2 al 14 con el recorrido guiado (esquema v20, 27/12/2026): pregunta inicial, base, teoría con fórmulas, ayuda por reto, un mensaje por cada error, tres laboratorios con casos, práctica al azar y cierre. Cambia el orden de los retos en los temas 2, 4 y 5
- [x] Preguntas en vivo: 24 cambiaron porque repetían los datos de un reto o usaban una idea que el tema no explica
- [ ] La responsable revisa los temas 2 al 14 (`docs/revision/`)
- [ ] Integrar los temas 2 al 14 y aplicar el esquema v20 en el ensayo; antes, respaldo y revisar si hay salas jugadas
- [ ] Cargar los 40 casos nuevos del banco, temas 4 y 6 al 14, con «Pegar varios»
- [ ] Decidir si las certificaciones tendrán casos distintos para Derecho y Psicología (hoy son los mismos para ambas; solo las tareas cambian por carrera)
- [ ] Decidir si la docente verá los intentos por reto (es un dato nuevo del estudiante y toca el aviso de privacidad)
- [ ] La responsable vuelve a probar docente y estudiante en el ensayo
- [x] Llevar el diseño a la sala de retos en marcha: pregunta, resultados y ranking (25/12/2026)

## Prioridad acordada (24/12/2026)
El servidor y el desarrollo avanzan **en paralelo**; ninguno bloquea al otro. Para la responsable van primero las cuentas y el aviso de privacidad, porque la primera prueba es el 18 de enero. Las certificaciones cortas se usan desde el 1 de febrero.

Orden del desarrollo: ~~avance, nota por unidad y exportación~~ (hecho) → ~~constancia por tema~~ (hecho) → ~~retos relámpago en vivo~~ (hecho). Con esto se completa el orden acordado; después se agregó «Mi avance» para el estudiante. Falta acordar el siguiente paso.

## Revisión general (26/12/2026)
Informe completo: `docs/REVISION_GENERAL.md`.
- [x] Revisión de pruebas, código, pantallas y requisitos con todo el trabajo reunido
- [x] El botón «Atrás» del celular regresa al inicio en vez de salir de la plataforma
- [x] Listas del docente y «Mis notas» descuadradas por estilos con el mismo nombre, con una prueba que lo impide
- [x] Calculadora tapada por la barra del reto en vivo, montos partidos en dos renglones y contraste de los avisos
- [x] Certificación en el celular: reducir la portada y la curiosidad después del primer reto, para llegar antes al reto (hecho en los 14 temas, 27/12/2026)
- [ ] Eliminar los datos de un estudiante que lo pida y borrar los vencidos (depende de la política de retención)
- [ ] Recordar la pestaña al recargar la página
- [ ] Ambiente de producción, copias de seguridad con prueba de recuperación y aviso de errores
- [ ] Guía breve para docentes y para estudiantes
- [ ] La responsable decide sobre los requisitos omitidos: insignias y racha, reflexiones, y Google Sites → `docs/POR_REVISAR.md`

## Mantenimiento
- [ ] Rendimiento: 11 reglas de permisos por optimizar, 4 superpuestas y 6 claves foráneas sin índice, según los avisos de Supabase; conviene antes del uso general
- [x] Actualizar `cross-spawn` y `minimatch`: 4 alertas de GitHub (1 crítica, 2 altas, 1 baja), solo en herramientas de desarrollo (26/12/2026)

## Siguiente
- [ ] H3 — Duelos y equipos en vivo, con calificación en servidor
- [x] H4 — Certificaciones cortas de los 14 temas: 9 retos, teoría, laboratorios y caso final en cada una (esquema v12, 25/12/2026)
- [x] H4 — Retos en vivo con pista para los 14 temas: 60 rondas de 5 preguntas (25/12/2026)
- [x] Aplicar el esquema v12 en el servidor de ensayo y comprobar versión, lista de 14 temas y permisos (25/12/2026)
- [ ] Revisión de ese contenido por la responsable → `docs/POR_REVISAR.md` (lista única)
- [ ] Definir en conversación el chat de ayuda, la ficha de estudio y el aviso por correo; no se construyen hasta entonces
- [x] H6 — Pestaña «Clase», que reemplaza a «Certificaciones»: temas por unidad y semana, abrir, cerrar y proyectar, y avance por estudiante que se actualiza solo (25/12/2026)
- [x] H6 — «Clase» por unidades plegables, con el avance del curso; un cuadradito por reto, quién está conectado y en qué reto se juntan más (26/12/2026, esquema v18, ADR-0019)
- [x] H6 — «Clase» distingue certificación y tareas: «Abrir certificación» y «Dejar tarea», con sus fechas, sin salir de la pantalla (26/12/2026)
- [x] H6 — Integrar el esquema v18 y comprobarlo en el ensayo (26/12/2026)
- [ ] H6 — Guía docente en ventana aparte al proyectar (qué preguntar, error frecuente, respuesta y tiempo)
- [ ] H6 — Ritmo de la clase: el docente habilita fase por fase. Apuesta del salón: cuántos eligieron cada respuesta de la pregunta inicial
- [ ] H6 — Probar «Clase» con una sección real; después, decidir si el docente habilita cada fase para que nadie se adelante
- [x] H6 — Roles con vigencia: responsable de asignatura por periodo, nombrar administradores, historial de cargos y cierre de acceso sin borrar datos (esquema v14, ADR-0016)
- [x] H6 — Seguimiento a docentes: último día de uso y totales por sección
- [x] H6 — «Cómo va el curso»: qué atender hoy, ritmo y participación por sección, y aciertos y uso por tema; para la administradora y el responsable (esquema v17, 26/12/2026)
- [x] Comprobar el esquema v17 en el servidor de ensayo después de integrar (26/12/2026)
- [ ] «Cómo va el curso»: comparar periodos entre sí, cuando haya dos con datos
- [ ] La responsable confirma los plazos de los avisos → `docs/POR_REVISAR.md`
- [ ] La responsable confirma la ADR-0016
- [x] Comprobar el esquema v14 en el servidor de ensayo después de integrar (26/12/2026)
- [ ] Pasar una sección a otro docente desde la plataforma (necesario si alguien deja el curso a mitad de periodo)
- [ ] H6 — Periodos: editar, borrar los vacíos, y ver semana actual, responsable y número de secciones
- [ ] H6 — Agregar varios docentes a la vez · copiar una sección a otro periodo
- [ ] H6 — Registro auxiliar · H7 — Piloto · H8 — Dossier · H6b — Moodle (deseable)

## Por aportar por la responsable
Código del juego de los bancos · nombre y subdominio · política de retención de datos.
