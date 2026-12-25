# Diseño visual y experiencia de uso

Guía viva de cómo se ve y se usa la plataforma, con avances y pendientes. Las librerías se deciden en la [ADR-0015](adr/0015-identidad-visual-y-librerias-de-interfaz.md).

## 1. Principios

1. **Celular primero.** Todo se usa con un dedo; lo que se toca mide al menos 44 px.
2. **Tocar para entender.** La gráfica responde al estudiante, y la fórmula cambia con ella.
3. **Una acción principal por tarjeta.** Es el único botón con fondo morado.
4. **El error enseña.** Una respuesta equivocada muestra una pista, sin rojo ni castigo.
5. **El color nunca va solo.** Siempre lo acompaña un ícono, un texto o una forma.
6. **Lo que se proyecta se lee desde el fondo del aula.**

## 2. Base visual

| Elemento | Definición |
|---|---|
| Color principal | Morado `#6802c1`; en oscuro, `#c89bfa` |
| Acierto, pista, error | Verde, ámbar y rojo ladrillo |
| Asíntota y otras rectas de referencia | Ámbar, siempre punteadas |
| Segunda y tercera línea de una gráfica | Azul verdoso y verde, con su nombre en la leyenda |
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
- [ ] La responsable revisa el diseño en su celular
- [ ] Inicio del docente: mostrar primero lo que espera su atención (entregas por calificar, temas por cerrar)
- [ ] Formularios del docente: plegar «Nueva sección» cuando ya hay secciones
- [ ] Inicio del estudiante: destacar «continúa donde te quedaste» cuando haya varios temas
- [ ] Retos relámpago: diseño propio para celular y para proyector (por ahora solo se agrandó la pregunta)
- [ ] Banco, calificación y notas: revisar pantalla por pantalla
- [ ] Botón para elegir claro u oscuro (hoy sigue al dispositivo)
- [ ] Calculadora flotante que se pueda mover

## 4. Innovaciones propuestas

Ninguna está aprobada ni construida. Las que se aprueben pasan al backlog, con ADR si amplían el alcance.

| Propuesta | Qué aporta en clase | Carga para el sistema |
|---|---|---|
| **Predice y comprueba.** Antes de ver la gráfica, el estudiante coloca puntos donde cree que pasará la curva; luego aparece la real | Obliga a pensar antes de mirar | Ninguna: ocurre en el celular |
| **Modo proyectar.** La certificación en pantalla completa, con letra y gráfica grandes | El docente demuestra sin distracciones | Ninguna |
| **Semáforo.** El estudiante toca «lo entiendo», «tengo dudas» o «me perdí»; el docente ve solo los totales | Se sabe en segundos si conviene repetir | Muy baja: un dato por estudiante |
| **Dónde se traban.** El docente ve qué retos fallan más en su sección | Decide qué repasar en la sesión presencial | Baja: guardar los intentos y revisar el aviso de privacidad |
| **Repaso de 3 minutos.** Al entrar, dos o tres retos de temas anteriores | Ayuda a recordar entre semanas | Baja; requiere más certificaciones |
| **Gráfica compartida.** El docente mueve la curva y todos la ven en su celular | Clase virtual más viva | Media: usa el canal en vivo; conviene medirla antes |

Orden sugerido: Predice y comprueba, Modo proyectar y Semáforo.
