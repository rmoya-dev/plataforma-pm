# Diseño visual y experiencia de uso

Guía viva de cómo se ve y se usa la plataforma, con avances y pendientes. Las librerías se deciden en la [ADR-0015](adr/0015-identidad-visual-y-librerias-de-interfaz.md).

## 1. Principios

1. **Celular primero.** Todo se usa con un dedo; lo que se toca mide al menos 44 px.
2. **Tocar para entender.** La gráfica responde al estudiante, y la fórmula cambia con ella.
3. **Una acción principal por tarjeta.** Es el único botón con fondo morado.
4. **El error enseña.** Una respuesta equivocada muestra una pista, sin rojo ni castigo.
5. **El color nunca va solo.** Siempre lo acompaña un ícono, un texto o una forma.
6. **Adivinar cuesta más que leer.** Se elige y luego se comprueba; tras un error hay que esperar 10, 20 y hasta 30 segundos con la pista a la vista. Los números escritos no esperan, y el docente tampoco.
7. **Lo que se proyecta se lee desde el fondo del aula.**

## 2. Base visual

| Elemento | Definición |
|---|---|
| Color principal | Morado `#6802c1`; en oscuro, `#c89bfa` |
| Acierto, pista, error | Verde, ámbar y rojo ladrillo |
| Estado de un tema | Verde con visto: completo. Ámbar con círculo: pendiente. Gris con candado: nada que hacer |
| Asíntota y otras rectas de referencia | Ámbar, siempre punteadas |
| Segunda y tercera línea de una gráfica | Azul verdoso y verde, con su nombre en la leyenda |
| Teoría | Fórmula en morado, idea clave en azul verdoso y error frecuente en ámbar, siempre con su nombre |
| Títulos y texto | Sora y Plus Jakarta Sans |
| Íconos | Lucide |

Los valores están al inicio de `apps/web/src/styles.css`. Ningún otro archivo de interfaz debe escribir colores; la excepción es la constancia, porque es una imagen.

### Peso de la descarga (25/12/2026)

| | Antes | Ahora |
|---|---|---|
| Al entrar (código y estilos, comprimidos) | 252 KB | 260 KB |
| Tipografías, una sola vez | — | 61 KB |
| Al abrir la primera gráfica | 232 KB | 232 KB |

## 3. Avance

- [x] Colores, tipografías e íconos, en claro y oscuro
- [x] Certificación: portada con avance, camino de fases con íconos y pistas en ámbar
- [x] Laboratorio: punto y asíntota que se arrastran, comparación con la curva inicial y valor resaltado en la fórmula
- [x] El diseño y los puntos que se arrastran, en las 14 certificaciones (25/12/2026). Los laboratorios sin gráfica usan solo controles
- [x] En pantallas anchas, laboratorio y retos lado a lado
- [x] Menú del docente con íconos: rejilla en el celular y una fila en pantallas anchas
- [x] Inicio del estudiante: saludo, una acción principal por tema y marca de «Completada»
- [x] «Predice y comprueba» en 15 laboratorios de 12 temas (25/12/2026)
- [x] «Notas» del docente: unidades como botones, resumen, filtros y tabla, que en el celular se ve como tarjetas (25/12/2026)
- [x] «Mis notas» del estudiante: una unidad a la vez, con la nota, el avance por ejercicio, el cálculo y sus entregas (25/12/2026)
- [ ] La responsable revisa el diseño en su celular
- [x] Inicio del docente: ruta de cuatro pasos (crear la sección, agregar estudiantes, abrir temas, revisar entregas) que marca el que toca (25/12/2026)
- [x] «Nueva sección» plegada cuando ya hay secciones
- [x] Menú del docente en el orden de uso: Preparar, En clase, Revisar y Administrar
- [x] Sección en dos vistas. «Estudiantes»: filas a lo ancho, buscador, cuántos ingresaron y alta de uno en uno. «Temas y fechas»: el estado de tareas y certificación en cada tema, y las fechas siempre a la vista
- [x] Temas del estudiante: separa «Certificación» (en clase) de «Tareas» (por su cuenta), con una casilla por ejercicio; lo cerrado no se lista
- [x] Ejercicios tipo cuestionario: uno a la vez, con navegación numerada; las fotos elegidas no se pierden al cambiar de ejercicio
- [x] «Mi avance»: un tramo por ejercicio; no muestra unidades sin trabajo ni temas abiertos
- [x] Calificar: la foto junto al formulario de la nota en pantallas anchas. Notas, Ejercicios, Certificaciones y En vivo aprovechan el ancho
- [x] «Lo siguiente» en el inicio del estudiante: lo que cierra antes; si empata, la certificación y el orden del curso
- [x] Inicio del estudiante en pestañas: «Mis temas», «Mis notas» y «Constancias»
- [x] «Mis temas» no crece con el curso: una unidad a la vez y cada tema en una línea que se despliega. «Lo siguiente» es la única acción destacada, y lo terminado no muestra acciones pendientes (26/12/2026)
- [ ] Probar el inicio del estudiante en un iPhone real
- [x] Reto por partes: en el celular se ve una a la vez; en pantallas anchas, la ayuda queda junto al reto
- [x] Laboratorios con barras, rectángulo que se estira y ecuación que se despeja paso a paso (tema 1)
- [x] Calificar en grupos, con el conteo de lo pendiente y lo calificado
- [x] Retos relámpago (ADR-0017): en el celular, la pregunta ocupa toda la pantalla y «Enviar respuesta» queda siempre a la vista; podio, puesto propio y repaso al terminar. Para el aula, una ventana de proyección aparte. Estilos en `apps/web/src/en-vivo.css` (25/12/2026)
- [x] Retos relámpago (ADR-0018): aviso a pantalla completa al abrirse la sala, barra fija si se deja para después, y resumen con aciertos, puesto y logro (26/12/2026)
- [x] Botón para elegir claro u oscuro; se recuerda en el dispositivo y, si no se elige, sigue al sistema
- [x] Revisión a 320 px de carrera, inicio, ejercicios y las 14 certificaciones con todas sus fases y retos: sin desborde, sin fórmulas cortadas, sin letra menor de 12 px y sin errores (antes de pasar a retos por partes). Se ajustaron la cabecera, los botones principales y el enlace del pie (25/12/2026)
- [x] «Clase»: unidades plegables, cuadraditos por reto, conectados (punto lleno o hueco) y en qué reto van (26/12/2026). Estilos en `apps/web/src/clase.css`
- [x] Tema 1: curiosidad, casos con meta, tarjetas flotantes para los términos y «Practica más» (26/12/2026). Estilos en `apps/web/src/certificacion.css`
- [x] Calculadora flotante que se pueda mover (26/12/2026)
- [x] «Cómo va el curso»: primero lo que se debe atender, con un botón para escribir al docente; después, secciones y temas (26/12/2026)

### Escribir respuestas en el celular
El teclado lo pone el celular, no la plataforma: la página solo puede pedir «teclado numérico», y según la marca ese teclado trae o no el signo menos. Por eso lo que haga falta para responder va en botones propios.

- `CampoNumero.tsx` es el único campo de respuesta numérica. Trae el botón «+/−», visible siempre para no delatar que la respuesta es negativa.
- Se aceptan coma o punto decimal, `S/`, `%` y el signo antes o después de `S/`.
- **Logaritmos:** hoy el estudiante escribe el resultado en decimales, no la expresión. Si un reto pide escribir `ln` o `log`, las teclas se agregan junto a este campo; para expresiones completas se evalúa MathLive, pospuesto en la ADR-0015. Falta además definir cómo se comparan expresiones equivalentes.

### Calculadora flotante
Está en las certificaciones (botón redondo, abajo a la derecha) y en los retos en vivo (barra de arriba, para no tapar «Enviar respuesta»). La lógica está en `packages/engine/src/calculadora.ts` y la ventana en `Calculadora.tsx`.

- Tiene ln, log, $e^{x}$, potencias, raíz y «Resp», el resultado anterior. El exponente se ve como exponente mientras se escribe.
- Se arrastra desde su barra; un toque en la barra la lleva arriba o abajo, y con teclado se mueve con las flechas. Nunca se sale de la pantalla. Cerrarla no borra la operación.
- «Pasar a mi respuesta» escribe el resultado, con hasta ocho decimales, en el campo numérico que se ve. En los retos en vivo no aparece, porque ahí se elige una alternativa.
- No se migraron de la versión anterior el tamaño, la transparencia, los decimales ni la guía inicial: se agregan si hacen falta.

### Referencias
- *Don't Make Me Think* (Steve Krug): cada pantalla se entiende sin explicación.
- *Refactoring UI* (Adam Wathan y Steve Schoger): jerarquía, espacio y color, escrito para quien programa.
- *Laws of UX* (Jon Yablonski): principios breves, como agrupar lo relacionado y mostrar pocas opciones.
- Las 10 heurísticas de Jakob Nielsen y las pautas WCAG 2.2: lista de control para revisar cada pantalla.

Los componentes siguen siendo propios (ADR-0015); no se agregó ninguna librería.

## 4. Innovaciones

### Construida: Predice y comprueba
La responsable la eligió el 25/12/2026. En el laboratorio, el botón «Predice» plantea un cambio (por ejemplo, la tasa pasa de 5 a 12). El estudiante sube o baja tres puntos por donde cree que pasará la curva y recién entonces la ve, con un comentario por punto.

- Se acepta como «muy cerca» un error de hasta el 8 % de la altura visible: importa la forma, no el cálculo exacto.
- No da XP ni usa el servidor. Lo respondido se recuerda en el dispositivo del estudiante, no en la vista del docente.
- Tiene final (26/12/2026): indica «Predicción 1 de 2», cierra con los aciertos y marca «Predice» como terminado. Repetir es opcional.
- Los puntos también se mueven con controles, para teclado y lector de pantalla.
- Hay dos predicciones por laboratorio. No está en los temas 6 y 7, porque ahí ninguna curva cambia.

En el tema 1, «Predice» parte de un caso y se responde eligiendo; la figura aparece después (26/12/2026). Mover puntos se conserva donde importa la forma de la curva.

La línea punteada gris de las gráficas se llama «Antes del cambio».

### Teoría general y ayuda del caso
En «Aprende» hay dos bloques, en este orden:

1. **Teoría:** lo que sirve para cualquier problema del tema. No se apoya en un solo tipo de caso. Se abre en el primer reto de cada fase.
2. **Para este reto:** lo propio del caso, con su relación en símbolos, un ejemplo resuelto y el error frecuente. Se abre desde el segundo reto.

### Piloto del tema 1: certificación guiada (26/12/2026)
Se activa con `guiado` en el contenido del tema. Hasta que la responsable lo apruebe, solo lo usa el tema 1.

- **Orden:** pregunta inicial, «Revisa tu base», teoría, ejemplo y reto. La portada, la pregunta y la teoría se reducen después del primer reto.
- **La ayuda disminuye:** ejemplo resuelto, después ejemplo para completar y, en el reto final, solo pistas.
- **Errores:** primero un mensaje sobre lo que pasó; la pista llega al segundo intento.
- **Laboratorio:** primero «Predice», después «Explora» con una meta. Hasta lograrla solo se mueven los controles necesarios. En el celular la gráfica sigue a la vista mientras se mueven.
- **Un botón principal por pantalla**; lo opcional va en botones secundarios.
- **Cierre «Dilo con tus palabras»:** sin nota. El texto se queda en el dispositivo.
- Contraste mínimo de 4.5 y botones de 44 px, medidos a 360, 768 y 1 366 px.

### Propuestas
Ninguna de estas está aprobada ni construida. Las que se aprueben pasan al backlog, con ADR si amplían el alcance.

| Propuesta | Qué aporta en clase | Carga para el sistema |
|---|---|---|
| **Modo proyectar.** La certificación en pantalla completa, con letra y gráfica grandes | El docente demuestra sin distracciones | Ninguna |
| **Semáforo.** El estudiante toca «lo entiendo», «tengo dudas» o «me perdí»; el docente ve solo los totales | Se sabe en segundos si conviene repetir | Muy baja: un dato por estudiante |
| **Dónde se traban.** Ya se ve en qué reto está cada quien; faltaría saber qué retos fallan más | Decide qué repasar en la sesión presencial | Baja: guardar los intentos y revisar el aviso de privacidad |
| **Repaso de 3 minutos.** Al entrar, dos o tres retos de temas anteriores | Ayuda a recordar entre semanas | Baja; requiere más certificaciones |
| **Gráfica compartida.** El docente mueve la curva y todos la ven en su celular | Clase virtual más viva | Media: usa el canal en vivo; conviene medirla antes |

Orden sugerido: Modo proyectar y Semáforo.
