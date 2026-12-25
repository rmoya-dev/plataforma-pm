# Pistas de los retos relámpago — Tema 8, Modelado exponencial

Para que la responsable las revise. El estudiante ve la pista mientras responde; por eso da la regla y no la respuesta. Salen de la teoría de la certificación original. La versión vigente está en la base de datos (columna `relampago_preguntas.pista`, esquema v11).

## Ronda 1. Explora: ¿crece o decae?

1. ¿Qué hace $f(x)=3^{x}$ cuando $x$ aumenta?
   - **Pista:** Compara la base $a$ con 1: si $a>1$, la función crece; si $0<a<1$, decrece.
   - **Respuesta:** Crece
2. ¿Qué hace $f(x)=0.4^{x}$ cuando $x$ aumenta?
   - **Pista:** Compara la base $a$ con 1: si $a>1$, la función crece; si $0<a<1$, decrece.
   - **Respuesta:** Decrece
3. ¿Por qué punto pasa toda $f(x)=a^{x}$?
   - **Pista:** Prueba con $x=0$: ¿cuánto vale $a^{0}$?
   - **Respuesta:** $(0,\,1)$
4. Si $f(x)=2^{x}$, ¿cuánto vale $f(3)$?
   - **Pista:** El exponente dice cuántas veces se multiplica la base: $a^{3}=a\cdot a\cdot a$.
   - **Respuesta:** $8$
5. ¿Cuál NO puede ser la base de una exponencial?
   - **Pista:** Una exponencial debe crecer o decrecer. ¿Con qué base el valor no cambia nunca?
   - **Respuesta:** $a=1$

## Ronda 2. Evalúa: cálculo rápido

1. ¿Cuánto es $4^{-1}$?
   - **Pista:** Exponente negativo: $a^{-n}=\dfrac{1}{a^{n}}$. No vuelve negativo el resultado.
   - **Respuesta:** $\dfrac14$
2. ¿Cuánto es $2^{3+2}$?
   - **Pista:** Resuelve primero todo el exponente y después calcula la potencia.
   - **Respuesta:** $32$
3. ¿Cuánto es $\left(3^{2}\right)^{2}$?
   - **Pista:** Potencia de una potencia: los exponentes se multiplican, $(a^{m})^{n}=a^{mn}$.
   - **Respuesta:** $81$
4. ¿Cuánto es $e^{0}$?
   - **Pista:** $e$ es un número, como cualquier otra base. ¿Cuánto vale $a^{0}$?
   - **Respuesta:** $1$
5. ¿Cuánto es $10^{-2}$?
   - **Pista:** Exponente negativo: $a^{-n}=\dfrac{1}{a^{n}}$.
   - **Respuesta:** $0.01$

## Ronda 3. Grafica: asíntota y rango

1. Asíntota de $f(x)=2^{x}+5$:
   - **Pista:** En $f(x)=a\cdot b^{x}+k$, el número $k$ sube o baja toda la curva. La asíntota es $y=k$.
   - **Respuesta:** $y=5$
2. Rango de $f(x)=3^{x}-1$:
   - **Pista:** Ubica la asíntota $y=k$. Si $a>0$, la curva queda por encima; si $a<0$, por debajo.
   - **Respuesta:** $(-1,+\infty)$
3. Asíntota de $f(x)=2^{x-3}$:
   - **Pista:** Un cambio en el exponente mueve la curva hacia los lados. Solo $k$, el número que se suma fuera, mueve la asíntota.
   - **Respuesta:** $y=0$
4. ¿Cuál es el dominio de cualquier exponencial?
   - **Pista:** El dominio son los valores que puede tomar $x$. ¿Hay algún exponente que no se pueda usar?
   - **Respuesta:** $\mathbb{R}$ (todos los reales)
5. Rango de $f(x)=-2^{x}$:
   - **Pista:** Mira el signo delante de la potencia: si es positivo, la curva queda por encima de la asíntota; si es negativo, por debajo.
   - **Respuesta:** $(-\infty,0)$

## Ronda 4. Interpreta: lee el modelo

1. En $N(t)=50\cdot1.5^{t}$, ¿cuánto vale el valor inicial $N(0)$?
   - **Pista:** El valor inicial se obtiene con $t=0$. Recuerda que $b^{0}=1$.
   - **Respuesta:** $50$
2. En $R(t)=75e^{-0.3t}$, el signo menos del exponente indica…
   - **Pista:** Si $k>0$, $e^{kt}$ crece y $e^{-kt}$ decrece.
   - **Respuesta:** Decaimiento
3. En $Q(n)=1200\left(1-e^{-0.01n}\right)$, ¿qué representa el $1200$?
   - **Pista:** Imagina un $n$ muy grande: $e^{-0.01n}$ se acerca a 0. ¿Qué queda?
   - **Respuesta:** El tope al que tiende
4. Si el exponente pasa de $-0.1t$ a $-0.5t$, el decaimiento es…
   - **Pista:** En $e^{-kt}$, el número $k$ indica qué tan rápido cambia la cantidad. Compara los dos valores.
   - **Respuesta:** Más rápido
5. ¿Qué forma describe «crece y se estabiliza»?
   - **Pista:** Cuando $x$ crece, $e^{-kx}$ se acerca a 0 y $e^{kx}$ aumenta sin límite. Revisa qué le pasa a cada fórmula.
   - **Respuesta:** $a\left(1-e^{-kx}\right)$

## Ronda 5. Investiga: detective

1. Alguien afirma que $2^{3}\cdot2^{2}=2^{6}$. ¿Es correcto?
   - **Pista:** En un producto de potencias de igual base, la base se conserva y los exponentes se suman.
   - **Respuesta:** No: es $2^{5}$
2. Un perito redondea a 1 decimal antes de seguir calculando. ¿Qué riesgo hay?
   - **Pista:** Un redondeo temprano pasa a todas las operaciones que siguen.
   - **Respuesta:** El error se amplifica
3. Un compañero calcula $e^{-0.3t}$ como $(-0.3t)\cdot e$. ¿Qué error cometió?
   - **Pista:** Compara $e^{-0.3t}$ con $(-0.3t)\cdot e$. ¿Qué lugar ocupa $-0.3t$ en cada una?
   - **Respuesta:** Trató el exponente como un factor
4. Alguien dice que $0.9^{x}$ crece «porque 0.9 es positivo». ¿Es correcto?
   - **Pista:** No basta con que la base sea positiva. Compárala con 1: si $a>1$, crece; si $0<a<1$, decrece.
   - **Respuesta:** No: decrece, la base es menor que 1
5. Un informe dice que la masa «llegó a 0 en 30 días» con el modelo $ae^{-kx}$. Esto es…
   - **Pista:** Piensa en la asíntota: ¿la curva llega a tocarla?
   - **Respuesta:** Imposible: solo se acerca a 0

## Ronda 6. Desafío: construye tu función

1. En $f(x)=a\cdot b^{x}+k$ la asíntota es $y=4$. ¿Cuánto vale $k$?
   - **Pista:** En $f(x)=a\cdot b^{x}+k$, el número $k$ sube o baja la curva y ubica su asíntota.
   - **Respuesta:** $4$
2. Con $k=2$ y $f(0)=7$, ¿cuánto vale $a$?
   - **Pista:** En $x=0$ se cumple $b^{0}=1$, así que $f(0)=a+k$.
   - **Respuesta:** $5$
3. Con $a=3$, $k=0$ y $f(1)=12$, ¿cuánto vale $b$?
   - **Pista:** En $x=1$ queda $f(1)=a\cdot b+k$. Reemplaza lo que ya conoces.
   - **Respuesta:** $4$
4. Si $a>0$, ¿qué base hace que la curva decrezca?
   - **Pista:** Compara la base con 1: si $b>1$, la curva crece; si $0<b<1$, decrece.
   - **Respuesta:** $b=0.5$
5. Pasa por $(0,3)$ y tiene asíntota $y=1$. ¿Cuánto vale $a$?
   - **Pista:** La asíntota te da $k$. Luego usa $f(0)=a+k$.
   - **Respuesta:** $2$

## Ronda 7. Aplica: Derecho y Psicología

1. En la dosis $R(t)=75e^{-0.3t}$, al pasar las horas la cantidad…
   - **Pista:** Mira el signo del exponente: si $k>0$, $e^{kt}$ crece y $e^{-kt}$ decrece.
   - **Respuesta:** Disminuye hacia 0
2. $Q(n)=1200\left(1-e^{-0.01n}\right)$ tiende a…
   - **Pista:** Imagina un $n$ muy grande: $e^{-0.01n}$ se acerca a 0. ¿Qué número queda?
   - **Respuesta:** $1200$
3. Una deuda crece 5 % mensual: la base del modelo es…
   - **Pista:** Cada mes se debe el 100 % anterior más el aumento. Escríbelo como un solo número decimal.
   - **Respuesta:** $1.05$
4. La curva del olvido es un modelo de…
   - **Pista:** Cada día se recuerda solo una parte de lo del día anterior. ¿La base es mayor o menor que 1?
   - **Respuesta:** Decaimiento exponencial
5. ¿Una exponencial decreciente puede valer exactamente 0?
   - **Pista:** Piensa en la asíntota: la curva se acerca a ella. ¿La alcanza?
   - **Respuesta:** Nunca: solo se acerca
