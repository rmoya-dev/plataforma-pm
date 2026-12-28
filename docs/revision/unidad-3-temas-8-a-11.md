# Revisión · Unidad 3 · Temas 8 al 11

Reúne lo que ve el estudiante, para revisarlo sin abrir la plataforma. Los textos salen del contenido del 27/12/2026; si algo cambia, manda la plataforma.

**Cómo revisar:** lee «Qué mirar primero» de cada tema. Para pedir un cambio, basta indicar el tema y el reto, por ejemplo: «tema 8, reto 1.2: cambiar el monto».

En todos los temas se conservan los 9 retos, sus respuestas correctas y los 165 XP.

## Tema 8. Modelado exponencial y su gráfica

### Qué mirar primero

- [ ] **Tabla nueva:** el reto de la multa muestra los valores en las semanas 0, 1, 10, 24 y 48.
- [ ] **Número $e$:** se mantiene. La teoría lo presenta en dos líneas, para que lo expliques en clase.
- [ ] **En vivo.** Rondas 4 y 7: la dosis usa otros números, porque repetía los de dos retos.
- [ ] Las palabras y los casos, ¿son los que usas en clase?

### Pregunta inicial

Te ofrecen dos premios. Uno: S/ 100 000 hoy. Otro: 1 céntimo hoy, 2 mañana, 4 pasado mañana, y así, duplicando cada día. Sin calcular: ¿cuánto recibes solo el día 30 con el segundo?

- Unos S/ 5
- Unos S/ 5 000
- Más de S/ 5 000 000 ✔

El día 30 recibes $2^{29}$ céntimos: más de 5 millones de soles. Durante dos semanas parece una burla: el día 15 recibes apenas S/ 163.84. Así crece lo que se multiplica: lento al inicio y enorme después.

### Revisa tu base

1. ¿Cuánto vale $2^{5}$? → **32**
2. ¿Cuánto vale $7^{0}$? → **1**
3. Si te queda el 80 % de S/ 50, ¿cuántos soles son? → **40**

### Fase 1. Comprende

**Crecer multiplicando.** Algunas cantidades no suman siempre lo mismo: se multiplican siempre por lo mismo. Una deuda con recargo o un rumor en redes cambian así. Eso se escribe con una **función exponencial**: la variable está en el exponente. El número que se repite es la **base**.

- $f(x)=a^{x}$: $a$ se multiplica por sí mismo $x$ veces. Debe ser positivo y distinto de 1.
- Si la base es mayor que 1, crece. Aumentar 3 % es multiplicar por $1.03$.
- Si está entre 0 y 1, decrece. Quedarse con el 80 % es multiplicar por $0.80$.
- Al inicio, cuando $x=0$, siempre vale 1: $a^{0}=1$.

*Compara la base con 1: eso te dice si crece o decrece.*

Para ampliar, «¿Por qué la base no puede ser 1 ni negativa?»: Con base 1 no cambia nada: $1\cdot1\cdot1=1$. Sale una recta horizontal. Con base negativa el signo salta: $(-2)^{2}=4$ y $(-2)^{3}=-8$. No se forma una curva.

**Laboratorio «mueve la base».** La curva es $f(x)=2^{x}$: en cada paso se multiplica por 2. En $x=0$ vale 1 y en $x=1$ vale 2.

- Predice: La base baja de 2 a $0.5$: en cada paso queda la mitad. ¿Cómo queda la curva? → Ahora baja. Multiplicar por $0.5$ achica: 1, $0.5$, $0.25$… Baja, pero siempre es positiva.
- Predice: Ahora la base sube de 2 a $2.5$. ¿Qué pasa con la altura en $x=0$? → No cambia. En $x=0$ todavía no se multiplicó nada. Lo que cambia es la altura en $x=1$, que ahora es $2.5$.
- Meta: Una multa se multiplica por la base cada mes. Hoy es 1 unidad. Hay que lograr esto: halla la base con la que la multa no cambia. Al lograrlo se lee: «Con base 1 queda una recta horizontal. Por encima de 1 crece; por debajo, decrece.»

#### Reto 1.1. Una multa que se acumula (Derecho)

Una multa administrativa aumenta 3 % por cada semana sin pagar. Si hoy equivale a 1 unidad, después de $x$ semanas equivale a $f(x)=1.03^{x}$ unidades.

- ¿Esta función crece o decrece, y cómo se ve al principio? → Crece, pero lentamente al inicio

Ejemplo de ayuda: Una deuda de 1 unidad se multiplica por $1.10$ cada mes. ¿Qué le pasa? (1) Mes 1: $1\cdot1.10=1.10$. (2) Mes 2: $1.10\cdot1.10=1.21$. Aumentó $0.11$, un poco más que antes. (3) Mes 24: $1.10^{24}\approx9.85$. Ya es casi diez veces la deuda inicial.

Cuidado: «Casi 1» no es 1. Repetido muchas veces, el cambio se acumula.

#### Reto 1.2. La curva del olvido (Psicología)

Cada día recuerdas solo el 80 % de lo que recordabas el día anterior. Si hoy recuerdas 1 (el 100 %), después de $x$ días recuerdas $f(x)=0.8^{x}$.

- ¿Esta función crece o decrece? → Decrece, porque $0<0.8<1$

Ejemplo de ayuda: Una ansiedad medida en puntos queda cada semana en el 90 % de la anterior. Empieza en 100. (1) Quedar en 90 % es multiplicar por $0.90$. (2) Semana 1: $100\cdot0.90=90$ puntos. (3) Semana 2: $90\cdot0.90=81$ puntos. Bajó 9, menos que antes.

Cuidado: Baja cada vez menos, porque se toma una parte de una cantidad más chica.

#### Reto 1.3. El punto común

Prueba varias bases en el laboratorio y observa la curva $f(x)=a^{x}$.

- Sin importar la base (mientras sea válida), todas estas curvas pasan por el mismo punto. ¿Cuál es? → $(0,\,1)$

Ejemplo de ayuda: ¿En qué punto corta el eje vertical la curva $f(x)=3\cdot5^{x}$? (1) En el eje vertical, $x=0$. (2) Calcula: $5^{0}=1$. (3) Entonces $f(0)=3\cdot1=3$. El punto es $(0,3)$.

Cuidado: $a^{0}$ no es 0. Es 1.

### Fase 2. Grafica

**Subir y bajar la curva.** Una potencia de base positiva puede ser muy pequeña, pero nunca llega a 0. Por eso la curva se acerca a una recta sin tocarla: es la **asíntota**. Si sumas un número, toda la curva sube, y la asíntota sube con ella. Los $x$ que puedes usar son el **dominio**; las alturas que salen, el **rango**. Muchos modelos usan como base el **número e**. No es una letra por descubrir: es un número fijo.

- $f(x)=a^{x}+k$: Asíntota: $y=k$. La curva queda por encima.
- $e\approx2.718$: Base usada para cambios continuos. Con exponente negativo, $e^{-t}$ baja hacia 0.
- Dominio: puedes usar cualquier $x$. Se escribe $\mathbb{R}$.
- Rango: son las alturas que salen. Aquí, todas las mayores que $k$: $(k,+\infty)$.
- Para graficar, traza la asíntota, marca $(0,f(0))$ y calcula dos o tres puntos más.

*La asíntota no es una llegada: es un límite al que la curva solo se acerca.*

Para ampliar, «¿De dónde sale el número e?»: Imagina 1 sol que gana 100 % en un año. Si se paga todo al final, tienes 2 soles. Si se paga la mitad cada seis meses, tienes $1.5^{2}=2.25$. Si se paga cada mes, $2.61$. Cada día, $2.71$. Al repartirlo más y más, el resultado se acerca a $2.718\ldots$: ese es $e$. Lo usarás en el tema de interés continuo.

**Laboratorio «sube y baja la curva».** La curva es $f(x)=2^{x}$. Su asíntota es $y=0$ y corta el eje vertical en 1.

- Predice: Sumas 4: ahora es $f(x)=2^{x}+4$. ¿Dónde corta el eje vertical? → En 5. Todos los puntos suben 4: el corte pasa de 1 a 5. La asíntota pasa de 0 a 4.
- Predice: Ahora restas 3 y la base es $0.5$: la curva baja de izquierda a derecha. ¿A qué altura se acerca hacia la derecha? → A $-3$. La potencia se acerca a 0, y queda $-3$. Con esta resta, la curva sí cruza el eje $x$.
- Meta: La memoria de un testigo nunca baja de cierto nivel. Hay que lograr esto: mueve la curva para que baje hacia la altura 5. Al lograrlo se lee: «La base menor que 1 hace que baje y el $+5$ pone el piso: el rango es $(5,+\infty)$.»

#### Reto 2.1. Lee el rango en la gráfica

Observa la gráfica de $f(x)=2^{x}-2$. La línea punteada es la asíntota.

- ¿Cuál describe correctamente el rango y la asíntota? → Rango $(-2,+\infty)$ · Asíntota $y=-2$

Ejemplo de ayuda: Lee el rango y la asíntota de $f(x)=3^{x}+4$. (1) $3^{x}$ es siempre positivo y se acerca a 0 hacia la izquierda. (2) Al sumar 4, se acerca a 4: la asíntota es $y=4$. (3) La curva está por encima: el rango es $(4,+\infty)$.

Cuidado: El número que se resta baja la curva: revisa el signo de la asíntota.

#### Reto 2.2. Dominio, rango y asíntota

Ahora mira $f(x)=4^{-x}+1$. ¿Qué cambia con el «$+1$»?

- ¿Cuál describe correctamente dominio, rango y asíntota? → Dominio $\mathbb{R}$ · Rango $(1,+\infty)$ · Asíntota $y=1$

Ejemplo de ayuda: Analiza $f(x)=2^{-x}+5$. (1) Puedes usar cualquier $x$: el dominio es $\mathbb{R}$. (2) $2^{-x}$ es siempre positivo y se acerca a 0 hacia la derecha. (3) Al sumar 5: asíntota $y=5$ y rango $(5,+\infty)$.

Cuidado: La asíntota de estas curvas es horizontal: se escribe $y=\ldots$, no $x=\ldots$.

#### Reto 2.3. Memoria del testigo (Psicología forense)

Un psicólogo forense modela cuánto detalle (en %) conserva un testigo del hecho, $t$ días después. Un 40 % queda fijado de forma duradera: $P(t)=40+60e^{-0.5t}$.

- ¿Qué patrón sigue este modelo? → Decaimiento desplazado: $a\,e^{-kx}+d$ (decrece hacia $d\neq0$)
- ¿Hacia qué porcentaje tiende el recuerdo con el paso del tiempo? → **40**

Ejemplo de ayuda: Los síntomas de un grupo siguen $S(t)=15+30e^{-0.4t}$, con $t$ en semanas. (1) Al inicio, $e^{0}=1$: $S(0)=15+30=45$ puntos. (2) El exponente es negativo: $30e^{-0.4t}$ se acerca a 0. (3) Queda el 15: los síntomas bajan hacia 15 puntos, no hacia 0.

Cuidado: El número que acompaña a $e$ es lo que se pierde, no a donde llega.

### Fase 3. Aplica

**Leer un modelo antes de calcular.** Un modelo es una fórmula que imita una situación. Antes de usar la calculadora, pregúntale tres cosas: cuánto hay al inicio, si crece o decrece y hacia dónde va.

- $c\cdot b^{t}$: $c$ es la cantidad al inicio y $b$, el número por el que se multiplica en cada paso.
- Inicio: reemplaza $t=0$. Toda potencia con exponente 0 vale 1.
- Evalúa: calcula primero el exponente completo y redondea solo al final.
- Interpreta: di qué significa el número en el caso, con su unidad.
- Concluye: reconoce lo que el modelo no puede decir.

*Si el resultado no tiene sentido, como un fármaco negativo, revisa la cuenta.*

**Laboratorio «sigue el fármaco hora a hora».** Un paciente recibe 100 mg de un fármaco. En su sangre quedan $R(t)=100e^{-0.2t}$ mg después de $t$ horas.

- Predice: A las 5 horas quedan unos 37 mg: se fueron 63. ¿Y a las 10 horas? → Unos 14 mg. En otras 5 horas queda de nuevo el 37 %, pero de 37 mg: unos 14. Cada vez se va menos.
- Predice: A las 10 horas quedan unos 14 mg. ¿A las 20 horas la fórmula da cero? → No, da un número pequeño. Da casi 2 mg. Una potencia de $e$ siempre es positiva: se acerca a cero sin llegar.
- Meta: Un protocolo permite conducir cuando quedan menos de 10 mg en la sangre. Hay que lograr esto: halla la primera hora en que se puede conducir. Al lograrlo se lee: «A las 11 horas quedan $11.08$ mg y a las 12, $9.07$. El número solo dice algo cuando lo comparas con una norma.»

#### Reto 3.1. Un rumor en redes (Psicología social)

En un caso de acoso digital, el número de personas que han visto un rumor sobre un compañero, $t$ horas después de publicarse, es $N(t)=50\cdot 1.5^{t}$.

- ¿Qué patrón sigue este modelo? → Crecimiento puro: $a\,b^{x}$ con $b>1$ (crece sin límite)
- ¿Cuántas personas lo vieron al inicio, $N(0)$? → **50**

Ejemplo de ayuda: Un video tiene $V(t)=200\cdot3^{t}$ vistas después de $t$ días. (1) Al inicio, $t=0$: $3^{0}=1$. (2) $V(0)=200\cdot1=200$ vistas. (3) La base es 3, mayor que 1: cada día se triplican.

Cuidado: Primero la potencia y después la multiplicación.

#### Reto 3.2. Detecta el error del practicante

Para el modelo de un sedante, $R(t)=75e^{-0.3t+0.1}$, un practicante dice que $e^{-0.3t}$ equivale a «$-0.3\cdot t\cdot e$», así que $R(3)\approx75\cdot(-0.9)\cdot e\approx-183$ mg.

- ¿Es correcta esta afirmación? → No, tiene un error: $e^{-0.3t}$ es una potencia

Ejemplo de ayuda: Alguien dice que $10^{-2}$ es $-20$. ¿Por qué no? (1) Baja de a uno: $10^{1}=10$, $10^{0}=1$, $10^{-1}=0.1$. (2) Cada paso divide entre 10: $10^{-2}=0.01$. (3) Es pequeño, pero positivo. $-20$ sale de multiplicar, no de elevar.

Cuidado: Un exponente negativo no da un resultado negativo.

#### Reto 3.3. Peritaje médico-legal: ¿cuánto fármaco quedaba?

Una paciente recibió un sedante y presentó complicaciones 8 horas después. La cantidad de fármaco (mg) en su sangre $t$ horas tras la dosis es $R(t)=75e^{-0.3t+0.1}$. La defensa afirma que, a las 8 h, «ya no quedaba fármaco significativo»; la fiscalía sostiene lo contrario. Tu peritaje decide.

- ¿Qué patrón sigue este modelo? → Decaimiento puro: $a\,e^{-kx}$ (decrece hacia $0$)
- Calcula $R(8)$ con 2 decimales. Redondea solo al final. → **7.52**
- A las 8 horas, ¿qué dice el modelo? → Quedan $\approx 7.52$ mg: el fármaco sigue presente
- ¿Hacia qué cantidad (mg) tiende el fármaco con el paso de las horas? → **0**

Ejemplo de ayuda: Otro fármaco sigue $R(t)=40e^{-0.2t+0.3}$. ¿Cuánto queda a las 6 horas? (1) Exponente: $-0.2\cdot6+0.3=-0.9$. (2) Potencia: $e^{-0.9}\approx0.4066$. (3) Multiplica: $40\cdot0.4066\approx16.26$ mg. (4) Interpreta: todavía queda fármaco. La curva se acerca al eje, pero no lo toca.

Cuidado: El $+0.3$ está dentro del exponente: no se suma al resultado.

### Cierre

En un caso se habla de «cierta cantidad que cada mes es el 90 % de la anterior». Explica en una o dos frases si crece o decrece, y si alguna vez llega a cero.

### Glosario

- **función exponencial:** Es una función en la que la variable está en el exponente, como $2^{x}$. Cada paso multiplica por lo mismo.
- **base:** Es el número que se multiplica por sí mismo. En $1.03^{x}$, la base es $1.03$.
- **asíntota:** Es una recta a la que la curva se acerca cada vez más, sin tocarla.
- **dominio:** Son los valores que puede tomar $x$. En una exponencial, cualquier número.
- **rango:** Son los valores que puede dar la función: las alturas por donde pasa la curva.
- **número e:** Es un número fijo, como $\pi$: $e\approx2.718$. Se usa como base cuando algo cambia a cada instante. En la calculadora está en la tecla $e^{x}$.

## Tema 9. Crecimiento poblacional

### Qué mirar primero

- [ ] **Orden y casos:** sin cambios. Los laboratorios son nuevos.
- [ ] **En vivo.** Rondas 1, 4, 5 y 7: cuatro preguntas cambiaron de números, porque repetían un reto.
- [ ] Las palabras y los casos, ¿son los que usas en clase?

### Pregunta inicial

Una planta flotante duplica cada día la parte del lago que cubre. Tarda 30 días en cubrirlo todo. Sin calcular: ¿qué día cubría la mitad?

- El día 15
- El día 20
- El día 29 ✔

El día 29: al duplicarse una vez más, llegó a todo el lago. El día 25 cubría apenas el 3 %, y casi nadie lo habría notado. Por eso una población que crece así se atiende antes de que el problema se vea.

### Revisa tu base

1. ¿Cuánto es el 5 % de 200? → **10**
2. Una clínica tenía 200 pacientes y aumentaron 5 %. ¿Cuántos tiene ahora? → **210**
3. Si $N\cdot4=1\,200$, ¿cuánto vale $N$? → **300**

### Fase 1. Comprende

**Multiplicar por el mismo número.** Cuando una población cambia siempre en el mismo porcentaje, cada año se multiplica por el mismo número. Ese número es el **factor**. Solo necesitas dos datos: la **población inicial** y la **tasa**.

- $N(x)=N_0\cdot b^{x}$: $N_0$ es lo que hay al inicio, $b$ es el factor y $x$, cuántos periodos pasaron.
- Escribe la tasa en decimal: 2 % es $0.02$.
- Si crece: $b=1+0.02=1.02$. Se conserva todo y se agrega 2 %.
- Si decrece 3 %: $b=1-0.03=0.97$. Queda el 97 %.
- Si se duplica en cada periodo, $b=2$.

*Crecer un porcentaje no es sumar siempre lo mismo: es multiplicar siempre por lo mismo.*

Para ampliar, «¿Por qué no basta con sumar el porcentaje?»: Con 1 000 personas y 10 % anual, el primer año se suman 100: hay 1 100. El segundo año, el 10 % es de 1 100: se suman 110. Hay 1 210, no 1 200. La diferencia parece pequeña, pero crece: en 20 años son 6 727 personas, y sumando siempre 100 serían 3 000.

**Laboratorio «cambia la tasa».** Un distrito tiene 1 000 habitantes y crece 5 % cada año. En 10 años tendría unos 1 629.

- Predice: La tasa sube de 5 % a 10 %: es el doble. ¿Cuántos habitantes tendría en 10 años? → Unos 2 600. $1\,000\,(1.10)^{10}\approx2\,594$. Con 2 000 estarías sumando 100 cada año, sin contar que la población ya creció.
- Predice: Ahora el distrito pierde 10 % cada año. ¿Se queda vacío en 10 años? → No: queda más de la tercera parte. Cada año se va el 10 % de los que quedan. Después de 10 años hay unos 349.
- Meta: El distrito tiene 1 000 habitantes. Un plan urbano quiere que no pase de 1 500 en 10 años. Hay que lograr esto: halla la tasa más alta que lo cumple. Al lograrlo se lee: «Con 4 % llegaría a 1 480; con 5 %, a 1 629. Un punto de diferencia cambia el plan.»

#### Reto 1.1. Una ciudad que crece (Derecho urbanístico)

Un municipio tiene $10\,000$ habitantes y crece $2\,\%$ cada año. Una asesora legal debe proyectar la demanda de agua, salud y colegios.

- ¿Qué modelo describe la población después de $x$ años? → $P(x)=10\,000\,(1.02)^{x}$

Ejemplo de ayuda: Un distrito de 5 000 personas crece 4 % cada año. ¿Cuál es su modelo? (1) La tasa en decimal: 4 % es $0.04$. (2) El factor: $1+0.04=1.04$. (3) La población inicial es 5 000: $P(x)=5\,000\,(1.04)^{x}$. (4) Prueba con un año: $5\,000\cdot1.04=5\,200$. Son 200 más, justo el 4 %.

Cuidado: Prueba tu modelo con $x=1$: debe dar lo que había más el porcentaje.

#### Reto 1.2. Una comunidad que pierde población (Consulta previa)

Una comunidad altoandina de $2\,800$ personas pierde $3\,\%$ de su población cada año por migración.

- ¿Qué base usa el modelo $N(x)=2\,800\cdot b^{x}$? → $b=0.97$

Ejemplo de ayuda: Un gremio pierde 8 % de sus afiliados cada año. ¿Cuál es el factor? (1) Se va el 8 %, así que se queda el 92 %. (2) En decimal: $1-0.08=0.92$. (3) Prueba con 100 afiliados: después de un año quedan $100\cdot0.92=92$.

Cuidado: Lo que multiplica es lo que se queda, no lo que se va.

#### Reto 1.3. Un cultivo de laboratorio forense

Un laboratorio cuenta las bacterias de una muestra cada 10 horas. Estos son los registros:

- ¿Qué patrón sigue el crecimiento? → Se multiplica casi por el mismo factor cada 10 horas

Ejemplo de ayuda: Las denuncias por estafa en línea fueron 200, 260, 338 y 439. ¿Qué patrón siguen? (1) Resta: $60$, $78$ y $101$. No son iguales. (2) Divide: $260\div200=1.3$. (3) Divide: $338\div260=1.3$ y $439\div338\approx1.3$. (4) El factor se repite: crecen 30 % en cada periodo.

Cuidado: Con datos reales, el factor puede salir parecido, no idéntico.

### Fase 2. Calcula

**Avanzar y retroceder.** El mismo modelo responde dos preguntas: cuántos habrá y cuántos había. Para avanzar se multiplica; para retroceder se divide. El exponente cuenta cada **periodo**, no siempre años.

- $N_0=\dfrac{N(x)}{b^{x}}$: Para volver al inicio, divide entre la potencia.
- Avanzar: calcula la potencia y multiplica por la población inicial.
- Tiempo y tasa deben hablar la misma unidad. Con tasa trimestral, 2 años son 8 trimestres.
- Redondea solo al final. Si son personas, sin decimales.

*Regla rápida del 70: si crece 2 % al año, se duplica en unos $70\div2=35$ años.*

Para ampliar, «¿Se puede usar un exponente negativo?»: Sí. $1.02^{-3}$ es lo mismo que $\dfrac{1}{1.02^{3}}$: retroceder 3 años. Así, el mismo modelo sirve para el pasado y para el futuro, si la tasa no cambió.

**Laboratorio «avanza en el tiempo hasta duplicar».** Una ciudad de 1 000 habitantes crece 2 % cada año. En 10 años tendría unos 1 219.

- Predice: Pasan 35 años con la misma tasa de 2 %. ¿Cuántos habitantes hay? → Unos 2 000. Casi se duplica: 1 999.9. Sumando 20 cada año daría 1 700.
- Predice: Pasan otros 35 años: ya son 70. ¿Y ahora? → Unos 4 000. Se duplica otra vez: de 2 000 a 4 000. Tarda lo mismo en pasar de 1 000 a 2 000 que de 2 000 a 4 000.
- Meta: La ciudad crece ahora 7 % cada año y quiere saber cuándo necesitará el doble de colegios. Hay que lograr esto: pon la tasa en 7 % y halla el primer año en que se duplica. Al lograrlo se lee: «En 11 años ya hay más del doble. La regla del 70 estimaba $70\div7=10$: es rápida, pero aproximada.»

#### Reto 2.1. La ciudad dentro de 3 años

La población de la ciudad sigue el modelo $P(x)=10\,000\,(1.02)^{x}$, con $x$ en años.

- Calcula la población dentro de 3 años, sin decimales. → **10612**

Ejemplo de ayuda: Un consultorio tiene 400 pacientes y crece 5 % al año. ¿Cuántos tendrá en 4 años? (1) Modelo: $N(x)=400\,(1.05)^{x}$. (2) Potencia: $1.05^{4}\approx1.2155$. (3) Multiplica: $400\cdot1.2155\approx486$ pacientes.

Cuidado: Son personas: el resultado va sin decimales.

#### Reto 2.2. ¿Con cuántos usuarios empezó? (Psicología)

Una app de apoyo emocional creció $25\,\%$ cada año. Hoy, 10 años después de su lanzamiento, tiene $1\,200$ usuarios: $N_0\cdot1.25^{10}=1\,200$.

- ¿Cuántos usuarios tenía al lanzarse? Redondea a un número entero. → **129**

Ejemplo de ayuda: Un foro creció 20 % cada año. Hoy, después de 5 años, tiene 600 miembros. ¿Con cuántos empezó? (1) Escribe lo que sabes: $N_0\cdot1.20^{5}=600$. (2) La potencia multiplica: para quitarla, divide. $N_0=\dfrac{600}{1.20^{5}}$. (3) Potencia: $1.20^{5}\approx2.4883$. (4) Divide: $600\div2.4883\approx241$ miembros. Es menos que hoy, como debe ser.

Cuidado: Si creció, al inicio había menos. Úsalo para revisar tu resultado.

#### Reto 2.3. Detecta el error del asistente

Otra app tiene $1\,200$ usuarios y crece $25\,\%$ por trimestre. Un asistente calcula los usuarios dentro de 2 años así: $1\,200\cdot1.25^{2}=1\,875$.

- ¿Cuál fue el error? → El exponente debía contar trimestres, no años

Ejemplo de ayuda: Los casos de un consultorio crecen 3 % cada mes. ¿Qué exponente se usa para 2 años? (1) La tasa es mensual: el periodo es un mes. (2) Un año tiene 12 meses. (3) En 2 años hay $12\cdot2=24$ periodos. El exponente es 24.

Cuidado: La tasa se queda como está. Lo que se convierte es el tiempo.

### Fase 3. Aplica

**Cuando hay un tope.** Ninguna población crece para siempre: faltan espacio, agua o alimento. El **modelo logístico** crece rápido al inicio y después se frena. El valor al que se acerca es la **capacidad de carga**. Su gráfica tiene forma de «S».

- $P(x)=\dfrac{K}{1+a\,e^{-kx}}$: $K$ es el tope. $e$ es el número $2.718\ldots$ del tema anterior. Con los años, $e^{-kx}$ se acerca a 0 y queda $K$.
- En una tabla se reconoce porque los aumentos son cada vez menores.
- Calcula por partes: exponente, potencia, denominador y división.
- Compara el resultado con lo que exige el caso.
- Un modelo es una estimación: dilo en tu conclusión.

*Crecer cada año no significa crecer sin límite.*

**Laboratorio «mira cómo se frena».** Un centro de salud mental empieza con 100 pacientes. Por su espacio, solo puede atender a 1 000. En 2 años ya tiene unos 232.

- Predice: Entre el año 4 y el año 5 aumentan unos 124 pacientes. Es el momento en que más rápido crece. ¿Cuántos aumentan entre el año 9 y el 10? → Muchos menos: unos 34. En el año 10 hay unos 943 y quedan pocos lugares. Cerca del tope, casi no entra nadie nuevo.
- Predice: Pasan 14 años. ¿Superó el tope de 1 000? → No: está muy cerca, por debajo. Hay unos 992. Siempre crece, pero cada vez menos: se acerca al tope sin pasarlo.
- Meta: La directora quiere abrir otra sede cuando el centro llegue a la mitad de su capacidad. Hay que lograr esto: halla el primer año con 500 pacientes o más. Al lograrlo se lee: «En el año 5 hay unos 575. Desde la mitad del tope, la curva empieza a frenarse.»

#### Reto 3.1. ¿Qué patrón sigue cada caso?

Un buen perito reconoce el patrón antes de calcular.

- Clasifica cada situación. → Los ratones de una isla: $12$, $24$, $48$, $96$…: Crece sin tope; Los peces de una represa: $8\,043$, $9\,434$, $9\,854$, $9\,964$…: Tiene tope; Los pacientes de un programa: $1\,000$, $900$, $810$, $729$…: Decae; Los usuarios de una app: $N(x)=1\,200\,(1.25)^{x}$: Crece sin tope

Ejemplo de ayuda: Las personas que conocen un derecho nuevo fueron 500, 800, 950 y 990. (1) Los números suben. (2) Los aumentos son 300, 150 y 40: cada vez menores. (3) Se está frenando: se acerca a un tope, quizá 1 000.

Cuidado: Subir cada vez menos no es bajar.

#### Reto 3.2. ¿Se quedará sin habitantes?

La comunidad de $2\,800$ personas pierde $3\,\%$ cada año. Un asesor concluye: «como $100\div3\approx33$, en 33 años no quedará nadie».

- ¿Es correcta su conclusión? → No: cada año el 3 % sale de una cantidad menor

Ejemplo de ayuda: Un grupo de 1 000 personas pierde 10 % cada año. ¿Se acaba en 10 años? (1) Primer año: se van 100 y quedan 900. (2) Segundo año: se va el 10 % de 900, que son 90. Quedan 810. (3) Cada año se van menos personas. (4) En 10 años quedan $1\,000\cdot0.9^{10}\approx349$. No se acaba.

Cuidado: No sumes los porcentajes de varios años.

#### Reto 3.3. Peritaje: ¿cumplió la empresa?

El contrato de una represa piscícola exige llegar a $9\,000$ peces en el quinto año o pagar una penalidad. La empresa asegura que cumplió. El modelo de la consultora es $P(x)=\dfrac{10\,000}{1+4e^{-0.7x}}$, con $x$ en años. Tu peritaje decide.

- ¿Qué patrón sigue este modelo? → Crece y se estabiliza en un tope
- Calcula cuántos peces hay en el año 5, sin decimales. → **8922**
- ¿Qué dice el modelo sobre la exigencia del contrato? → No llegó a $9\,000$, aunque le faltó muy poco
- ¿A qué número de peces se acerca la represa con el paso de los años? → **10000**

Ejemplo de ayuda: Las personas afiliadas a un programa siguen $P(x)=\dfrac{6\,000}{1+5e^{-0.5x}}$. ¿Cuántas hay en el año 4? (1) Exponente: $-0.5\cdot4=-2$. (2) Potencia: $e^{-2}\approx0.135335$. (3) Denominador: $1+5\cdot0.135335=1.676676$. (4) División: $6\,000\div1.676676\approx3\,579$ personas. (5) Tope: con muchos años la potencia casi desaparece y queda $\dfrac{6\,000}{1}=6\,000$.

Cuidado: El 5 multiplica solo a la potencia. Después se suma el 1.

### Cierre

Un regidor dice: «crecemos 2 % al año, así que en 50 años seremos el doble exacto». Explícale en una o dos frases por qué se queda corto.

### Glosario

- **población inicial:** Es la cantidad que hay al empezar a contar, cuando $x=0$. Se escribe $N_0$.
- **tasa:** Es el porcentaje en que cambia en cada periodo: 2 % al año, por ejemplo.
- **factor:** Es el número por el que se multiplica en cada periodo. Crecer 2 % es multiplicar por $1.02$.
- **periodo:** Es el tiempo que tarda en aplicarse la tasa una vez: un año, un mes, un trimestre.
- **modelo logístico:** Es un modelo que crece rápido al inicio y después se frena al acercarse a un tope.
- **capacidad de carga:** Es el tope: lo máximo que un lugar puede sostener con sus recursos.

## Tema 10. Interés compuesto

### Qué mirar primero

- [ ] **Orden y casos:** sin cambios. Los laboratorios son nuevos.
- [ ] **En vivo.** Rondas 3 y 6: se quitó «rendimientos decrecientes» y la raíz para hallar la tasa, que el tema no explica.
- [ ] Las palabras y los casos, ¿son los que usas en clase?

### Pregunta inicial

Dejas S/ 1 000 al 10 % anual durante 50 años y no tocas la cuenta. Si el banco pagara solo sobre los S/ 1 000, tendrías S/ 6 000. ¿Y si paga también sobre los intereses que vas ganando?

- Unos S/ 7 000
- Unos S/ 20 000
- Más de S/ 100 000 ✔

Tendrías unos S/ 117 391. No hay truco: cada año el 10 % se calcula sobre un poco más. Lo mismo le ocurre a quien debe y no paga: por eso conviene leer un contrato de préstamo antes de firmarlo.

### Revisa tu base

1. ¿Cuántos trimestres hay en 3 años? → **12**
2. Una deuda de S/ 1 000 crece 6 % en un año. ¿Cuántos soles debes al final? → **1060**
3. Escribe 7 % en decimal. → **0.07**

### Fase 1. Comprende

**Intereses que ganan intereses.** El **interés** es lo que se paga por usar un dinero. Lo que se pone al inicio es el **capital**; lo que hay al final, el **monto**. En el interés simple, cada año se calcula sobre el capital inicial. En el compuesto, los intereses se suman y también ganan: a eso se le llama **capitalizar**.

- $M=C\,(1+r\,t)$: Simple: cada año se suma lo mismo. Su gráfica es una recta.
- $M=C\,(1+r)^{t}$: Compuesto, una vez al año: cada año se multiplica por $1+r$. Es el modelo de crecimiento del tema anterior.
- $r$ es la tasa anual en decimal: 6 % es $0.06$. $t$ son los años.
- El primer año los dos dan igual. Desde el segundo, el compuesto se adelanta.
- Ayuda a quien ahorra y perjudica a quien debe.

*Pregunta siempre: ¿sobre qué cantidad se calcula el interés?*

Para ampliar, «¿De dónde sale la fórmula?»: Con S/ 1 000 al 6 %, al final del año 1 hay $1\,000\cdot1.06$. El año 2 multiplica otra vez: $1\,000\cdot1.06\cdot1.06=1\,000\cdot1.06^{2}$. Cada año agrega un factor $1.06$. Por eso los años van en el exponente.

**Laboratorio «simple contra compuesto».** Dejas S/ 1 000 al 8 % anual. En 10 años, con interés simple tendrías S/ 1 800; con compuesto, unos S/ 2 159.

- Predice: Dejas el dinero 20 años en vez de 10. En 10 años, el compuesto ganaba por S/ 359. ¿Por cuánto gana en 20 años? → Por mucho más: unos S/ 2 060. La recta sigue igual y la curva se eleva cada vez más. El tiempo pesa mucho en el interés compuesto.
- Predice: Ahora es un solo año. ¿Cuál da más? → Los dos dan lo mismo. Los dos dan S/ 1 080. Todavía no hay intereses anteriores que ganen interés.
- Meta: Una persona debe S/ 1 000 al 8 % anual compuesto y no paga nada. Hay que lograr esto: mueve los años hasta que la deuda sea más del triple por primera vez. Al lograrlo se lee: «En 15 años ya debe más de S/ 3 000. Con interés simple habría tardado 25.»

#### Reto 1.1. ¿Sobre qué se calcula el interés?

Depositas S/ 1 000 al 2 % anual y los intereses se capitalizan cada año. Al final del primer año tienes S/ 1 020.

- ¿Sobre qué monto se calcula el interés del segundo año? → Sobre S/ 1 020: el capital más el interés ganado

Ejemplo de ayuda: Una deuda de S/ 2 000 crece 10 % anual y capitaliza cada año. (1) Primer año: el interés es $2\,000\cdot0.10=200$. Se deben 2 200. (2) Los 200 ya son parte de la deuda. (3) Segundo año: $2\,200\cdot0.10=220$. Son 20 más que el año anterior. (4) Esos 20 son el interés de los primeros 200.

Cuidado: Si los intereses no se juntan con el capital, es interés simple.

#### Reto 1.2. Lee el estado de cuenta

Una cuenta de ahorro muestra estos montos al final de cada año:

- ¿Qué tipo de interés es y cuál es su tasa? → Compuesto, al 6 % anual

Ejemplo de ayuda: Una cuenta muestra S/ 500, S/ 540, S/ 583.20. ¿Qué interés es? (1) Resta: 40 y $43.20$. No aumenta lo mismo: no es simple. (2) Divide: $540\div500=1.08$ y $583.20\div540=1.08$. (3) Se repite: es compuesto. $1.08=1+0.08$, así que la tasa es 8 %.

Cuidado: $1.08$ es el factor. La tasa es solo lo que pasa de 1.

#### Reto 1.3. La reserva del estudio jurídico (Derecho)

Un estudio guarda S/ 1 000 al 6 % anual durante 10 años. Con interés simple tendría S/ 1 600.

- ¿Cuántos soles más gana si el interés es compuesto y capitaliza cada año? Usa 2 decimales. → **190.85**

Ejemplo de ayuda: S/ 2 000 al 5 % anual durante 6 años. Con interés simple serían S/ 2 600. ¿Cuánto más da el compuesto? (1) Factor: $1+0.05=1.05$. (2) Potencia: $1.05^{6}\approx1.340096$. (3) Monto: $2\,000\cdot1.340096\approx2\,680.19$. (4) Diferencia: $2\,680.19-2\,600=80.19$ soles.

Cuidado: No redondees la potencia a dos decimales: el resultado cambia varios soles.

### Fase 2. Calcula

**Capitalizar varias veces al año.** Un banco puede capitalizar cada mes o cada trimestre. La **tasa anual** es para todo el año, así que en cada periodo paga solo una parte. La letra $n$ dice cuántas veces al año ocurre.

- $M=C\left(1+\dfrac{r}{n}\right)^{n\,t}$: La tasa se reparte entre $n$ y el exponente cuenta todas las capitalizaciones.
- $C=\dfrac{M}{\left(1+\frac{r}{n}\right)^{n\,t}}$: Para saber cuánto depositar hoy, divide.
- $n$ vale 1 si es anual, 2 si es semestral, 4 si es trimestral, 6 si es bimestral y 12 si es mensual.
- El interés ganado es $I=M-C$.
- No redondees $\dfrac{r}{n}$: usa todos los decimales.

*Siempre van juntas: divide la tasa entre $n$ y multiplica los años por $n$.*

Para ampliar, «Un ejemplo completo»: S/ 1 000 al 12 % anual, capitalizado cada mes, durante 1 año: $n=12$. Cada mes paga $0.12\div12=0.01$, es decir, 1 %. $M=1\,000\,(1.01)^{12}\approx1\,126.83$. Con una sola capitalización serían 1 120.

**Laboratorio «capitaliza más seguido».** Dejas S/ 10 000 al 6 % anual durante 10 años. Si capitaliza una vez al año, terminas con unos S/ 17 908.

- Predice: Otro banco paga la misma tasa, pero capitaliza cada semestre: 2 veces al año. ¿Cuánto cambia el resultado? → Aumenta un poco: unos S/ 153. Cada semestre paga 3 %, no 6 %. Lo que se gana de más es el interés sobre el interés del primer semestre.
- Predice: Ahora capitaliza cada mes: 12 veces al año. Al pasar de 1 a 2 veces ganaste S/ 153 más. ¿Y al pasar de 2 a 12? → Unos S/ 133 más. Terminas con unos S/ 18 194. Capitalizar más seguido ayuda, pero cada vez menos.
- Meta: Un fondo de becas invierte S/ 10 000 a 10 años y capitaliza cada mes. Hay que lograr esto: pon 12 capitalizaciones y halla la tasa más baja que duplica el fondo. Al lograrlo se lee: «Con 7 % llega a S/ 20 097. Un punto más de tasa pesa mucho más que capitalizar más veces.»

#### Reto 2.1. ¿Cada cuánto capitaliza?

El número $n$ cuenta cuántas veces al año se suman los intereses al capital.

- Relaciona cada caso con su $n$. → Un fondo que capitaliza cada mes: $n=12$; Una caja con capitalización trimestral: $n=4$; Un banco que capitaliza cada 6 meses: $n=2$; Una cooperativa que capitaliza cada 3 meses: $n=4$

Ejemplo de ayuda: Un préstamo capitaliza cada bimestre. ¿Cuánto vale $n$? (1) Un bimestre son 2 meses. (2) En un año caben $12\div2=6$ bimestres. (3) Entonces $n=6$.

Cuidado: «Cada 2 meses» no es $n=2$. El 2 son los meses; $n$ son las veces.

#### Reto 2.2. Mientras llegan los permisos (Psicología)

Un equipo recibe S/ 25 000 para un estudio de salud mental, pero los permisos tardan 3 años. El banco paga 5.5 % anual con capitalización trimestral.

- ¿Cuántas capitalizaciones habrá en total, $n\cdot t$? → **12**
- Calcula el monto al cabo de los 3 años, con 2 decimales. → **29451.7**
- ¿Cuánto fue el interés ganado, con 2 decimales? → **4451.7**

Ejemplo de ayuda: S/ 8 000 al 6 % anual con capitalización mensual, durante 2 años. (1) Mensual: $n=12$. Tasa por mes: $\dfrac{0.06}{12}=0.005$. (2) Exponente: $12\cdot2=24$ meses. (3) $M=8\,000\,(1.005)^{24}\approx9\,017.28$ soles. (4) Interés: $9\,017.28-8\,000=1\,017.28$ soles.

Cuidado: Se cambian las dos cosas: la tasa se divide y el exponente se multiplica.

#### Reto 2.3. ¿Cuánto depositar hoy? (Psicología)

Una clínica necesitará S/ 45 000 dentro de 5 años para renovar sus equipos de evaluación. El banco paga 7.2 % anual con capitalización mensual.

- ¿Cuánto debe depositar hoy? Usa 2 decimales. → **31429.22**

Ejemplo de ayuda: ¿Cuánto depositar hoy para tener S/ 10 000 en 4 años, al 8 % anual con capitalización trimestral? (1) Tasa por trimestre: $\dfrac{0.08}{4}=0.02$. Exponente: $4\cdot4=16$. (2) Escribe lo que sabes: $C\,(1.02)^{16}=10\,000$. (3) La potencia multiplica: divide. $C=\dfrac{10\,000}{(1.02)^{16}}$. (4) $C\approx7\,284.46$ soles. Es menos que la meta: tiene sentido.

Cuidado: Si te sale más que la meta, multiplicaste en vez de dividir.

### Fase 3. Aplica

**Comparar ofertas.** La tasa más alta no siempre gana, y capitalizar más veces tampoco. Lo que decide es el **monto** final. Para que la comparación sea justa, usa el mismo capital y el mismo plazo.

- Anota de cada oferta la tasa y cada cuánto capitaliza.
- Calcula el monto final de cada una.
- Resta para saber cuánto más rinde la mejor.
- Escribe la recomendación con cifras y con su razón.

*En un contrato, una tasa sin su frecuencia es información incompleta.*

**Laboratorio «busca el empate».** Vas a invertir S/ 20 000 durante 5 años. El Banco Mensual paga 6 % y capitaliza cada mes: terminas con unos S/ 26 977. El Banco Anual capitaliza una vez al año.

- Predice: El Banco Anual también ofrece 6 %. ¿Con cuál terminas con más dinero? → Con el Banco Mensual. Con la misma tasa gana el que capitaliza más seguido. La diferencia es de unos S/ 212.
- Predice: El Banco Anual sube su oferta a 7 %. ¿Y ahora? → Gana el Banco Anual. Ahora el Anual gana por más de S/ 1 000. La frecuencia ayuda, pero la tasa pesa más.
- Meta: El Banco Anual quiere superar al Mensual pagando lo menos posible. Hay que lograr esto: halla la tasa más baja con la que el Banco Anual gana. Al lograrlo se lee: «Con $6.2$ % ya gana. Un 6 % cada mes equivale a casi $6.17$ % una vez al año.»

#### Reto 3.1. Detecta el error del practicante

Un banco paga $6\,\%$ anual con capitalización semestral. Para 10 años, un practicante escribe $M=40\,000\,(1.06)^{20}$.

- ¿Qué debe corregir? → La base: debe ser $1+\dfrac{0.06}{2}=1.03$

Ejemplo de ayuda: Para 5 años al 12 % anual con capitalización mensual, alguien escribe $C\,(1.12)^{60}$. ¿Es razonable? (1) Exponente: $12\cdot5=60$ meses. Está bien. (2) Base: usa 12 % en cada mes. Pero 12 % es para todo el año. (3) Prueba: $1.12^{60}\approx898$. ¡El dinero se multiplicaría por 898! (4) Lo correcto es repartir: $\dfrac{0.12}{12}=0.01$, y la base es $1.01$.

Cuidado: Un resultado enorme es señal de que la tasa no se repartió.

#### Reto 3.2. ¿Qué banco conviene? (Derecho)

Un estudio jurídico reservará S/ 40 000 durante 10 años. El Banco A paga 6 % anual y capitaliza una vez al año. El Banco B también paga 6 %, pero capitaliza cada semestre y termina con S/ 72 244.45.

- Calcula el monto del Banco A, con 2 decimales. → **71633.91**
- ¿Qué le recomiendas al estudio? → El Banco B: rinde S/ 610.54 más con la misma tasa

Ejemplo de ayuda: S/ 10 000 a 3 años al 8 %. Un banco capitaliza cada año y otro, cada trimestre. (1) Anual: $10\,000\,(1.08)^{3}\approx12\,597.12$ soles. (2) Trimestral: $10\,000\,(1.02)^{12}\approx12\,682.42$ soles. (3) Diferencia: $85.30$ soles a favor del que capitaliza más seguido.

Cuidado: Si te preguntan por una deuda, conviene lo contrario: la que crece menos.

#### Reto 3.3. Dictamen: el fondo de la Defensoría

La Defensoría invertirá S/ 150 000 durante 8 años para un programa de asistencia legal y psicológica. Recibe tres ofertas y te pide un dictamen.

- Calcula el monto del Banco Diario, con 2 decimales. → **214994.58**
- Calcula el monto del Banco Anual, con 2 decimales. → **214953.61**
- Calcula el monto del Banco Trimestral, con 2 decimales. → **215418.06**
- ¿Qué oferta recomiendas? → El Banco Trimestral: termina con el mayor monto

Ejemplo de ayuda: S/ 20 000 durante 5 años. Oferta 1: 5 % con capitalización mensual. Oferta 2: 5.2 % con capitalización anual. (1) Oferta 1: $20\,000\left(1+\dfrac{0.05}{12}\right)^{60}\approx25\,667.17$ soles. (2) Oferta 2: $20\,000\,(1.052)^{5}\approx25\,769.66$ soles. (3) Compara: la segunda da $102.49$ soles más. (4) Concluye con cifras: aquí la mayor tasa pesó más que la frecuencia. En otro caso puede ser al revés.

Cuidado: Ni la tasa más alta ni la mayor frecuencia ganan siempre: decide el monto final.

### Cierre

Un familiar te muestra dos préstamos con la misma tasa anual: uno capitaliza cada mes y el otro, cada año. Dile en una o dos frases cuál le cuesta más y por qué.

### Glosario

- **capital:** Es el dinero que pones o que te prestan al inicio. Se escribe $C$.
- **monto:** Es el dinero que hay al final: el capital más los intereses. Se escribe $M$.
- **interés:** Es lo que se paga por usar un dinero durante un tiempo. Es la resta $M-C$.
- **capitalizar:** Es sumar los intereses al capital. Desde ese momento, también ganan intereses.
- **tasa anual:** Es el porcentaje que se paga por un año completo.
- **valor presente:** Es lo que debes depositar hoy para tener cierta cantidad en el futuro.

## Tema 11. Interés compuesto continuo

### Qué mirar primero

- [ ] **Orden y casos:** sin cambios. El número $e$ se vuelve a presentar en una línea.
- [ ] **En vivo.** Rondas 1, 5 y 6: dos cambiaron de números y una pedía logaritmos, que se ven en el tema 12.
- [ ] Las palabras y los casos, ¿son los que usas en clase?

### Pregunta inicial

Un banco imaginario paga 100 % anual por S/ 1. Si capitaliza una vez, terminas con S/ 2. Si capitaliza dos veces, con S/ 2.25. ¿Y si capitaliza cada segundo del año?

- Millones de soles
- Unos S/ 100
- Menos de S/ 3 ✔

Con capitalización mensual son S/ 2.61; diaria, S/ 2.71; cada segundo, S/ 2.72. Nunca pasa de $2.71828\ldots$ Ese tope es el número $e$, que ya usaste en las gráficas exponenciales.

### Revisa tu base

1. Si la tasa es 5 % anual y pasan 4 años, ¿cuánto vale $r\cdot t$, con la tasa en decimal? → **0.2**
2. ¿Cuánto vale $e^{0}$? → **1**
3. Un banco paga 12 % anual y capitaliza cada mes. ¿Qué porcentaje paga cada mes? → **1**

### Fase 1. Comprende

**¿Y si capitaliza a cada instante?** Ya viste que **capitalizar** más seguido da más dinero, pero cada vez se gana menos por hacerlo. El monto se acerca a un **techo**. Ese techo se llama **interés continuo**. Se calcula con el **número e**, un número fijo como $\pi$.

- $M=C\,e^{r\,t}$: $C$ es el capital; $r$, la tasa anual en decimal; $t$, los años; $e\approx2.71828$.
- Ya no aparece $n$: no se cuentan las capitalizaciones.
- En la calculadora, busca la tecla $e^{x}$.
- Los bancos reales capitalizan por día o por mes. El continuo sirve para comparar y para detectar promesas imposibles.

*Continuo no significa infinito: significa el máximo posible con esa tasa y ese plazo.*

Para ampliar, «¿Por qué aparece el número e?»: Con S/ 1 al 100 % anual, capitalizar $n$ veces da $\left(1+\dfrac{1}{n}\right)^{n}$. Con $n=1$ da 2; con $n=12$, $2.61$; con $n=365$, $2.71$; con millones, $2.71828\ldots$ Ese número al que se acerca es $e$. Con otra tasa y otro plazo se acerca a $e^{r\,t}$.

**Laboratorio «acércate al techo».** Dejas S/ 1 000 al 8 % anual durante 3 años. Capitalizando una vez al año terminas con S/ 1 259.71. La gráfica muestra cuánto ganas de más al hacerlo más seguido.

- Predice: Al pasar de 1 a 2 capitalizaciones al año ganas S/ 5.61 más. ¿Cuánto ganas de más al pasar de 12 a 24? → Unos S/ 0.50. También duplicaste la frecuencia, pero el monto ya está cerca del techo: casi no queda espacio para subir.
- Predice: Ahora capitaliza cada semana: 52 veces al año. ¿Dónde queda el punto? → Muy cerca de la línea punteada, por debajo. Llega a S/ 1 271.01 y el techo es S/ 1 271.25: faltan 24 céntimos. Se acerca, pero no lo pasa.
- Meta: Un cliente quiere saber si vale la pena exigir más capitalizaciones. Hay que lograr esto: halla el menor número con el que falta menos de S/ 1 para el techo. Al lograrlo se lee: «Con 13 al año ya falta menos de S/ 1. Capitalizar cada mes es casi tan bueno como hacerlo a cada instante.»

#### Reto 1.1. ¿Hacia dónde van los montos?

Una cooperativa compara qué pasa con S/ 1 000 al 8 % anual durante 3 años si capitaliza cada vez más seguido:

- ¿Qué ocurre con el monto al capitalizar más veces? → Sube, pero cada vez menos

Ejemplo de ayuda: Un estudiante practica más horas y su puntaje es 60, 72, 78 y 81. ¿Hacia dónde va? (1) Resta: 12, 6 y 3. (2) El puntaje sube, pero cada aumento es la mitad del anterior. (3) Se acerca a un tope: cerca de 84.

Cuidado: Subir siempre no es lo mismo que subir sin límite.

#### Reto 1.2. Calcula el techo

Con los mismos datos (S/ 1 000, 8 % anual, 3 años), el techo es $M=1\,000\,e^{0.08\cdot3}$.

- Calcula ese monto máximo, con 2 decimales. → **1271.25**

Ejemplo de ayuda: ¿Cuál es el máximo que dan S/ 2 000 al 5 % anual en 4 años? (1) Exponente: $0.05\cdot4=0.2$. (2) Potencia: $e^{0.2}\approx1.221403$. (3) Multiplica: $2\,000\cdot1.221403\approx2\,442.81$ soles.

Cuidado: La tasa va en decimal. Con 5 en lugar de $0.05$ sale un número gigantesco.

#### Reto 1.3. Una promesa sospechosa (Derecho)

Una financiera anuncia: «Con nuestra capitalización continua, su dinero crecerá sin límite». Un cliente te pide asesoría antes de firmar.

- ¿Qué le dices? → Es engañosa: hay un máximo, $C\,e^{r\,t}$

Ejemplo de ayuda: Un anuncio dice: «Lea más seguido y su comprensión crecerá sin fin». ¿Cómo lo revisarías? (1) Separa lo cierto: leer más seguido ayuda. (2) Busca lo exagerado: «sin fin». (3) Pregunta cuánto mejora cada vez. Si mejora cada vez menos, hay un tope. (4) Responde con el dato, no con una impresión.

Cuidado: «A cada instante» dice con qué frecuencia. No dice cuánto.

### Fase 2. Calcula

**Avanzar y retroceder.** Con la misma fórmula se avanza y se retrocede en el tiempo. Para saber cuánto depositar hoy, el **valor presente**, se divide. Dividir entre $e^{r\,t}$ es lo mismo que multiplicar por $e^{-r\,t}$. Es solo una forma más corta de escribirlo.

- $C=\dfrac{M}{e^{r\,t}}=M\,e^{-r\,t}$: De la meta al depósito de hoy. El signo menos indica que se vuelve atrás.
- Calcula primero $r\cdot t$, con la tasa en decimal y el tiempo en años.
- Usa la tecla $e^{x}$ con el exponente completo.
- El interés es $I=M-C$.

*El depósito de hoy siempre es menor que la meta. Si te sale mayor, avanzaste en vez de retroceder.*

Para ampliar, «¿Cuándo uso esta fórmula y cuándo la anterior?»: Busca la palabra «continuamente» o «continua»: esa es la señal para usar $e$. Si dice cada mes, cada trimestre o cada año, usa la fórmula con $n$.

**Laboratorio «una vez al año contra continuo».** Dejas S/ 1 000 al 10 % anual durante 10 años. Si capitaliza una vez al año terminas con S/ 2 594; con interés continuo, con S/ 2 718.

- Predice: Dejas el dinero 20 años. En 10 años el continuo ganaba por S/ 125. ¿Por cuánto gana ahora? → Por más de S/ 600. La diferencia es de unos S/ 662. La ventaja también gana intereses, año tras año.
- Predice: La tasa baja a 5 % y el plazo sigue en 10 años. ¿Qué pasa con la diferencia de S/ 125? → Baja mucho: a unos S/ 20. Con tasas bajas y plazos cortos, continuo y anual dan casi lo mismo. Por eso las curvas se ven pegadas.
- Meta: Una reparación de S/ 1 000 no se paga y crece al 10 % continuo. Hay que lograr esto: mueve los años hasta que la deuda sea más del triple por primera vez. Al lograrlo se lee: «En 11 años ya se deben más de S/ 3 000. En los próximos temas sabrás hallar ese tiempo sin probar uno por uno.»

#### Reto 2.1. El fondo de reparación (Derecho)

Un juzgado ordena depositar S/ 20 000 de una reparación civil al 4 % anual, capitalizado continuamente, durante 3 años.

- Calcula el monto final, con 2 decimales. → **22549.94**
- ¿Cuánto fue el interés ganado, con 2 decimales? → **2549.94**

Ejemplo de ayuda: Una beca de S/ 30 000 se guarda 2 años al 5 % capitalizado continuamente. (1) Exponente: $0.05\cdot2=0.1$. (2) Monto: $30\,000\,e^{0.1}\approx33\,155.13$ soles. (3) Interés: $33\,155.13-30\,000=3\,155.13$ soles.

Cuidado: Lee qué te piden: el monto o el interés.

#### Reto 2.2. La maestría de Valeria (Psicología)

Valeria necesita S/ 5 000 dentro de 3 años para su maestría. Su banco paga 6.13 % anual, capitalizado continuamente.

- ¿Cuánto debe depositar hoy? Usa 2 decimales. → **4160.1**

Ejemplo de ayuda: ¿Cuánto depositar hoy para tener S/ 8 000 en 5 años, al 6 % continuo? (1) Escribe lo que sabes: $C\,e^{0.06\cdot5}=8\,000$. (2) La potencia multiplica: divide. $C=\dfrac{8\,000}{e^{0.3}}$. (3) Con exponente negativo es una sola cuenta: $8\,000\,e^{-0.3}\approx5\,926.55$ soles. (4) Revisa: es menos que 8 000. Tiene sentido.

Cuidado: El signo menos va en el exponente. El resultado sigue siendo positivo.

#### Reto 2.3. Mariana desconfía

Mariana necesita S/ 3 000 dentro de 3 años, con una tasa de 5.15 % continua. Su compañero calcula $3\,000\,e^{0.1545}\approx3\,501$ y le dice: «deposita S/ 3 501».

- ¿Por qué el resultado no tiene sentido? → Porque el depósito supera a la meta
- Calcula el depósito correcto, con 2 decimales. → **2570.53**

Ejemplo de ayuda: La meta es S/ 5 000 en 4 años al 5 % continuo. Alguien obtiene S/ 6 107.01. ¿Cómo lo revisas? (1) Compara: ¿depositar 6 107 para tener 5 000? Perderías dinero. (2) La cuenta avanzó: usó $e^{0.2}$. (3) Para retroceder: $5\,000\,e^{-0.2}\approx4\,093.65$ soles.

Cuidado: Un número con muchos decimales también puede estar mal. Compáralo con la meta.

### Fase 3. Aplica

**Comparar con justicia.** Dos porcentajes que capitalizan distinto no se comparan directamente. Un camino es calcular los dos montos con el mismo capital y plazo. El otro es convertirlos en **tasa efectiva anual**: cuánto se gana de verdad en un año.

- $\text{TEA}=e^{r}-1$: Para una tasa continua. Multiplica por 100 para verla en porcentaje.
- Si un banco capitaliza una vez al año, su tasa ya es la efectiva.
- Para revisar una promesa, calcula el techo: nadie puede ofrecer más con esa tasa.
- Concluye con cifras: cuál gana y por cuánto.

*Una tasa mayor puede ganarle a la capitalización continua.*

**Laboratorio «compite con el continuo».** Vas a invertir S/ 20 000 durante 5 años. El Banco Continuo paga 8 % y terminas con S/ 29 836.49. El Banco Anual capitaliza una sola vez al año.

- Predice: El Banco Anual también ofrece 8 %. ¿Quién gana? → El Continuo, por unos S/ 450. Con la misma tasa gana el continuo, pero la ventaja es pequeña frente a lo invertido.
- Predice: El Banco Anual sube a 9 %. ¿Y ahora? → Gana el Anual. Un punto más de tasa le da más de S/ 900 de ventaja. El continuo no gana siempre.
- Meta: El Banco Anual quiere ganarle al Continuo pagando lo menos posible. Hay que lograr esto: halla la tasa más baja con la que gana. Al lograrlo se lee: «Con $8.4$ % ya gana. La tasa efectiva del Continuo es $e^{0.08}-1\approx8.33$ %.»

#### Reto 3.1. Detector de promesas (Derecho del consumidor)

Revisas tres anuncios. Todos dicen que capitalizan continuamente.

- ¿Cada promesa es posible o exagerada? → «Con 6 % anual, S/ 1 000 se convierten en S/ 2 000 en 5 años»: Exagerada; «Con 5 % anual, S/ 1 000 se convierten en S/ 1 100 en 2 años»: Posible; «Con 10 % anual, S/ 1 000 se convierten en S/ 1 300 en 1 año»: Exagerada

Ejemplo de ayuda: «Con 4 % anual, S/ 1 000 se convierten en S/ 1 200 en 3 años». ¿Es posible? (1) Exponente: $0.04\cdot3=0.12$. (2) Techo: $1\,000\,e^{0.12}\approx1\,127.50$ soles. (3) Compara: promete 1 200 y el máximo es 1 127.50. (4) Es exagerada.

Cuidado: Usa los datos de cada anuncio: cambian la tasa y el plazo.

#### Reto 3.2. ¿Qué banco rinde más?

Un centro de atención familiar tiene S/ 50 000. El Banco Delta paga 6 % capitalizado continuamente. El Banco Eco paga 6.15 % y capitaliza una vez al año.

- Calcula la tasa efectiva anual del Banco Delta, en porcentaje y con 2 decimales. → **6.18**
- ¿Qué banco rinde más? → El Banco Delta, por poco

Ejemplo de ayuda: ¿Cuál es la TEA de una tasa de 9 % capitalizada continuamente? (1) En un año, S/ 1 se convierte en $e^{0.09}\approx1.094174$. (2) Lo que ganó es lo que pasa de 1: $0.094174$. (3) En porcentaje, con 2 decimales: $9.42$ %.

Cuidado: No olvides restar 1: ese 1 es el dinero que ya tenías.

#### Reto 3.3. Dictamen: ¿el continuo siempre gana?

La Defensoría invertirá S/ 150 000 durante 8 años. Un asesor afirma: «el Banco Continuo gana siempre, porque capitaliza al máximo». Tu dictamen lo comprueba.

- En el Banco Continuo, ¿cuánto vale el exponente $r\cdot t$? Usa 3 decimales. → **0.364**
- Calcula su monto final, con 2 decimales. → **215861.13**
- Calcula su monto final, con 2 decimales. → **216603.12**
- ¿Qué recomiendas? → El Banco Anual: su tasa más alta le da el mayor monto

Ejemplo de ayuda: S/ 80 000 durante 6 años. Banco 1: 5 % continuo. Banco 2: 5.1 % con capitalización anual. ¿Cuál rinde más? (1) Banco 1: exponente $0.05\cdot6=0.3$. Monto $80\,000\,e^{0.3}\approx107\,988.70$. (2) Banco 2: $80\,000\,(1.051)^{6}\approx107\,821.73$. (3) Aquí gana el continuo, por unos 167 soles. (4) Con $5.2$ % anual, el Banco 2 daría $108\,438.73$ y ganaría. Todo depende de los números.

Cuidado: Compara montos con el mismo capital y el mismo plazo.

### Cierre

Una publicidad dice: «Capitalización continua: ganancias ilimitadas». Explica en una o dos frases qué parte es cierta y cuál no.

### Glosario

- **capitalizar:** Es sumar los intereses al capital para que también ganen intereses.
- **interés continuo:** Es el resultado de capitalizar a cada instante. Da el mayor monto posible con esa tasa y ese plazo.
- **techo:** Es la cantidad a la que el monto se acerca, sin pasarla, cuando se capitaliza más y más seguido.
- **número e:** Es un número fijo: $e\approx2.71828$. Aparece al capitalizar a cada instante. En la calculadora está en la tecla $e^{x}$.
- **valor presente:** Es lo que debes depositar hoy para tener cierta cantidad en el futuro.
- **tasa efectiva anual:** Es el porcentaje que de verdad se gana o se paga en un año, contando todas las capitalizaciones. Se abrevia TEA.
