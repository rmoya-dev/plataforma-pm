# Revisión · Unidad 4 · Temas 12, 13 y 14

Reúne lo que ve el estudiante, para revisarlo sin abrir la plataforma. Los textos salen del contenido del 27/12/2026; si algo cambia, manda la plataforma.

**Cómo revisar:** lee «Qué mirar primero» de cada tema. Para pedir un cambio, basta indicar el tema y el reto, por ejemplo: «tema 12, reto 1.2: cambiar el monto».

En todos los temas se conservan los 9 retos, sus respuestas correctas y los 165 XP.

## Tema 12. Logaritmos: modelado y gráfica

### Qué mirar primero

- [ ] **Inicio:** el logaritmo se presenta con la pregunta «¿a qué exponente elevo?».
- [ ] **Orden y casos:** sin cambios.
- [ ] **En vivo.** Rondas 2 y 3: dos repetían el modelo del caso final y una usaba una propiedad que el tema no explica.
- [ ] Las palabras y los casos, ¿son los que usas en clase?

### Pregunta inicial

Si doblas una hoja de papel por la mitad una y otra vez, el grosor se duplica cada vez. Imagina que pudieras doblarla sin límite: ¿cuántos dobleces harían falta para llegar a la Luna?

- Más de un millón
- Unos 1 000
- Unos 42 ✔

Una hoja mide $0.1$ mm y la Luna está a unos 384 000 km. Hay que preguntar: ¿a qué exponente elevo 2 para llegar a ese número? La respuesta es 42. Esa pregunta tiene nombre: logaritmo.

### Revisa tu base

1. ¿A qué exponente hay que elevar 2 para obtener 8? → **3**
2. Si $4\cdot(y-3)=20$, ¿cuánto vale $y$? → **8**
3. ¿Cuánto vale $10^{3}$? → **1000**

### Fase 1. Comprende

**¿A qué exponente elevo?** Hasta ahora conocías el exponente y calculabas la potencia. Ahora es al revés: conoces el resultado y buscas el exponente. Ese exponente se llama **logaritmo**. La **base** es la misma en las dos formas de escribirlo.

- $\log_b(a)=x\iff b^{x}=a$: «Logaritmo de $a$ en base $b$»: ¿a qué exponente elevo $b$ para obtener $a$?
- $\log_2(8)=3$, porque $2^{3}=8$.
- $\log(a)$ sin base escrita usa la base 10: $\log(100)=2$.
- $\ln(a)$ usa la base $e$, el número $2.718\ldots$ que ya conoces.
- Solo hay logaritmo de números positivos.

*El logaritmo deshace la potencia, igual que la división deshace la multiplicación.*

Para ampliar, «¿Por qué no hay logaritmo de cero?»: Preguntaría: ¿a qué exponente elevo 10 para obtener 0? $10^{-1}=0.1$, $10^{-2}=0.01$, $10^{-9}$ es diminuto, pero nunca llega a 0. No hay respuesta. Con un número negativo pasa lo mismo: una potencia de 10 siempre es positiva.

**Laboratorio «cambia la base y mueve la curva».** La curva es $\log_2(x)$. Vale 1 en $x=2$ y vale 3 en $x=8$, porque $2^{3}=8$.

- Predice: La base cambia de 2 a 10. ¿Qué pasa con la altura en $x=8$, que era 3? → Baja a menos de 1. Con base 10 hace falta un exponente menor que 1 para llegar a 8: $\log(8)\approx0.90$. A mayor base, menor exponente.
- Predice: Con base 2, la función cambia a $\log_2(x-3)$. ¿Desde dónde existe la curva? → Desde 3 hacia la derecha. Lo de dentro debe ser positivo: $x-3>0$. La línea punteada pasa a $x=3$ y la curva no la toca.
- Meta: Una función de base 5 debe existir solo para valores mayores que $-2$. Hay que lograr esto: mueve la base y la línea punteada hasta lograrlo. Al lograrlo se lee: «Es $\log_5(x+2)$: dentro se ve $+2$, pero el borde está en $-2$.»

#### Reto 1.1. Dos formas de decir lo mismo

Un psicólogo lee en un artículo que $\log_2(32)=5$.

- ¿Qué igualdad dice lo mismo? → $2^{5}=32$

Ejemplo de ayuda: Escribe $\log_3(81)=4$ como potencia. (1) La base es el número pequeño de abajo: 3. (2) El resultado del logaritmo es el exponente: 4. (3) Entonces $3^{4}=81$. Comprueba: $3\cdot3\cdot3\cdot3=81$.

Cuidado: La base no cambia de lugar: abajo en el logaritmo y abajo en la potencia.

#### Reto 1.2. La cadena de mensajes (Psicología social)

Un mensaje falso se duplica en cada ronda: lo tienen $2^{x}$ personas después de $x$ rondas.

- ¿En cuántas rondas llega a 64 personas? Calcula $\log_2(64)$. → **6**

Ejemplo de ayuda: Un hongo se triplica cada semana. ¿En cuántas semanas pasa de 1 a 243? Calcula $\log_3(243)$. (1) La pregunta es: ¿3 elevado a qué da 243? (2) Multiplica: 3, 9, 27, 81, 243. (3) Son cinco números: el exponente es 5. (4) Comprueba: $3^{5}=243$. Son 5 semanas.

Cuidado: No es una división: $243\div3=81$ responde otra pregunta.

#### Reto 1.3. ¿Dónde existe esta función?

Un modelo de atención usa la función $g(x)=\log(x-3)$.

- ¿Cuál es su dominio? → $x>3$

Ejemplo de ayuda: ¿Para qué valores existe $\log(x+5)$? (1) Lo de dentro debe ser positivo: $x+5>0$. (2) Resta 5: $x>-5$. (3) Prueba con $x=-5$: quedaría $\log(0)$, que no existe. (4) Prueba con $x=-4$: $\log(1)=0$. Sí existe.

Cuidado: El borde no se incluye: el signo es «mayor que», no «mayor o igual».

### Fase 2. Resuelve

**Bajar el exponente.** Para **despejar** una incógnita que está en el exponente se aplica logaritmo a los dos lados. Así el exponente baja y queda multiplicando. La calculadora trae dos teclas: $\log$ y $\ln$, el **logaritmo natural**. Para dividir dos logaritmos sirve cualquiera, si usas la misma arriba y abajo.

- $b^{x}=a\;\Rightarrow\;x=\dfrac{\ln(a)}{\ln(b)}$: Logaritmo del resultado, dividido entre el logaritmo de la base.
- $e^{x}=a\;\Rightarrow\;x=\ln(a)$: Con base $e$ es más corto, porque $\ln(e)=1$.
- Primero deja sola la potencia. Recién después aplica logaritmo.
- Si la incógnita está dentro del logaritmo, pasa a potencia: $\log(x)=2$ es $x=10^{2}$.
- Comprueba siempre: reemplaza tu respuesta en la ecuación.

*Dividir dos logaritmos no es lo mismo que el logaritmo de una división.*

Para ampliar, «¿Por qué baja el exponente?»: $\log(100)=2$ y $\log(100^{3})=\log(1\,000\,000)=6$. Elevar al cubo multiplicó el logaritmo por 3: $\log(100^{3})=3\cdot\log(100)$. Eso pasa siempre: $\ln(b^{x})=x\cdot\ln(b)$.

**Laboratorio «busca el exponente».** Buscas el exponente de $3^{x}=8$. Es casi $1.89$: más que 1, porque $3^{1}=3$, y menos que 2, porque $3^{2}=9$.

- Predice: El resultado sube de 8 a 16: el doble. ¿Qué pasa con el exponente? → Sube un poco: a $2.52$. Duplicar el resultado solo suma $0.63$ al exponente. El resultado corre; el exponente camina.
- Predice: El resultado vuelve a 8, pero la base baja de 3 a 2. ¿Cuál es ahora el exponente? → Exactamente 3. $2^{3}=8$. Con una base más chica hace falta un exponente mayor.
- Meta: Un rumor se multiplica por 4 cada día. Hay que lograr esto: pon la base en 4 y halla el resultado que se logra justo en 2 días. Al lograrlo se lee: «$4^{2}=16$, así que $\log_4(16)=2$.»

#### Reto 2.1. Primero, deja sola la potencia

Resuelve la ecuación $5\,(3^{x}-6)=10$.

- ¿Cuánto vale $3^{x}$? → **8**
- Calcula $x$, con 2 decimales. → **1.89**

Ejemplo de ayuda: Resuelve $3\,(2^{x}+1)=33$. (1) El 3 multiplica a todo: divide. $2^{x}+1=11$. (2) Resta 1: $2^{x}=10$. La potencia quedó sola. (3) Aplica $\ln$ a los dos lados: $x\cdot\ln(2)=\ln(10)$. (4) Divide: $x=\dfrac{\ln(10)}{\ln(2)}\approx3.32$. (5) Tiene sentido: $2^{3}=8$ y $2^{4}=16$; el 10 está en medio.

Cuidado: No apliques logaritmo mientras haya algo sumando o multiplicando a la potencia.

#### Reto 2.2. La incógnita dentro del logaritmo

Resuelve $\log(x+1)=2$.

- ¿Cuánto vale $x$? → **99**

Ejemplo de ayuda: Resuelve $\log(x-4)=3$. (1) Pasa a potencia: $x-4=10^{3}$. (2) Calcula: $x-4=1\,000$. (3) Suma 4: $x=1\,004$. (4) Comprueba: $1\,004-4=1\,000$ es positivo y $\log(1\,000)=3$.

Cuidado: Al final comprueba que lo de dentro sea positivo.

#### Reto 2.3. Detecta el error del asistente (Derecho)

Para resolver $1.05^{t}=1.5$, un asistente escribe $t=\dfrac{1.5}{1.05}\approx1.43$.

- ¿Qué debió hacer? → Aplicar logaritmo: $t=\dfrac{\ln(1.5)}{\ln(1.05)}\approx8.31$

Ejemplo de ayuda: Para $1.10^{t}=2$, alguien responde $t=1.82$. ¿Está bien? (1) Reemplaza: $1.10^{1.82}\approx1.19$. Debía dar 2. (2) Dividió 2 entre $1.10$. Eso deshace una multiplicación, no una potencia. (3) Correcto: $t=\dfrac{\ln(2)}{\ln(1.10)}\approx7.27$. (4) Comprueba: $1.10^{7.27}\approx2$.

Cuidado: Dividir dos logaritmos no es lo mismo que el logaritmo de una división.

### Fase 3. Aplica

**Cambios rápidos al inicio y lentos después.** Una función con **logaritmo** cambia mucho al comienzo y cada vez menos. Así se comporta el olvido: por eso conviene registrar pronto un testimonio.

- $f(t)=80-17\log(t+1)$: 80 es el valor al inicio, porque $\log(1)=0$. El 17 dice qué tan rápido baja.
- Valor inicial: usa $t=0$.
- Para hallar un tiempo: deja solo el logaritmo y pásalo a potencia de 10.
- Si el modelo usa $e$: deja sola la potencia y aplica $\ln$.
- Un modelo solo vale en el intervalo que indica.

*Un modelo de promedios orienta, pero no decide sobre una persona.*

**Laboratorio «sigue el recuerdo mes a mes».** Un grupo estudia un caso y rinde el mismo examen cada mes. Su puntaje sigue $f(t)=90-20\log(t+1)$. Empieza en 90 y al primer mes baja a 84.

- Predice: En el primer mes bajó 6 puntos. ¿Qué puntaje tiene a los 9 meses? → 70. $90-20\log(10)=90-20=70$. Se olvida mucho al inicio y después cada vez menos.
- Predice: A los 9 meses el puntaje es 70. ¿Cuánto baja entre el mes 11 y el mes 12? → Menos de 1 punto. Baja unos $0.7$ puntos. La mayor pérdida ya pasó: el primer mes es el más importante.
- Meta: El equipo quiere repasar el caso antes de que el promedio baje de 75. Hay que lograr esto: halla el primer mes en que ya está por debajo de 75. Al lograrlo se lee: «En el mes 5 ya es $74.4$: hay que repasar a más tardar en el mes 4.»

#### Reto 3.1. El puntaje al terminar el curso

Un grupo rinde el mismo examen cada mes para medir cuánto recuerda. Su puntaje promedio es $f(t)=80-17\log(t+1)$, con $t$ en meses y $0\leq t\leq12$.

- ¿Cuál fue el puntaje promedio al inicio, cuando $t=0$? → 80 puntos

Ejemplo de ayuda: Un puntaje sigue $g(t)=50+12\log(t+1)$. ¿Cuánto vale al inicio? (1) Reemplaza: $g(0)=50+12\log(0+1)$. (2) Dentro queda 1: $\log(1)=0$. (3) $g(0)=50+12\cdot0=50$ puntos.

Cuidado: Primero el logaritmo, después la multiplicación y al final la suma o resta.

#### Reto 3.2. ¿Cuándo tomar la siguiente dosis? (Psicología)

La cantidad de un medicamento en el organismo es $C(x)=75\,e^{-0.3x}$ miligramos después de $x$ horas. La siguiente dosis se da cuando quedan 10 mg.

- ¿Después de cuántas horas? Usa 2 decimales. → **6.72**

Ejemplo de ayuda: Un medicamento sigue $C(x)=60e^{-0.2x}$. ¿Cuándo quedan 15 mg? (1) Iguala: $60e^{-0.2x}=15$. (2) Divide entre 60: $e^{-0.2x}=0.25$. (3) Aplica $\ln$: $-0.2x=\ln(0.25)\approx-1.3863$. (4) Divide entre $-0.2$: $x\approx6.93$ horas.

Cuidado: Divide la cantidad final entre la inicial, no al revés: queda menos de lo que había.

#### Reto 3.3. Peritaje: ¿cuánto recuerda el testigo?

Un equipo pericial estudió cuánto se recuerda de un hecho: $f(t)=80-17\log(t+1)$ puntos después de $t$ meses. El equipo revisa con cuidado especial todo relato tomado cuando el promedio ya bajó de 63 puntos. En tu caso, el testigo declaró a los 12 meses.

- ¿Cuál es el puntaje promedio a los 12 meses? Usa 1 decimal. → **61.1**
- Para saber cuándo el promedio fue 63, se resuelve $80-17\log(t+1)=63$. ¿Cuánto vale $\log(t+1)$? → **1**
- ¿En qué mes el promedio fue de 63 puntos? → **9**
- ¿Qué concluye tu informe? → Pasó el límite: se revisa con cuidado especial

Ejemplo de ayuda: Otro estudio usa $h(t)=90-15\log(t+1)$. ¿Cuánto vale a los 5 meses y cuándo baja a 60? (1) A los 5 meses: $90-15\log(6)\approx90-15\cdot0.7782\approx78.3$. (2) Iguala a 60: $90-15\log(t+1)=60$, es decir, $-15\log(t+1)=-30$. (3) Divide: $\log(t+1)=2$. (4) Pasa a potencia: $t+1=10^{2}=100$. Entonces $t=99$ meses.

Cuidado: El modelo describe un promedio. No dice qué recuerda una persona en particular.

### Cierre

Sin usar la palabra «logaritmo», explícale a alguien en una o dos frases qué pregunta responde $\log_2(32)$ y cuál es la respuesta.

### Glosario

- **logaritmo:** Es el exponente que hace falta. $\log_2(8)$ pregunta: ¿a qué exponente elevo 2 para obtener 8?
- **base:** Es el número que se eleva. En $\log_2(8)$ la base es 2, la misma que en $2^{3}=8$.
- **logaritmo natural:** Es el que tiene como base el número $e$. Se escribe $\ln$ y tiene su propia tecla.
- **dominio:** Son los valores de $x$ que la función acepta.
- **asíntota vertical:** Es una recta vertical a la que la curva se acerca sin tocarla.
- **despejar:** Es dejar sola a la incógnita, deshaciendo una operación a la vez.

## Tema 13. Interés compuesto: periodo de tiempo

### Qué mirar primero

- [ ] **Despeje:** la teoría lo muestra línea por línea, con un ejemplo completo.
- [ ] **Orden y casos:** sin cambios.
- [ ] **En vivo.** Rondas 1 a 5: capital y monto se escriben $C$ y $M$, como en la certificación, y cuatro preguntas cambiaron de números.
- [ ] Las palabras y los casos, ¿son los que usas en clase?

### Pregunta inicial

Dos personas invierten a la misma tasa. Una pone S/ 100 y la otra, un millón. ¿Quién duplica antes su dinero?

- Quien puso un millón
- Quien puso S/ 100
- Las dos a la vez ✔

Las dos tardan lo mismo. Duplicar es multiplicar por 2, y eso depende de la tasa, no de cuánto pusiste. Con 7 % anual son unos 10 años para cualquiera. Lo que sí cambia es cuántos soles gana cada una.

### Revisa tu base

1. Si pones S/ 4 000 y quieres llegar a S/ 6 000, ¿por cuánto debe multiplicarse tu dinero? → **1.5**
2. Un cálculo da 24 trimestres. ¿Cuántos años son? → **6**
3. En $2^{x}=32$, ¿cuánto vale $x$? → **5**

### Fase 1. Comprende

**Ahora la incógnita es el tiempo.** Es la misma fórmula del interés compuesto. Antes conocías el tiempo y buscabas el **monto**; ahora conoces la meta y buscas cuánto tarda. El tiempo está en el exponente. Para bajarlo usas lo que aprendiste en el tema anterior: el **logaritmo**.

- $C\,(1+r)^{t}=M$: Capitaliza una vez al año: $t$ son los años.
- $t=\dfrac{\ln(M/C)}{\ln(1+r)}$: Primero divide la meta entre el capital. Después, los logaritmos.
- Divide entre el capital: $(1+r)^{t}=\dfrac{M}{C}$.
- Aplica $\ln$ a los dos lados: el exponente baja.
- Divide entre el logaritmo de la base.
- Comprueba: reemplaza el tiempo en la fórmula.

*Primero deja sola la potencia. Recién después aplica el logaritmo.*

Para ampliar, «Un despeje completo, línea por línea»: S/ 2 000 al 6 % anual, meta S/ 5 000: $2\,000\,(1.06)^{t}=5\,000$. Divide entre 2 000: $(1.06)^{t}=2.5$. Aplica $\ln$: $t\cdot\ln(1.06)=\ln(2.5)$. Divide: $t=\dfrac{0.916291}{0.058269}\approx15.73$ años.

**Laboratorio «busca cuándo llega a la meta».** Dejas S/ 10 000 al 5 % anual. Para llegar a S/ 15 000 necesitas unos $8.31$ años.

- Predice: La meta sube de S/ 15 000 a S/ 20 000: son otros 5 000. ¿Cuánto tardas en total? → Unos 14.2 años. Los segundos 5 000 llegan más rápido que los primeros: en 5.9 años en vez de 8.31. Ya hay más dinero trabajando.
- Predice: La meta vuelve a S/ 15 000, pero la tasa sube de 5 % a 10 %. ¿Cuánto tardas? → Un poco más de la mitad: 4.25 años. Con el doble de tasa el tiempo baja casi a la mitad, no exactamente. Por eso se calcula.
- Meta: Una familia tiene S/ 10 000 y necesita S/ 18 000 en 10 años o menos. Hay que lograr esto: pon la meta en 18 y halla la tasa más baja que lo logra. Al lograrlo se lee: «Con 7 % lo logra en 8.69 años. Con 6 % tardaría 10.09: se pasa por un mes.»

#### Reto 1.1. El ahorro de don Aurelio

Don Aurelio tiene S/ 10 000 y quiere llegar a S/ 15 000. Con una tasa de 5 % anual, la ecuación es $(1.05)^{t}=1.5$.

- ¿Por qué no se despeja $t$ con una resta o una división? → Porque $t$ está en el exponente y hace falta el logaritmo

Ejemplo de ayuda: Compara $1.05+t=1.5$, $1.05\cdot t=1.5$ y $t^{2}=1.5$. (1) En la primera, $t$ suma: se resta $1.05$. (2) En la segunda, $t$ multiplica: se divide entre $1.05$. (3) En la tercera, $t$ está abajo, como base: se saca raíz. (4) Si $t$ estuviera arriba, ninguna de las tres serviría.

Cuidado: Reemplaza tu respuesta en la ecuación: es la forma más rápida de saber si sirve.

#### Reto 1.2. ¿Qué error cometió el asistente? (Derecho)

Un estudio jurídico debe hallar $\ln\left(\dfrac{30\,000}{25\,000}\right)$. Su asistente escribe $\dfrac{\ln(30\,000)}{\ln(25\,000)}\approx1.0180$.

- ¿Cómo se corrige? → Dividir primero: $\ln(1.2)\approx0.1823$

Ejemplo de ayuda: Calcula $\ln\left(\dfrac{800}{200}\right)$ y compáralo con $\dfrac{\ln(800)}{\ln(200)}$. (1) Divide dentro: $800\div200=4$. (2) Aplica una vez: $\ln(4)\approx1.3863$. (3) Lo otro da $6.6846\div5.2983\approx1.2616$. No es lo mismo. (4) Con una resta sí coincide: $6.6846-5.2983=1.3863$.

Cuidado: Simplifica siempre la división antes de tocar la tecla $\ln$.

#### Reto 1.3. ¿Cuándo se duplica?

Una consultora psicológica deposita S/ 1 000 al 4 % anual, con capitalización anual. Quiere saber cuándo tendrá S/ 2 000.

- Calcula el tiempo en años, con 2 decimales. → **17.67**

Ejemplo de ayuda: S/ 3 000 al 5 % anual, con capitalización anual. ¿Cuándo serán S/ 9 000? (1) Plantea: $3\,000\,(1.05)^{t}=9\,000$. (2) Divide entre 3 000: $(1.05)^{t}=3$. (3) Aplica $\ln$: $t\cdot\ln(1.05)=\ln(3)$. (4) Divide: $t=\dfrac{1.098612}{0.048790}\approx22.52$ años.

Cuidado: Usa al menos 5 decimales en los logaritmos, o escribe toda la cuenta de una vez.

### Fase 2. Calcula

**El tiempo sale en periodos.** Si el banco capitaliza varias veces al año, se usa la **tasa por periodo**. El resultado sale en esa unidad: meses, trimestres o semestres. Fíjate en algo más: al dividir la meta entre el **capital**, solo importa cuántas veces crece el dinero.

- $i=\dfrac{r}{n}$: Tasa por periodo: la anual repartida entre las $n$ capitalizaciones.
- $\text{periodos}=\dfrac{\ln(M/C)}{\ln(1+i)}$: Divide el resultado entre $n$ para tener años.
- Si se duplica, $\dfrac{M}{C}=2$. Si se triplica, 3.
- El tiempo para duplicar no depende del capital.
- Triplicar tarda más que duplicar, pero no el doble.

*Un resultado sin unidad no sirve: 26 trimestres y 26 años son cosas muy distintas.*

Para ampliar, «¿Y si capitaliza continuamente?»: La fórmula es $C\,e^{r\,t}=M$. Divide: $e^{r\,t}=\dfrac{M}{C}$. Aplica $\ln$: como $\ln(e)=1$, queda $r\cdot t=\ln\left(\dfrac{M}{C}\right)$. Divide entre la tasa. Para duplicar al 5 %: $t=\dfrac{\ln(2)}{0.05}\approx13.86$ años.

**Laboratorio «¿el capital cambia el tiempo?».** Dejas S/ 2 000 al 6 % anual. Se duplican en unos 11.90 años.

- Predice: En vez de S/ 2 000 dejas S/ 5 000, a la misma tasa. ¿Cuándo se duplican? → En el mismo tiempo. También en 11.90 años. La meta pasó a S/ 10 000: creció igual que el capital.
- Predice: Dejas S/ 2 000, pero la tasa pasa de 6 % a 12 %. ¿Cuándo se duplican? → En unos 6.1 años. La tasa sí cambia el tiempo. La regla del 70 lo anticipa: $70\div12\approx5.8$.
- Meta: Un estudio jurídico quiere duplicar su fondo de reserva en 8 años o menos. Hay que lograr esto: halla la tasa más baja que lo permite. Al lograrlo se lee: «Con 10 % se duplica en $7.27$ años, tenga el estudio poco o mucho dinero.»

#### Reto 2.1. ¿El que tiene más duplica antes?

Manuel invierte S/ 500 y Rosa S/ 50 000, ambos al 3.25 % anual con capitalización anual.

- ¿Quién duplica primero su dinero? → Los dos tardan lo mismo

Ejemplo de ayuda: Luis tiene S/ 200 y Ana S/ 7 000, al 5 % anual. ¿Quién triplica antes? (1) Luis: $200\,(1.05)^{t}=600$. Al dividir: $(1.05)^{t}=3$. (2) Ana: $7\,000\,(1.05)^{t}=21\,000$. Al dividir: $(1.05)^{t}=3$. (3) Compara las dos ecuaciones que quedaron.

Cuidado: Una meta más grande en soles no siempre es una meta más lejana.

#### Reto 2.2. La meta de María

María tiene S/ 8 000 y quiere llegar a S/ 12 000. Su tasa es 6.35 % anual con capitalización trimestral.

- ¿Cuántos trimestres necesita? Usa 2 decimales. → **25.74**
- ¿Cuántos años son? Usa 2 decimales. → **6.44**

Ejemplo de ayuda: S/ 5 000 al 6 % anual, con capitalización mensual. ¿Cuándo serán S/ 7 000? (1) División: $\dfrac{7\,000}{5\,000}=1.4$. (2) Tasa por mes: $\dfrac{0.06}{12}=0.005$. (3) Meses: $\dfrac{\ln(1.4)}{\ln(1.005)}\approx67.46$. (4) Años: $67.46\div12\approx5.62$.

Cuidado: Escribe la unidad junto a cada resultado: 67 meses no son 67 años.

#### Reto 2.3. Detector de promesas (Derecho del consumidor)

Revisas tres volantes que ofrecen multiplicar el dinero.

- ¿Cada promesa es posible o exagerada? → «Con 6 % anual, tu dinero se duplica en 12 años»: Posible; «Con 8 % anual, tu dinero se triplica en 10 años»: Exagerada; «Con 24 % anual, capitalizable cada mes, tu dinero se duplica en 3 años»: Posible

Ejemplo de ayuda: «Con 5 % anual, tu dinero se duplica en 10 años». ¿Es posible? (1) Tiempo real: $\dfrac{\ln(2)}{\ln(1.05)}\approx14.21$ años. (2) Promete 10, que es menos. (3) En 10 años el dinero solo se multiplica por $1.05^{10}\approx1.63$. (4) Es exagerada.

Cuidado: Si capitaliza cada mes, usa la tasa mensual y convierte los meses a años.

### Fase 3. Aplica

**La mejor oferta es la que llega antes.** Cuando la meta es fija, no comparas montos: comparas tiempos. Cada oferta sale en su propio **periodo**, así que primero conviértelas todas a años.

- Lee bien la meta: «el interés es el triple» no es lo mismo que «el monto es el triple».
- Calcula el tiempo de cada oferta en sus periodos.
- Convierte todo a años.
- Recomienda la de menor tiempo, con cifras.

*En los tiempos gana el número menor.*

**Laboratorio «carrera hacia el doble».** Tienes S/ 10 000 y quieres llegar a S/ 20 000. La Caja Mensual paga 9 % y capitaliza cada mes: tarda unos $7.73$ años. La Caja Anual capitaliza una vez al año.

- Predice: La Caja Anual también ofrece 9 %. ¿Cuál llega antes al doble? → La Mensual, por unos 4 meses. La Anual tarda $8.04$ años. Con la misma tasa, capitalizar más seguido acorta un poco el tiempo.
- Predice: La Caja Anual sube a 10 %. ¿Y ahora? → Llega antes la Anual. Tarda $7.27$ años. Un punto más de tasa vale más que capitalizar cada mes.
- Meta: La Caja Anual quiere llegar antes que la Mensual pagando lo menos posible. Hay que lograr esto: halla la tasa más baja con la que gana la carrera. Al lograrlo se lee: «Con $9.4$ % llega antes, por muy poco. Por eso no basta mirar cuál tasa es más alta.»

#### Reto 3.1. Una frase con trampa

Un cliente pregunta: «¿Cuánto falta para que el interés ganado sea el triple de lo que deposité?».

- ¿Qué valor de $\dfrac{M}{C}$ usas? → 4: el capital más tres veces el capital

Ejemplo de ayuda: «¿Cuándo el interés será igual a lo que deposité?» (1) Supón un depósito de S/ 100. (2) Interés igual a lo depositado: S/ 100. (3) Monto: $100+100=200$. (4) Entonces $\dfrac{M}{C}=\dfrac{200}{100}=2$.

Cuidado: Subraya en la pregunta si habla del interés o del dinero total.

#### Reto 3.2. Empezar antes

Dos amigas invierten la misma cantidad a la misma tasa y sin retirar nada. Una empieza a los 25 años y la otra a los 35. Ambas revisan su cuenta a los 60.

- ¿Qué ocurre? → Tiene más la que empezó a los 25

Ejemplo de ayuda: Dos hermanos ponen S/ 1 000 al 6 %. Uno lo deja 10 años y el otro, 20. (1) 10 años: $1\,000\,(1.06)^{10}\approx1\,790.85$. (2) 20 años: $1\,000\,(1.06)^{20}\approx3\,207.14$. (3) El doble de tiempo no da el doble de interés: da mucho más.

Cuidado: Si las dos ponen lo mismo, el capital no cambia quién gana.

#### Reto 3.3. Dictamen: la reparación civil

Una abogada debe consignar S/ 60 000 y necesita llegar a S/ 90 000 lo antes posible para pagar una reparación civil. Tres entidades responden.

- ¿Cuántos años tarda? Usa 2 decimales. → **7.71**
- ¿Cuántos años tarda? Usa 2 decimales. → **7.6**
- ¿Cuántos años tarda? Usa 2 decimales. → **7.75**
- ¿Qué entidad recomiendas? → La Cooperativa Sol: llega antes a la meta

Ejemplo de ayuda: S/ 20 000 deben llegar a S/ 25 000. Entidad 1: 6 % anual. Entidad 2: 5.9 % con capitalización mensual. (1) División para las dos: $25\,000\div20\,000=1.25$. (2) Entidad 1: $\dfrac{\ln(1.25)}{\ln(1.06)}\approx3.83$ años. (3) Entidad 2: $\dfrac{\ln(1.25)}{\ln\left(1+\frac{0.059}{12}\right)}\approx45.50$ meses. (4) En años: $45.50\div12\approx3.79$. Llega antes la segunda.

Cuidado: Aquí gana el menor número: es un tiempo, no un monto.

### Cierre

Alguien te dice: «si pongo el doble de dinero, duplico en la mitad del tiempo». Explícale en una o dos frases por qué no es así.

### Glosario

- **capital:** Es el dinero que se pone al inicio. Se escribe $C$.
- **monto:** Es el dinero que se quiere tener al final. Se escribe $M$.
- **periodo:** Es el tiempo entre una capitalización y la siguiente: un mes, un trimestre, un año.
- **tasa por periodo:** Es la parte de la tasa anual que se paga en cada periodo. Se escribe $i$.
- **logaritmo:** Es el exponente que hace falta. Sirve para bajar una incógnita que está en el exponente.

## Tema 14. Crecimiento poblacional: cálculo del tiempo

### Qué mirar primero

- [ ] **Despeje:** hay un ejemplo para cada tipo de modelo: el que crece, el que baja, con base $e$ y con tope.
- [ ] **Orden y casos:** sin cambios.
- [ ] Las palabras y los casos, ¿son los que usas en clase?

### Pregunta inicial

Una cadena de noticias falsas se duplica cada hora. Tardó 10 horas en llegar a 1 000 personas. Si todo sigue igual, ¿cuánto más tardará en llegar a un millón?

- Unas 10 000 horas
- Unas 100 horas
- Otras 10 horas ✔

Otras 10 horas. Duplicarse 10 veces es multiplicar por 1 024, casi 1 000. Así pasa de 1 a 1 000 y de 1 000 a un millón en el mismo tiempo. Por eso, frente a un rumor, cada hora cuenta.

### Revisa tu base

1. Si $5\cdot2^{x}=80$, ¿cuánto vale $2^{x}$? → **16**
2. Si $e^{x}=1$, ¿cuánto vale $x$? → **0**
3. Una población pierde 4 % cada año. ¿Qué porcentaje queda después de un año? → **96**

### Fase 1. Comprende

**De «¿cuántos?» a «¿cuándo?».** En el tema de poblaciones conocías el tiempo y calculabas la cantidad. Ahora es al revés: conoces la cantidad final y buscas el tiempo. La incógnita está en el exponente. Se despeja igual que en el interés compuesto: con el **logaritmo**.

- $N_0\cdot b^{x}=N$: $N_0$ es la población inicial, $b$ el factor y $N$ la cantidad buscada.
- $x=\dfrac{\ln(N/N_0)}{\ln(b)}$: Primero divide la final entre la inicial. Después, los logaritmos.
- Escribe la ecuación con los datos del texto.
- Divide entre la población inicial para dejar sola la potencia.
- Aplica $\ln$ y divide entre el logaritmo de la base.
- La respuesta sale en la unidad del modelo: horas, días o años.

*En la gráfica, el tiempo se lee donde la curva cruza la línea de la cantidad buscada.*

Para ampliar, «Un despeje completo, línea por línea»: 30 casos que se triplican cada mes. ¿Cuándo serán 1 000? $30\cdot3^{x}=1\,000$. Divide entre 30: $3^{x}\approx33.3333$. Aplica $\ln$: $x\cdot\ln(3)=\ln(33.3333)$. Divide: $x=\dfrac{3.506558}{1.098612}\approx3.19$ meses.

**Laboratorio «busca cuándo llega a la cantidad».** Un rumor sobre un juicio lo saben 20 personas y se duplica cada día. A 600 personas llega en unos $4.91$ días.

- Predice: Ahora te preguntan cuándo llega a 1 200 personas: el doble. ¿En cuántos días? → En unos $5.9$: un día más. Si se duplica cada día, para tener el doble basta un día más. No hacía falta calcular.
- Predice: La cantidad vuelve a 600, pero el rumor se triplica cada día. ¿En cuántos días llega? → En unos 3 días. $\dfrac{\ln(30)}{\ln(3)}\approx3.10$ días. El factor cambia mucho el tiempo.
- Meta: Un equipo de prensa necesita saber qué tan rápido debe crecer un aviso para llegar a 2 000 personas en 10 días. Hay que lograr esto: pon la cantidad en 2 000 y halla el factor más bajo que lo logra. Al lograrlo se lee: «Con un factor de $1.6$ llega en $9.80$ días. No necesita duplicarse: basta crecer 60 % cada día.»

#### Reto 1.1. Escribe la ecuación

Una plaga de ratones sigue el modelo $N(x)=12\cdot2^{x}$, con $x$ en años. El municipio quiere saber cuándo habrá 1 200 ratones.

- ¿Qué ecuación debe resolver? → $12\cdot2^{x}=1\,200$

Ejemplo de ayuda: Las firmas de una petición siguen $F(x)=40\cdot3^{x}$, con $x$ en días. ¿Cuándo serán 5 000? (1) La cantidad final es 5 000: reemplaza a $F(x)$. (2) La población inicial es 40 y el factor, 3. (3) Ecuación: $40\cdot3^{x}=5\,000$.

Cuidado: No multipliques $40\cdot3$: el exponente es solo del 3.

#### Reto 1.2. Deja sola la potencia

Continúa con $12\cdot2^{x}=1\,200$.

- ¿Cuánto vale $2^{x}$? → **100**
- ¿En cuántos años habrá 1 200 ratones? Usa 2 decimales. → **6.64**

Ejemplo de ayuda: Resuelve $40\cdot3^{x}=5\,000$. (1) Divide entre 40: $3^{x}=125$. (2) Aplica $\ln$: $x\cdot\ln(3)=\ln(125)$. (3) Divide: $x=\dfrac{\ln(125)}{\ln(3)}\approx4.39$ días. (4) Comprueba: $3^{4}=81$ y $3^{5}=243$. El 125 está en medio.

Cuidado: Si aplicas logaritmo antes de dividir, el número de adelante estorba.

#### Reto 1.3. Estima antes de calcular

Un laboratorio forense cultiva 15 bacterias que se duplican cada hora: $N(x)=15\cdot2^{x}$. Necesita saber cuándo habrá 2 000.

- Sin despejar, ¿entre qué horas ocurre? → Entre la hora 7 y la hora 8

Ejemplo de ayuda: Un hongo ocupa $8\cdot2^{x}$ cm² después de $x$ días. ¿Cuándo llega a 100? (1) Día 3: $8\cdot2^{3}=64$. Todavía no. (2) Día 4: $8\cdot2^{4}=128$. Ya se pasó. (3) Ocurre entre el día 3 y el día 4.

Cuidado: Esta estimación te sirve después para revisar el resultado de la calculadora.

### Fase 2. Calcula

**Poblaciones que bajan y modelos con base e.** Si la población baja, el **factor** es menor que 1 y la división también. Los dos logaritmos son negativos y el tiempo sale positivo. Si el modelo usa $e$, el **logaritmo natural** baja el exponente de una vez.

- $N_0\,e^{k\,x}=N$: Modelo con base $e$: $k$ es el número que acompaña al tiempo.
- $x=\dfrac{\ln(N/N_0)}{k}$: Se divide entre $k$, no entre un logaritmo, porque $\ln(e)=1$.
- Perder 3 % es multiplicar por $0.97$.
- Si el tiempo sale negativo, revisa si invertiste la división.
- No redondees los logaritmos antes de dividir.

*Un tiempo negativo significa «hace tantos años», no «dentro de tantos años».*

Para ampliar, «¿Por qué los dos logaritmos son negativos?»: $\ln(1)=0$. Para obtener un número menor que 1, el exponente de $e$ debe ser negativo. Por eso $\ln(0.5)\approx-0.69$ y $\ln(0.97)\approx-0.03$. Al dividir dos negativos, el resultado es positivo.

**Laboratorio «una población que baja».** Una lengua originaria tiene 5 000 hablantes y pierde 4 % cada año. Bajará a 4 000 en unos $5.47$ años.

- Predice: En $5.47$ años pierde los primeros 1 000 hablantes. ¿Cuándo quedará la mitad, 2 500? → En unos 17 años. Cada año se pierden menos personas, porque quedan menos. Por eso tarda más que en línea recta.
- Predice: La pérdida sube de 4 % a 8 % al año. ¿Cuándo bajará a 4 000? → En unos $2.7$ años: casi la mitad. Con el doble de pérdida, el tiempo baja casi a la mitad.
- Meta: Un programa de protección quiere que la lengua tarde al menos 20 años en llegar a 2 500 hablantes. Hay que lograr esto: pon la cantidad en 2 500 y halla la mayor pérdida anual que lo permite. Al lograrlo se lee: «Con 3 % tarda $22.76$ años; con 4 %, solo $16.98$. Bajar un punto da casi 6 años más.»

#### Reto 2.1. La comunidad que se reduce (Derecho)

Una comunidad de $2\,800$ personas pierde $3\,\%$ cada año: $N(x)=2\,800\,(0.97)^{x}$. Un programa de apoyo se activa cuando baja a $2\,000$.

- ¿En cuántos años se activará? Usa 2 decimales. → **11.05**

Ejemplo de ayuda: Un gremio de 900 afiliados pierde 5 % al año. ¿Cuándo tendrá 600? (1) Plantea: $900\,(0.95)^{x}=600$. (2) Divide entre 900: $(0.95)^{x}\approx0.666667$. (3) Logaritmos: $\ln(0.666667)\approx-0.405465$ y $\ln(0.95)\approx-0.051293$. (4) Divide: $x=\dfrac{-0.405465}{-0.051293}\approx7.90$ años.

Cuidado: Guarda todos los decimales de la división: redondear a $0.67$ cambia el resultado.

#### Reto 2.2. Un tiempo negativo

Con el mismo modelo, un practicante calcula $x=\dfrac{\ln\left(\frac{2\,800}{2\,000}\right)}{\ln(0.97)}\approx-11.05$ y concluye que «ocurrirá en 11.05 años negativos».

- ¿Cuál fue su error? → Invirtió la división: va la cantidad final entre la inicial

Ejemplo de ayuda: Para $50\cdot2^{x}=400$, alguien obtiene $x=-3$. ¿Qué revisas? (1) La población crece de 50 a 400: debe ser en el futuro. (2) Reemplaza: $50\cdot2^{-3}=6.25$, no 400. (3) Repite el despeje: $2^{x}=8$, así que $x=3$. (4) Compara las dos cuentas para hallar qué cambió de lugar.

Cuidado: No le quites el signo sin más: busca de dónde salió.

#### Reto 2.3. Usuarios de una línea de apoyo (Psicología)

Los usuarios de una línea de apoyo emocional siguen el modelo $U(x)=500\,e^{0.045x}$, con $x$ en semanas.

- ¿En cuántas semanas serán 1 000? Usa 2 decimales. → **15.4**

Ejemplo de ayuda: Las consultas siguen $C(x)=300e^{0.08x}$, con $x$ en meses. ¿Cuándo serán 900? (1) Divide entre 300: $e^{0.08x}=3$. (2) Aplica $\ln$: $0.08x=\ln(3)\approx1.098612$. (3) Divide entre $0.08$: $x\approx13.73$ meses.

Cuidado: El número del exponente divide al final; no se le aplica logaritmo.

### Fase 3. Aplica

**El tiempo cuando hay un tope.** En un modelo con **tope** hay más pasos, pero la idea es la misma: deshacer una operación a la vez hasta dejar sola la potencia de $e$. Se empieza por el **denominador**, que es donde está la incógnita.

- $\dfrac{K}{1+a\,e^{-kx}}=N$: $K$ es el tope y $N$, la cantidad buscada.
- $1+a\,e^{-kx}=\dfrac{K}{N}$: Primer paso: el denominador vale el tope entre la cantidad buscada.
- Compara antes: si la cantidad buscada es mayor que el tope, nunca se alcanza.
- Resta 1 y divide entre $a$.
- Aplica $\ln$ y divide entre $-k$.
- Compara el tiempo con el plazo del caso y concluye.

*Antes de despejar, compara la cantidad buscada con el tope.*

**Laboratorio «¿se alcanza la meta?».** Un centro de salud mental empieza con 100 pacientes y sigue $P(x)=\dfrac{1\,000}{1+9e^{-0.5x}}$. A 500 pacientes llega en unos $4.39$ años.

- Predice: Pasar de 100 a 500 tomó $4.39$ años. Ahora la meta es 900: otros 400. ¿Cuándo llega a 900? → Unos $8.8$ años. Tarda otros $4.39$ años. Desde la mitad del tope la curva se frena, y lo hace al mismo ritmo con que aceleró.
- Predice: La directora promete 1 100 pacientes. ¿Qué dice el modelo? → No llegará nunca. El número de arriba, 1 000, es el tope. La línea de la meta queda por encima de toda la curva.
- Meta: La directora corrige su promesa: quiere una meta que se cumpla en 10 años o menos. Hay que lograr esto: halla la meta más alta que se cumple en ese plazo. Al lograrlo se lee: «Con 900 cumple en $8.79$ años. Con 950 ya tardaría $10.28$.»

#### Reto 3.1. Una meta que no se alcanza

Las aves de una reserva siguen el modelo $A(x)=\dfrac{11\,200}{1+55\,e^{-0.0456x}}$, con $x$ en años. Una autoridad promete «15 000 aves en 100 años».

- ¿Qué dice el modelo? → Nunca llegará: el tope es $11\,200$

Ejemplo de ayuda: Un albergue sigue $A(x)=\dfrac{300}{1+5e^{-0.4x}}$. ¿Llegará a 350 personas? (1) Con muchos años, $e^{-0.4x}$ se acerca a 0. (2) La fracción se acerca a $\dfrac{300}{1}=300$, sin pasarlo. (3) 350 es más que 300: no llega nunca. (4) Si insistes en despejar, aparece el logaritmo de un número negativo, que no existe.

Cuidado: Que siga creciendo no significa que llegue a cualquier cantidad.

#### Reto 3.2. ¿Cuál necesita logaritmo?

Tienes tres preguntas sobre la población de una ciudad.

- ¿Qué operación resuelve cada una? → ¿Cuántos habitantes habrá en 8 años?: Calcular una potencia; ¿Cuándo llegará a 20 000 habitantes?: Usar logaritmo; ¿En cuántos años se duplicará?: Usar logaritmo

Ejemplo de ayuda: Compara: «¿cuántos casos habrá en 3 meses?» y «¿en qué mes habrá 500 casos?». (1) En la primera ya conoces el tiempo: 3. (2) Se calcula $N_0\cdot b^{3}$: una potencia. (3) En la segunda conoces la cantidad: 500. (4) Se resuelve $N_0\cdot b^{x}=500$: hace falta logaritmo.

Cuidado: Las palabras «cuándo» y «en cuánto tiempo» avisan que buscas un exponente.

#### Reto 3.3. Peritaje: ¿cuándo cumple la represa?

Los peces de una represa siguen el modelo $P(x)=\dfrac{10\,000}{1+4e^{-0.7x}}$, con $x$ en años. El contrato exige llegar a $8\,000$ peces antes de que termine el cuarto año. Tu peritaje calcula el momento exacto.

- Si $P(x)=8\,000$, ¿cuánto vale el denominador $1+4e^{-0.7x}$? Usa 2 decimales. → **1.25**
- ¿Cuánto vale $e^{-0.7x}$? Usa 4 decimales. → **0.0625**
- Calcula $x$ en años, con 2 decimales. → **3.96**
- ¿Cumple el contrato? → Sí: llega antes de terminar el cuarto año

Ejemplo de ayuda: Un programa sigue $P(x)=\dfrac{6\,000}{1+5e^{-0.5x}}$. ¿Cuándo llega a 4 000 personas? (1) Denominador: $1+5e^{-0.5x}=\dfrac{6\,000}{4\,000}=1.5$. (2) Resta 1 y divide entre 5: $e^{-0.5x}=\dfrac{0.5}{5}=0.1$. (3) Aplica $\ln$: $-0.5x=\ln(0.1)\approx-2.302585$. (4) Divide entre $-0.5$: $x\approx4.61$ años. (5) Compara con el plazo del caso y concluye.

Cuidado: Resta el 1 antes de dividir: el número de adelante no multiplica al 1.

### Cierre

Alguien calculó cuándo una población bajará a la mitad y obtuvo «$-12$ años». Explícale en una o dos frases qué pudo pasar y cómo comprobarlo.

### Glosario

- **población inicial:** Es la cantidad que hay al empezar a contar, cuando $x=0$. Se escribe $N_0$.
- **factor:** Es el número por el que se multiplica en cada periodo. Mayor que 1, crece; menor que 1, baja.
- **logaritmo:** Es el exponente que hace falta. Sirve para bajar una incógnita que está en el exponente.
- **logaritmo natural:** Es el logaritmo de base $e$. Se escribe $\ln$, y $\ln(e)=1$.
- **tope:** Es la cantidad que la población no puede superar por falta de espacio o recursos.
- **denominador:** Es la parte de abajo de una fracción.
