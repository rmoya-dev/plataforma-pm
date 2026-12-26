# ADR-0013 — Avance y nota ajustada por unidad

- **Estado:** Aceptada (la responsable confirmó los puntos 2 y 3 el 2026-12-24)
- **Fecha:** 2026-12-24
- **Decide:** responsable de producto

## Contexto
El Tutor PM ya usa una «nota ajustada»: el promedio de lo rendido multiplicado por el avance, para que quien apenas empezó no aparezca con la misma nota que quien terminó todo. Se califica unidad por unidad, y cada carrera tiene su propio 100 %. Allí el 100 % era un banco fijo. Ahora cada docente abre temas, oculta ejercicios y agrega los suyos, así que hay que definir sobre qué se mide el avance.

## Decisión
1. Se conserva la regla: **nota ajustada = promedio de lo calificado × avance**, con el avance limitado a 100 % y un decimal. Por ejemplo, promedio 15,5 y 2 de 4 ejercicios dan 7,8.
2. El 100 % son los ejercicios que la sección **ya abrió** en la unidad para la carrera del estudiante, aunque el tema haya cerrado. No cuentan los temas programados ni los ejercicios ocultos.
3. El docente puede fijar una **meta por sección y unidad** («pido 6 ejercicios»), que reemplaza ese total.
4. Solo cuenta lo **calificado**. Lo entregado sin nota se informa aparte, con un aviso.
5. Sin nada calificado no hay nota: aparece vacía, no como cero.
6. Las certificaciones se muestran como avance y **no entran en la nota** (ADR-0009).
7. El estudiante ve su avance, su promedio y su nota ajustada por unidad, con **el mismo cálculo** que su docente. No ve los de nadie más.
8. La nota **no se guarda**: se calcula al consultarla, desde las entregas.

## Alternativas consideradas
- **Medir sobre todo el banco de la unidad:** penaliza a los estudiantes por temas que su docente todavía no abrió.
- **Guardar la nota calculada:** puede quedar desactualizada al corregir una nota.
- **Promedio general del curso, como dato adicional del reporte anterior:** se omite porque se califica por unidad.
- **Descarga en CSV:** fue la primera versión. La responsable pidió Excel el 2026-12-25 (ver «Actualización»).

## Consecuencias
- Abrir otro tema de la unidad baja el avance de todos hasta que entreguen, y ocultar un ejercicio lo sube. Fijar una meta evita esos cambios. Resuelve lo que dejó pendiente la ADR-0010.
- Lo ya calificado se conserva aunque el ejercicio se oculte o se borre.
- El registro descargado contiene nombres, correos y notas; una vez en la computadora del docente, la plataforma ya no lo protege. La pantalla lo advierte.
- El cálculo refleja el momento de la descarga: conviene descargar el registro al cerrar cada unidad.

## Actualización (2026-12-25): descarga en Excel
La responsable pidió un archivo de Excel en lugar del CSV, porque luego cruzará las notas con otros archivos. En CSV, según la configuración regional, Excel puede juntar las columnas o leer mal los decimales.

- El archivo tiene dos hojas: «Notas» (nota ajustada de las cuatro unidades) y «Detalle» (avance, promedio y certificaciones). Cada una tiene una sola fila de encabezado y una fila por estudiante. La primera columna es el correo, que sirve para cruzar.
- Las notas son números; «sin nota» queda vacío, no cero.
- Se usa `write-excel-file` (licencia MIT), que se descarga solo al pulsar el botón. Se eligió su variante de un solo hilo para no depender de «workers», que la política de seguridad del sitio podría bloquear.
