# ADR-0017 — En vivo para celular y proyector

- **Estado:** Aceptada por la responsable (25/12/2026)
- **Fecha:** 2026-12-25
- **Decide:** responsable de producto
- **Cambia:** los puntos 5, 6 y 9 de la ADR-0014

## Contexto
En la primera prueba como estudiante, la responsable observó que elegir nombre y apellido no tenía sentido, que el ranking era plano para proyectarlo y que la mayoría usará el celular. En la clase virtual habrá celulares y laptops, sin saber en qué proporción.

## Decisión
1. **Todo ocurre en la pantalla del estudiante.** Ahí lee, responde y ve la solución, el podio y su repaso. Nadie necesita ver la proyección para participar.
2. **La proyección es una ventana aparte** (`/proyectar`), sin controles. El docente maneja la sala desde «En vivo» y en la videollamada comparte solo esa ventana. Muestra lo mismo que `ver_sala` entrega a quien la abre: no adelanta respuestas.
3. **Para entrar:** código QR en la proyección y «Copiar enlace para el chat». Ambos llevan a la página de inicio, donde aparece el aviso de la sala. El QR se dibuja en el dispositivo con `qrcode-generator` (MIT, sin dependencias), que se descarga solo al proyectar.
4. **Nombre automático:** al entrar se propone el primer nombre y la inicial del primer apellido. En la espera se ve «Apareces como María Q.» con el botón «Cambiar», que solo ofrece las palabras de su propio nombre.
5. **Tiempos:** 1, 1½, 2 o 3 minutos, con 1½ como valor inicial. El docente puede sumar 30 segundos a la pregunta abierta, hasta 2 minutos más. La primera pregunta espera 10 segundos, para quien vuelve desde la videollamada; las demás, 4.
6. **Puntos por rapidez** (hasta 4; opcionales desde la ADR-0020) repartidos en todo el tiempo elegido, no solo en el primer minuto. El tiempo agregado no da puntos por rapidez.
7. **Al terminar,** cada estudiante repasa lo que falló y el docente ve la pregunta más difícil. Sale de `resumen_sala`, que solo responde con la sala terminada.

## Alternativas consideradas
- **Proyectar la pantalla del docente:** muestra menús y botones, y la letra es chica.
- **Que el estudiante abra la proyección en otra pestaña:** en el celular obliga a ir y venir. Es mejor llevar el podio a su propia pantalla.
- **Seguir preguntando el nombre:** retrasa la entrada de toda la clase para corregir pocos casos.

## Consecuencias
- El nombre propuesto puede fallar con apellidos compuestos («De la Cruz»); se corrige con «Cambiar».
- La ventana de proyección usa una conexión en vivo más por sala.
- Falta probarlo con celulares reales y con la aplicación de videollamada de la Universidad.
- El esquema es el v15: se integra después del v14, que está en otra rama.
