# Encargo para Claude Code · Mejora pedagógica de Plataforma PM

Curso: Pensamiento Matemático (Derecho y Psicología) · Responsable: Flor Tapia · 26 de diciembre de 2026

## 1. Qué hay que lograr

1. Implementar el tema 1 (Ecuaciones lineales) con la nueva secuencia, ayudas, mensajes, laboratorios y estilo.
2. Contrastar la plataforma con la **guía de aprendizaje** y el sílabo: detectar qué falta y crear ejercicios similares.
3. Cuando Flor apruebe el tema 1, llevar la misma estructura a los demás temas.

**Para quién es:** estudiantes de Derecho y Psicología, muchos sin dominio matemático y con celular. Todo debe ser claro, pausado y con ejemplos.

**Origen de este documento:** se revisó la plataforma de prueba como usuario, desde la vista docente. No se vio el código, la guía de aprendizaje, la vista de estudiante ni la versión de celular. Si algo no coincide con el código, avisa antes de adaptarlo.

## 2. Reglas de trabajo

- Trabaja en una rama y publica solo en el entorno de prueba. Producción requiere el visto bueno de Flor.
- Respeta la arquitectura y los componentes existentes. No agregues dependencias sin justificarlo.
- Conserva los identificadores internos de los retos: cambia su orden, no su identidad.
- Antes de cambiar la base de datos, haz un respaldo y una migración reversible. Ningún estudiante debe perder avance ni XP.
- No uses datos reales de estudiantes en pruebas.
- Fórmulas siempre en LaTeX. Nunca el símbolo `^` a la vista del estudiante.
- Alternativas en orden aleatorio, como ahora.
- Detente al final de cada etapa, resume lo hecho y espera la aprobación.
- Mantén actualizada la sección 8, «Avances y pendientes».

**Si dos fuentes se contradicen**

| Tema | Manda |
|---|---|
| Qué contenidos entran, su orden oficial y su notación | Guía de aprendizaje y sílabo |
| Cómo se enseña: estructura, ayudas, mensajes y estilo | Este documento |
| Cualquier duda que cambie lo que verá el estudiante | Flor |

## 3. Etapas

### Etapa 0 · Diagnóstico, sin cambiar código

1. Lee el repositorio y ubica dónde están los temas, retos, laboratorios, práctica, banco de ejercicios y rondas en vivo.
2. Lee completa la guía de aprendizaje y el sílabo.
3. Crea `docs/matriz-cobertura.md` con una fila por contenido o tipo de ejercicio de la guía:

| Semana | Contenido o tipo de ejercicio | Página de la guía | Tema y reto en la plataforma | Estado | Propuesta |
|---|---|---|---|---|---|
| | | | | Cubierto / Parcial / Falta / Sobra | |

4. Señala también:
   - contenidos de la guía que no están en la plataforma;
   - contenidos de la plataforma que no están en la guía;
   - diferencias de orden, notación, fórmulas o redondeo;
   - conocimientos previos que la guía da por sabidos.
5. Revisa si hay estudiantes con avance guardado en el tema 1 y propón cómo conservarlo.

**Entrega:** matriz, lista de diferencias y plan técnico breve. **Detente y espera aprobación.** Los temas nuevos se proponen, no se agregan por cuenta propia.

### Etapa 1 · Tema 1

Implementa los anexos A al E, en este orden:

1. Secuencia y nombre de la fase 1.
2. «Revisa tu base», ejemplos para completar, pistas, cierre y textos nuevos.
3. Mensajes por cada error.
4. Laboratorios y gráficas.
5. Texto y estilo. Deben aplicarse desde los estilos comunes para que sirvan en todos los temas.
6. Rondas de «En vivo» del tema 1 según el nuevo orden. Los puntos por rapidez quedan como opción de la docente, desactivada al inicio.
7. Si la matriz mostró faltantes aprobados del tema 1, agrégalos según la sección 4.

**Detente.** Flor revisa el tema 1 en la plataforma de prueba.

### Etapa 2 · Temas 2, 3 y 4

Aplica la plantilla del anexo F, un tema a la vez. Para cada tema entrega primero el contenido en Markdown y, una vez aprobado, prográmalo.

### Etapa 3 · Temas 5 al 14

Igual que la etapa 2, unidad por unidad.

## 4. Ejercicios basados en la guía

Crea ejercicios **similares** a los de la guía, no copias. Conserva la habilidad y la dificultad; cambia el caso, los nombres y los números.

**Dónde van**

- **Retos:** solo si cubren una habilidad que falta. Mantén 9 retos por tema, salvo que Flor apruebe otra cantidad.
- **Practica más:** variantes con números distintos cada vez.
- **Banco de ejercicios:** casos completos para tareas. Meta por tema: al menos 2 de Derecho y 2 de Psicología, con niveles Básico e Intermedio. Revisa antes los que ya existen (el tema 1 tiene 12) para no repetirlos.

**Cada ejercicio incluye**

- Título, tema, carrera, nivel y semana.
- Habilidad que practica y ejercicio de la guía que lo inspira.
- Enunciado breve, con datos realistas y en soles cuando corresponda.
- Respuesta con unidades y tolerancia de redondeo.
- Solución: qué significa la incógnita, ecuación, pasos, comprobación e interpretación.
- Dos o tres errores frecuentes, cada uno con su mensaje.

**Ejemplo del formato esperado**

> **Sesiones de acompañamiento** · Tema 1 · Psicología · Básico
>
> Una psicóloga cobra S/ 80 por la evaluación inicial y S/ 50 por cada sesión. Una familia pagó S/ 480 en total. ¿Cuántas sesiones tuvo?
>
> - **Incógnita:** $x$ es el número de sesiones.
> - **Ecuación:** $80+50x=480$.
> - **Pasos:** $50x=400$, entonces $x=8$.
> - **Comprobación:** $80+50\cdot8=480$.
> - **Interpretación:** la familia tuvo 8 sesiones, además de la evaluación inicial.
> - **Error 9.6:** «Dividiste el total completo. Primero quita los 80 de la evaluación».
> - **Error 11.2:** «Sumaste los 80. Como ya están incluidos en el total, se restan».

**Cuidados**

- Ningún símbolo o término aparece antes de explicarse.
- Los números generados al azar deben dar respuestas razonables: sin personas u horas negativas ni decimales innecesarios.
- Si un caso toca temas sensibles, trátalo con respeto y sin detalles innecesarios.

## 5. Observaciones para los temas 2 al 14

En la revisión, los temas 2 al 14 no tenían pregunta inicial, explicación por reto, ejemplo resuelto, «Ten cuidado» ni «Practica más». Sí tenían teoría por fase, casos y laboratorios en parte de los retos.

| Tema | Qué revisar |
|---|---|
| 2. Ecuaciones cuadráticas | Empezar por leer las soluciones en la gráfica. Dejar el discriminante para después. Usa «utilidad» antes de que se explique en el tema 3 |
| 3. Ingreso, costo y utilidad | Es una aplicación de lo lineal. Propuesta: ubicarlo antes de cuadráticas |
| 4. Máximos y mínimos | Explicar $f(x)$ y la lectura de gráficas antes de pedir el vértice |
| 5. Sistemas: métodos | Tres métodos con un reto cada uno. Propuesta: sustitución y reducción como centrales; igualación como apoyo |
| 6. Dos incógnitas | Agregar una tabla «cantidad, valor de cada uno, total» para plantear |
| 7. Tres incógnitas | Hay casos poco ligados a las carreras: café, cultivos y estadio |
| 8. Modelado exponencial | Usa $e$ antes de explicarlo. Dominio, rango, $\mathbb{R}$ y asíntota llegan muy pronto. Empezar con la multa del $3\,\%$ en tabla y gráfica |
| 9. Crecimiento poblacional | El modelo con tope también usa $e$ antes de explicarlo |
| 10. Interés compuesto | Presentar primero la capitalización anual y después $n$ veces al año |
| 11. Interés continuo | Aquí se presenta $e$. Los casos que lo usan deberían venir después |
| 12. Logaritmos | Introducirlos como pregunta: «¿a qué exponente elevo?» |
| 13 y 14. Cálculo del tiempo | Mostrar el despeje completo, con un ejemplo por cada tipo de base |

**Condición:** cambiar el orden de los temas o reducir contenidos solo procede si la guía y el sílabo lo permiten. Incluye esas propuestas en la matriz para que Flor decida. Si no se puede mover un tema, agrega un puente breve antes.

**Propuesta adicional para la matriz:** un «tema 0» opcional con signos, porcentajes, despeje simple y lectura de gráficas.

## 6. Problema técnico observado

El 26 de diciembre, varios temas mostraron «No pudimos cargar la certificación. Revisa tu conexión y vuelve a abrirla» hasta recargar la página. Coincidió con cambios visibles en la interfaz, por lo que **podría** deberse a archivos de una versión anterior tras publicar otra. Confirma la causa. Si es esa, detecta la versión nueva y ofrece un botón «Actualizar» sin perder lo que el estudiante escribió.

## 7. Cuándo está terminado un tema

**Contenido**

- [ ] Cumple la plantilla y la lista de control del anexo F.
- [ ] Todas las respuestas, alternativas y mensajes se recalcularon con pruebas automáticas.
- [ ] La práctica se probó con muchos valores al azar, sin resultados absurdos.
- [ ] Cada contenido de la guía asignado al tema está cubierto o tiene una decisión registrada.

**Funcionamiento**

- [ ] El avance y los XP anteriores se conservan. El tema 1 sigue sumando 165 XP.
- [ ] «Revisa tu base» y «Dilo con tus palabras» no dan XP ni nota.
- [ ] Funcionan «Clase», «En vivo», «Ver avance», tareas y notas.
- [ ] Se acepta coma o punto decimal, y miles con o sin espacio.

**Pantalla**

- [ ] Se revisó a 360, 390, 768 y 1 366 px, sin desplazamiento horizontal de la página.
- [ ] En celular, la gráfica y su control se ven a la vez y los botones miden al menos 44 px.
- [ ] Funcionan el modo oscuro, el botón «Aa» y el teclado.
- [ ] El contraste del texto normal es de 4.5 o más en modo claro y oscuro.

**Entrega de cada etapa:** enlace de prueba, capturas en celular y computadora, resultado de las pruebas y lista de lo que Flor debe revisar.

## 8. Avances y pendientes

| Etapa | Estado | Fecha | Notas |
|---|---|---|---|
| 0. Diagnóstico y matriz de la guía | Listo | 27/12/2026 | [Matriz](matriz-cobertura.md) de los 14 temas |
| Aprobación de la etapa 0 | Aprobada | 26/12/2026 | Solo el tema 1, como piloto. Decisiones al final de la [matriz](matriz-cobertura.md) |
| 1. Tema 1 | Publicado en el ensayo | 27/12/2026 | Con los ajustes de la primera revisión |
| Aprobación del tema 1 y prueba con 3 a 5 estudiantes | Estructura aprobada | 27/12/2026 | Falta la prueba con estudiantes |
| 2. Temas 2, 3 y 4 | Construido, en revisión | 27/12/2026 | [Revisión](revision/unidad-1-temas-2-a-4.md) |
| 3. Temas 5 al 14 | Construido, en revisión | 27/12/2026 | Revisión de las unidades [2](revision/unidad-2-temas-5-a-7.md), [3](revision/unidad-3-temas-8-a-11.md) y [4](revision/unidad-4-temas-12-a-14.md) |

**Decisiones para Flor**

- [x] Contenidos de la guía que faltan en el tema 1: se agregan en la práctica y el banco.
- [ ] Contenidos de la guía que faltan en los temas 2 al 14: la propuesta está en la [matriz](matriz-cobertura.md).
- [ ] Orden de las unidades 1 y 3, según el sílabo.
- [ ] Tema 0 opcional.

---

# Anexos · Contenido del tema 1

## Anexo A. Secuencia

La columna «Antes era» indica el reto actual que se conserva o se mueve.

| Reto | Título | Antes era | Idea nueva | Ayuda | Retoma |
|---|---|---|---|---|---|
| 0 | Revisa tu base | No existía | Ninguna | Explicación inmediata | |
| 1.1 | El pago del investigador | 1.1 | Fijo más variable | Ejemplo completo | |
| 1.2 | Un terreno en litigio | 1.3 | De la expresión a la ecuación | Ejemplo completo | 1.1 |
| 1.3 | Porcentajes en una multiplicación | 1.2 | $1.18x$ y $0.80x$ | Ejemplo completo | |
| 2.1 | ¿Cuántas horas trabajó? | 2.3 | Restar y dividir | Ejemplo completo | 1.1 |
| 2.2 | El ancho del terreno | 2.1 | Ninguna: mismo método | Ejemplo para completar | 1.2 y 2.1 |
| 2.3 | Detecta el error de signo | 2.2 | $x$ en los dos lados | Ejemplo completo | 2.1 |
| 3.1 | La factura con impuesto | 3.1 | Volver atrás dividiendo | Ejemplo completo | 1.3 |
| 3.2 | ¿Ganancia sobre costo o venta? | 3.2 | Ninguna: combina ideas | Ejemplo para completar | 1.3 y 2.3 |
| 3.3 | Peritaje: ¿cuánto vale el equipo? | 3.3 | Fijo menos variable | Solo pistas | 1.1 y 2.1 |

**Regla para la ayuda**

- Idea nueva: ejemplo completo.
- Segunda vez: ejemplo con espacios para completar.
- Integración: solo pistas, con el botón «Necesito ver el ejemplo».

**Ruta visible en cada reto:** 1. Mira el ejemplo → 2. Resuelve tu reto → 3. ¿Quieres más? Laboratorio o práctica.

## Anexo B. Textos nuevos

### Reto 0 · Revisa tu base (sin nota y sin XP)

Texto inicial: «Tres preguntas rápidas. No llevan nota: sirven para saber qué repasar antes de empezar».

| Pregunta | Respuesta | Si falla |
|---|---|---|
| ¿Cuánto es $8-15$? | $-7$ | Tienes 8 y debes 15: todavía debes 7. Por eso es negativo. |
| ¿Cómo se escribe $18\,\%$ en decimal? | $0.18$ | Divide entre 100: $18\div100=0.18$. |
| ¿Cuánto es $200+90\cdot3$? | $470$ | Primero multiplica: $90\cdot3=270$. Después suma: $200+270=470$. |

### Reto 2.2 · Ejemplo para completar

> Resuelve $2x+18=30$.
>
> 1. Resta ▢ en los dos lados: $2x=$ ▢.
> 2. Divide los dos lados entre ▢: $x=$ ▢.
> 3. Comprueba: $2\cdot$ ▢ $+18=30$.

Respuestas: 18 y 12; 2 y 6; 6.

### Reto 3.2 · Ejemplo para completar

> Una librería compra un libro a S/ 30 y quiere ganar $25\,\%$ del precio de venta.
>
> 1. Precio es costo más ganancia: $p=30+$ ▢ $p$.
> 2. Resta la ganancia en los dos lados: ▢ $p=30$.
> 3. Divide: $p=$ ▢ soles.
> 4. Comprueba: gana 10, que es el $25\,\%$ de 40.

Respuestas: 0.25; 0.75; 40.

### Reto 3.2 · Caso con números nuevos

Una librería jurídica compra un formulario a S/ 12 y quiere ganar $20\,\%$ del precio de venta.

**Paso 1.** Si $p$ es el precio de venta, ¿qué ecuación es correcta?

- $p=12+0.20p$ ✓
- $p=12+0.20\cdot12$
- $p=12-0.20p$
- $p=12+0.20$

**Paso 2.** ¿A cuánto debe venderlo? Respuesta: S/ 15. Comprobación: gana 3, que es el $20\,\%$ de 15.

### Reto 3.3 · Peritaje

**Caso.** En una liquidación de bienes se discute el valor de unos equipos. Costaron S/ 12 500 y su vida útil es de 10 años. Pierden el mismo valor cada año. Ya pasaron 6 años y una parte dice que valen S/ 6 250.

**Pistas, de una en una**

1. ¿Qué cantidad no cambia? ¿Qué se repite cada año?
2. Recuerda al investigador: cobraba $500+60x$. Aquí el valor baja. ¿Qué signo usas?

| Paso | Pregunta | Respuesta |
|---|---|---|
| 1 | ¿Cuántos soles pierden cada año? | $\frac{12\,500}{10}=1\,250$ |
| 2 | ¿Qué expresión da su valor después de $t$ años? | $12\,500-1\,250t$ |
| 3 | ¿Cuánto valen después de 6 años? | $12\,500-7\,500=5\,000$ |
| 4 | ¿Al término de cuántos años valdrán S/ 2 500? | $1\,250t=10\,000$, entonces $t=8$ |
| 5 | ¿Qué valor recomiendas para la liquidación? | S/ 5 000 |

Alternativas del paso 2: $12\,500-1\,250t$ ✓ · $12\,500+1\,250t$ · $1\,250t$ · $11\,250t$

**La fórmula, al final:** «Lo que hiciste también se escribe $F=P\left(1-\frac{t}{U}\right)$. $P$ es el precio inicial, $t$ los años de uso, $U$ la vida útil y $F$ el valor que queda. Pruébala: $12\,500\left(1-\frac{6}{10}\right)=5\,000$».

### Cierre · Dilo con tus palabras (sin nota)

«Un compañero no entiende cómo dejar sola la $x$. Explícale en una o dos frases qué haces primero y por qué».

### Laboratorio · Nuevas preguntas de «Predice» (fase 2)

| Reto | Pregunta | Alternativas | Explicación |
|---|---|---|---|
| 2.1 | El investigador recibió S/ 2 000 en vez de S/ 1 400. ¿Cuántas horas más trabajó? | 10 ✓ · 20 · 33 | Son S/ 600 más y cada hora vale 60: $600\div60=10$ |
| 2.2 | El perímetro aumenta 20 m y el largo no cambia. ¿Cuánto aumenta el ancho? | 10 m ✓ · 20 m · 5 m | El aumento se reparte entre los dos anchos |

## Anexo C. Mensajes para cada error

### 1.1 · Correcta: $500+60x$

| Elige | Mensaje |
|---|---|
| $60(500+x)$ | Así los 500 también se multiplican por 60. Con 2 horas cobraría S/ 30 120. ¿Tiene sentido? |
| $500x+60$ | Así cobra 500 por cada hora. ¿Qué monto se paga una sola vez? |
| $560x$ | Así los 500 se cobran en cada hora. Con 2 horas serían 1 120. Calcula cuánto cobra en realidad. |

### 1.2 · Correcta: $2x+240=540$

| Elige | Mensaje |
|---|---|
| $x+120=540$ | Sumaste un ancho y un largo: es solo media vuelta. |
| $2x+120=540$ | Contaste los dos anchos, pero un solo largo. |
| $120x=540$ | Largo por ancho da el área. Aquí te dan la vuelta completa. |

### 1.3 · Porcentajes

| Error | Mensaje |
|---|---|
| $0.20x$ como precio final | Eso es lo que te descuentan. ¿Cuánto queda por pagar? |
| $0.80x$ como monto del descuento | Eso es lo que pagas. Te piden solo la parte que se quitó. |
| $1.18x$ en un descuento | $1.18x$ es mayor que $x$. Un descuento debe bajar el precio. |
| $0.80x$ o $0.20x$ al agregar $18\,\%$ | El resultado es menor que $x$, pero el precio subió. |

### 2.1 · Correcta: 15 horas

| Escribe | Mensaje |
|---|---|
| 23.33 | Dividiste los 1 400 completos. Primero quita los 500 fijos. |
| 31.67 | Sumaste los 500. Como ya están incluidos en el total, se restan. |
| 900 | Vas bien: es lo que se pagó por las horas. Falta dividir entre 60. |

### 2.2 · Correcta: 150 m

| Escribe | Mensaje |
|---|---|
| 270 | Dividiste antes de restar 240. |
| 300 | Ese es el valor de $2x$. Falta dividir entre 2. |
| 390 | Sumaste 240. Para deshacer una suma, se resta. |

### 2.3 · Correcta: $2x$ debía pasar restando; $x=5$

| Responde | Mensaje |
|---|---|
| $8$ debía pasar restando | El 8 está restando. Al sumar 8 en los dos lados desaparece de la izquierda: eso está bien. |
| Debía multiplicar ambos lados | No hace falta multiplicar. Mira qué pasó con cada término que cambió de lado. |
| No hay error | Mira $2x$: a la derecha está sumando. ¿Qué operación lo quita de ahí? |
| $x=15$ | Ese es el valor de $3x$. Falta dividir entre 3. |
| $x=2.14$ | Seguiste usando $7x$. Al corregir queda $5x-2x=3x$. |

### 3.1 · Correcta: S/ 500

| Responde | Mensaje |
|---|---|
| Sí: es quedarse con el $82\,\%$ | El $18\,\%$ se calculó sobre el valor sin impuesto, no sobre 590. |
| Debía multiplicar por $1.18$ | Así agregas el impuesto otra vez. Aquí quieres quitarlo. |
| Debía restar 18 soles | $18\,\%$ no son 18 soles: es una parte de una cantidad. |
| 483.80 | Comprueba: $483.80\cdot1.18\approx570.88$, no 590. |
| 696.20 | Agregaste el impuesto en vez de quitarlo. |

### 3.2 · Correcta: S/ 15

| Responde | Mensaje |
|---|---|
| $p=12+0.20\cdot12$ o 14.40 | Eso es ganar $20\,\%$ del costo. Te piden $20\,\%$ del precio de venta. |
| $p=12-0.20p$ o 10 | Así vendes por menos de lo que te costó. |
| $p=12+0.20$ o 12.20 | Sumaste 20 céntimos, no el $20\,\%$. |

### 3.3 · Peritaje

| Paso y respuesta | Mensaje |
|---|---|
| 1: 2 083.33 | Dividiste entre los años de uso. La pérdida se reparte en toda la vida útil. |
| 2: $12\,500+1\,250t$ | Así el equipo valdría más cada año. |
| 2: $1\,250t$ | Eso es lo que perdió, no lo que vale. |
| 2: $11\,250t$ | Así el valor se multiplica por los años. El precio inicial es fijo. |
| 3: 7 500 | Eso es lo que perdió en 6 años. Réstalo del precio inicial. |
| 4: 2 | Son los años que le quedarían de vida útil. Te piden los años desde la compra. |
| 5: S/ 6 250 | Sería el valor a los 5 años. Ya pasaron 6. |

**Después del segundo error se mantiene lo actual:** pista y paso a paso.

## Anexo D. Laboratorios

**Orden dentro de cada laboratorio:** Predice → Explora → Comprueba. Primero el estudiante apuesta, después mueve los controles y al final compara (secuencia predecir, observar y explicar, de White y Gunstone).

| Reto (nuevo orden) | Laboratorio | Decisión | Ajuste |
|---|---|---|---|
| 1.1 | Monto fijo y pago por hora | Aprobado con ajustes | Durante la meta solo se mueve «Horas». Después se libera el resto |
| 1.2 | Mide un terreno | Aprobado | Resaltar los cuatro lados al recorrer el perímetro |
| 1.3 | Subir y bajar un precio | Aprobado con ajustes | Cambiar $c=-25$ por los botones «Sube» y «Baja» más un porcentaje positivo |
| 2.1 y 2.2 | Despeja paso a paso | Aprobado con ajustes | Más ecuaciones y comprobación escrita. Quitar las imprentas |
| 2.3 | Despeja y las dos imprentas | Aprobado con ajustes | Datos nuevos para evitar costos negativos |
| 3.1 | Poner y quitar un impuesto | Cambiar la meta | La actual varía el impuesto y no practica la división entre 1.18 |
| 3.2 | Ganar sobre el costo o la venta | Aprobado | Ninguno de contenido |
| 3.3 | Un bien que pierde valor | Cambiar la meta | La actual se responde a simple vista |

**Textos nuevos**

- **2.3, imprentas:** «La imprenta A cobra S/ 5 por expediente. La B cobra S/ 2 por expediente más S/ 18 fijos. **Tu meta:** halla con cuántos expedientes pagas lo mismo». Respuesta: $5x=2x+18$, entonces $x=6$ y ambas cobran S/ 30. En «Predice», con 3 expedientes: A cobra 15 y B cobra 24. Paga menos en A.
- **3.1, impuesto:** «Una psicóloga recibió S/ 826 por un informe. El total ya incluye $18\,\%$ de impuesto. **Tu meta:** halla el valor sin impuesto». El impuesto queda fijo en $18\,\%$. Respuesta: S/ 700, porque $700\cdot1.18=826$.
- **3.3, bien usado:** «**Tu meta:** halla después de cuántos años la computadora vale S/ 800». Respuesta: 6 años, porque $3\,200-400\cdot6=800$.

**«Despeja»: mensajes que faltan**

- Movimiento válido que no ayuda (por ejemplo, sumar 7): «La igualdad sigue siendo cierta, pero la $x$ todavía no está más sola. ¿Qué número la acompaña?».
- Al terminar: pedir que escriba el valor de cada lado, no solo decirle que compruebe.

**Gráficas**

- [ ] Empezar los ejes en 0 cuando se mide tiempo, horas, dinero o cantidades. Hoy aparecen horas y años negativos.
- [ ] En 3.3, terminar la recta al final de la vida útil.
- [ ] En 3.3, limitar los años de uso a la vida útil elegida.
- [ ] Usar $=$ cuando el resultado es exacto. Hoy se lee $\approx2\,000.00$.
- [ ] Escribir «Horas» y «Soles» junto a los ejes, no en una línea aparte.
- [ ] Mantener visible la gráfica mientras se mueven los controles.
- [ ] Usar nombres en los controles. Reservar la letra para la incógnita: hoy aparecen $b$, $m$, $c$, $l$, $a$, $i$ y $g$.
- [ ] Unificar los miles: 3 200, no 3200.

## Anexo E. Texto y estilo

La paleta actual se conserva: el contraste de los textos medidos va de 4.6 a 17.7 (el mínimo recomendado para texto normal es 4.5).

| Elemento | Hoy | Propuesta |
|---|---|---|
| Título del reto | 16.8 px | 22 px |
| Título de la explicación | 17.6 px | 18 px |
| Pregunta del reto | 16.8 px | 18 px |
| Texto de lectura | 16 px, interlineado 1.5 | 17 px, interlineado 1.6 |
| Texto secundario | 13.6 y 14.4 px | 15 px |
| Números de los ejes | 12 px | 14 px |
| Mensajes bajo los controles | Centrados | Alineados a la izquierda |

**Un color por función**

| Función | Color |
|---|---|
| Acciones y elemento activo | Morado, solo aquí |
| Ejemplo resuelto | Fondo blanco con borde gris y etiqueta |
| Fórmula | Lila claro |
| Idea clave y caso del laboratorio | Azul verdoso |
| Cuidado y pregunta inicial | Ámbar |
| Correcto | Verde, siempre con ícono |

**Otros ajustes**

- [ ] El laboratorio dice «Caso para explorar» y el panel derecho, «Tu reto». Hoy los dos dicen «El caso» y son casos distintos.
- [ ] Contraer la pregunta inicial después de responderla y al pasar del primer reto.
- [ ] Reducir el encabezado morado a una franja desde el segundo reto.
- [ ] Mientras no se responda, «Comprobar» es el botón principal y «Siguiente reto» es secundario.
- [ ] Al lograr la meta, mostrar un solo mensaje. Hoy se repite la misma cuenta dos veces.
- [ ] Escribir los números dentro de una oración con la misma letra del texto y reservar la letra matemática para expresiones con $x$ y operaciones.

## Anexo F. Plantilla para los demás temas

1. **Pregunta inicial:** una situación con respuesta sorprendente. Vuelve en el cierre.
2. **Revisa tu base:** 3 preguntas sobre lo que ese tema da por sabido.
3. **Fase 1, Comprende:** reconocer y traducir. Casi sin cálculo.
4. **Fase 2, Resuelve:** del caso más parecido al ejemplo al más exigente. Cierra con «detecta el error».
5. **Fase 3, Aplica:** combina ideas ya vistas. Termina con un dictamen.
6. **Cierre:** pregunta inicial y «Dilo con tus palabras».

La fase 1 pasa a llamarse «Comprende» en todos los temas. En el tema 1 hoy se llama «Plantea».

**Cada reto lleva**

- Una explicación de 2 o 3 frases que empieza por la situación.
- Un ejemplo con números distintos a los del reto y con comprobación.
- Un «Ten cuidado» con el error más probable.
- Un mensaje para cada alternativa incorrecta.
- La fórmula después del ejemplo, con el significado de cada letra.

**Lista de control: un tema está listo cuando**

- [ ] Cada reto presenta una sola idea nueva, como máximo.
- [ ] Ningún símbolo aparece antes de explicarse.
- [ ] Cada reto de la fase 3 retoma algo de las fases 1 y 2.
- [ ] Los casos pertenecen a Derecho, Psicología o a la vida diaria del estudiante.
- [ ] Los números no compiten entre sí, como 5.20 y 0.20.
- [ ] La situación aparece en palabras y, cuando ayude, en tabla o gráfica antes que en fórmula.
- [ ] Todas las respuestas y los mensajes de error fueron recalculados.
