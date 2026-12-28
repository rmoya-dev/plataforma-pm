# Por revisar

Lista única de lo que la responsable debe revisar o decidir. Lo que se aprueba se marca y pasa a `docs/BACKLOG.md`. Las correcciones se piden con el tema y el número de reto, por ejemplo: «tema 6, fase 2, reto 1: cambiar el precio».

## 1. Contenido de las 14 certificaciones

Se revisa en la plataforma, en «Clase», con el botón «Proyectar»: la docente ve todo abierto y nada se guarda. Cada una tiene 9 retos en 3 fases, teoría breve, tres laboratorios y un caso final con dictamen.

| Revisado | Tema | Origen | Qué mirar con más cuidado |
|---|---|---|---|
| [ ] | 1. Ecuaciones lineales | Escrito a partir de la guía (sem. 1) | Todo es redacción nueva |
| [ ] | 2. Ecuaciones cuadráticas | Escrito a partir de la guía (sem. 2) | En el caso de las oficinas se agregó un tope de renta de S/ 450 para que solo sirva una de las dos soluciones |
| [ ] | 3. Ingreso, costo y utilidad | Escrito a partir de la guía (sem. 3) | El caso de la editorial y la condición del banco |
| [ ] | 4. Máximos y mínimos | Certificación anterior y guía (sem. 4) | El caso final usa las oficinas de la guía |
| [ ] | 5. Sistemas: métodos | Certificación anterior y guía (sem. 5) | El caso final (facturas del estudio jurídico) es nuevo |
| [ ] | 6. Dos incógnitas | Certificación anterior | El reto de edades (derecho de familia) es nuevo; la feria se ambientó en salud mental |
| [ ] | 7. Tres incógnitas | Certificación anterior | El caso final es la auditoría de un congreso de Derecho; las cifras son nuevas |
| [ ] | 8. Modelado exponencial | Certificación anterior | Selección de 9 de los 39 retos |
| [ ] | 9. Crecimiento poblacional | Certificación anterior | Selección de retos |
| [ ] | 10. Interés compuesto | Certificación anterior | Selección de retos |
| [ ] | 11. Interés continuo | Certificación anterior | Selección de retos |
| [ ] | 12. Logaritmos | Escrito a partir de la guía (sem. 13) | En el caso del testigo, el límite de 63 puntos es inventado para el ejercicio; no es una regla legal |
| [ ] | 13. Periodo de tiempo | Certificación anterior | Selección de retos |
| [ ] | 14. Cálculo del tiempo | Escrito a partir de la guía (sem. 15) | El contrato de la represa exige aquí 8 000 peces antes del cuarto año; en el tema 9 exige 9 000 en el quinto |

### Temas 2 al 14 con el recorrido guiado (27/12/2026)
Hay un documento por unidad, con lo que ve el estudiante y, al inicio de cada tema, qué mirar primero:
- [ ] [Unidad 1: temas 2, 3 y 4](revision/unidad-1-temas-2-a-4.md)
- [ ] [Unidad 2: temas 5, 6 y 7](revision/unidad-2-temas-5-a-7.md)
- [ ] [Unidad 3: temas 8 al 11](revision/unidad-3-temas-8-a-11.md)
- [ ] [Unidad 4: temas 12, 13 y 14](revision/unidad-4-temas-12-a-14.md)

Los mensajes de cada error y «Practica más» no están ahí: se ven al resolver en la plataforma.

### Tema 1: casos, curiosidad y práctica (modelo para los demás)
- [ ] La pregunta de curiosidad y los nueve términos del glosario (`content/ecuaciones-lineales/ampliacion.ts`).
- [ ] Siete casos de laboratorio, cada uno con una meta y dos predicciones (`laboratorios.ts`). Los personajes y montos son inventados para el ejercicio.
- [ ] Nueve tipos de ejercicio de «Practica más», con números al azar (`practica.ts`).
- [ ] La teoría de las tres fases (`index.ts`), reescrita el 26/12/2026: general, con la forma $ax+b=c$ y ejemplos de edades, números, medidas y pagos.
- [ ] Las relaciones de cada caso (pago, perímetro, impuesto, ganancia y depreciación), que pasaron a la ayuda de su reto (`apoyos.ts`).

### Tema 1: ayuda por reto (modelo para los demás)
- [ ] Nueve ayudas escritas por el desarrollo, con ejemplo resuelto y error frecuente (`content/ecuaciones-lineales/apoyos.ts`). Revisar nivel, tono y ejemplos antes de extenderlo.
- [ ] «La factura con impuesto»: primero pregunta si el cálculo es correcto; las cuatro alternativas son nuevas.
- [ ] «¿Ganancia sobre el costo o sobre la venta?»: primero se plantea la ecuación y luego se escribe el precio, en vez de elegirlo.

### Alternativas reescritas (25/12/2026)
- [ ] En los otros 13 temas se acortó o alargó el texto de algunas alternativas, porque la correcta se notaba por ser la más larga. No cambió ninguna respuesta.
- [ ] Tema 8, «practicante»: pasó de «Sí» o «No» a cuatro alternativas con su razón.

### Predice y comprueba
- [ ] Los valores de las predicciones con puntos (dos por laboratorio, en todos los temas menos el 1, el 6 y el 7) los propuso el desarrollo con los controles que ya existían. Se ven con el botón «Predice» de cada laboratorio.

## 2. Retos en vivo: 60 rondas y 300 preguntas

Se revisan en «En vivo», eligiendo tema y ronda. Todas traen pista.

| Revisado | Temas | Origen |
|---|---|---|
| [ ] | 8 | 7 rondas de la versión anterior; pistas nuevas (`docs/PISTAS_RETOS_TEMA_8.md`) |
| [ ] | 9, 10, 11 y 13 | 26 rondas de la versión anterior; las 130 pistas son nuevas |
| [ ] | 1 a 7, 12 y 14 | 27 rondas nuevas, 3 por tema: preguntas, alternativas, explicaciones y pistas |

### Piloto del tema 1 (26/12/2026)

- [ ] Recorrerlo como estudiante, en el celular, desde la pregunta inicial hasta el cierre.
- [ ] Los mensajes de cada error (`respuestas.ts`): vienen del encargo; solo el de S/ 12 500 en el peritaje es propuesta del desarrollo.
- [ ] Cuatro tipos nuevos en «Practica más»: ganancia sobre el costo, total de partida, variación en porcentaje y precio original de un bien (`practica.ts`).
- [ ] Prueba con 3 a 5 estudiantes, antes de extenderlo.

## 3. Ejercicios del Tutor PM

- [ ] Los 18 ejercicios del tema 5 formulados para la plataforma; después se cargan con «Pegar varios». No están en el repositorio, porque el banco no se publica.
- [ ] Tres casos nuevos del tema 1 (ahorro para Derecho y para Psicología, y variación en porcentaje), para cargar con «Pegar varios». Tampoco están en el repositorio.
- [ ] Cuarenta casos intermedios nuevos, cuatro por tema en los temas 4 y 6 al 14, dos de Derecho y dos de Psicología. Tampoco están en el repositorio.
- [ ] El prompt de «Crear con ayuda de IA» (`apps/web/src/prompt.ts`): probarlo con la IA que usen los docentes y ajustar sus reglas, por ejemplo de 2 a 4 preguntas por ejercicio.

## 4. Decisiones pendientes

- [ ] Quién está conectado en clase: confirmar la ADR-0019 y el dato agregado al aviso de privacidad (la última vez que el estudiante tuvo abierta cada certificación).
- [ ] Diseño visual: verlo en el celular y confirmar la ADR-0015 (colores, letras e íconos).
- [ ] Responsable de asignatura y seguimiento a docentes: confirmar la ADR-0016 y el texto agregado al aviso de privacidad (datos de los docentes).
- [ ] «Cómo va el curso»: confirmar los plazos. Avisa si una tarea espera nota más de 7 días y si, desde la semana 2, la mitad o más de la sección no ha ingresado.
- [ ] Pantallas renovadas del docente y del estudiante: probarlas en computadora y celular, en claro y oscuro (`docs/DISENO_VISUAL.md`, sección 3).
- [ ] Innovaciones propuestas en `docs/DISENO_VISUAL.md`, sección 4: elegir las siguientes. «Predice y comprueba» ya está construida.
- [ ] Chat de ayuda, ficha de estudio y aviso por correo: por definir en conversación. No se construyó nada.
- [x] Puntos por rapidez de los retos en vivo: opcionales, apagados al inicio (26/12/2026, ADR-0020).
- [ ] Requisitos omitidos (`docs/REVISION_GENERAL.md`, sección 5): ¿siguen en pie las insignias, la racha y las reflexiones? ¿Se cambia «insertar en Google Sites» por un enlace?
- [ ] «Mis notas»: ¿se muestra el promedio junto a la nota ajustada, con el mismo tamaño?
- [x] Certificación en el celular: la portada y la curiosidad ya se reducen en los 14 temas (27/12/2026).
- [ ] Lo que se propone llevar del tema 1 a los demás: el nombre «Comprende», el orden Predice y después Explora, y el estilo.
- [ ] Quién atiende a un estudiante que pide ver o eliminar sus datos, y en qué plazo.
- [ ] Plazo para conservar las fotos de las entregas.
- [ ] Plan de Supabase para producción.

## 5. Trámites que solo puede hacer la responsable

- [ ] Enviar a la Universidad la solicitud del aviso de privacidad (`docs/SOLICITUD_APROBACION_AVISO.md`). Es lo más urgente.
- [ ] Anular el token temporal usado para el esquema v10 (Supabase → Account → Access Tokens).
- [ ] Publicar la aplicación de Google antes de que entren estudiantes.
