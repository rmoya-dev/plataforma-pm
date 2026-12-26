# Aviso de privacidad — borrador para la Universidad

- **Estado:** Borrador del 24/12/2026. **No es un texto legal aprobado.** Debe revisarlo el área competente de la Universidad antes de que ingrese un estudiante real (Ley 29733).
- Para pedir la aprobación: `docs/SOLICITUD_APROBACION_AVISO.md`.
- **En la plataforma:** el texto completo es público en `/privacidad` (`Privacidad.tsx`) y el resumen que se acepta está en `AvisoPrivacidad.tsx`, ambos en `apps/web/src/pantallas/`. Si cambia uno, se cambian los otros. Mientras falten los datos de la tabla, la página lo dice.

## Datos que faltan

| Dato | Quién lo define |
|---|---|
| **[RESPONSABLE]**: quién responde por los datos | Universidad |
| **[CONTACTO]**: correo para ejercer derechos | Universidad |
| **[PLAZO]**: cuánto se guardan los datos, las notas y las fotos | Responsable de producto con la Universidad |
| Si corresponde registrar el banco de datos y declarar la transferencia fuera del Perú | Área legal |
| Qué alternativa tiene quien no acepta | Docente y Universidad |
| Tratamiento de estudiantes menores de edad, si los hubiera | Área legal |

## Texto propuesto

**A quién se aplica.** A estudiantes y docentes que usan la plataforma.

**Qué recibimos de Google.** Tu nombre, tu correo y la dirección de tu foto de perfil. Los usamos solo para identificarte. La foto no se muestra en la plataforma. No recibimos tu contraseña ni accedemos a tus correos, archivos o contactos.

**Para qué usamos tus datos.** La plataforma apoya el curso de Pensamiento Matemático: te muestra los temas y ejercicios de tu sección, recibe tus entregas y permite que tu docente las califique. El responsable de tus datos es **[RESPONSABLE]**.

**Qué guardamos.** De todos: nombre, correo institucional y la fecha en que se aceptó el aviso. De los estudiantes: carrera, sección, avance, la última vez que tuvieron abierta cada certificación, respuestas y las fotos de los ejercicios entregados, con su nota y comentario. De los docentes: secciones, ejercicios propios, las calificaciones que registran, los cargos que tuvieron en la plataforma con sus fechas y el último día en que la usaron (solo el día, no la hora ni el tiempo de uso). El correo puede contener tu número de DNI, por eso nunca lo mostramos a tus compañeros. No pedimos teléfono, dirección ni ubicación. Las fotos se procesan en tu dispositivo antes de enviarse, lo que elimina los datos ocultos de la cámara.

**Quién los ve.** Tu docente y la administradora de la plataforma. Tus compañeros solo ven tu nombre y la inicial de tu apellido en las actividades en grupo. No vendemos tus datos ni los usamos para publicidad.

Los datos de un docente los ve la administradora. El responsable de asignatura del periodo ve su nombre, correo, último día de uso y totales por sección, como cuántos temas abrió o cuántas entregas faltan calificar; no ve notas ni nombres de estudiantes de otros docentes. Sirve para acompañar el curso, no para evaluar al docente.

**Dónde están.** En Supabase, un servicio en la nube con servidores fuera del Perú. El ingreso usa tu cuenta de Google institucional y la página se publica con Cloudflare.

**Cuánto tiempo.** **[PLAZO]**. Después se eliminan.

**Tus derechos.** Puedes pedir acceso a tus datos, corregirlos, eliminarlos u oponerte a su uso escribiendo a **[CONTACTO]** o hablando con tu docente.

**Tu decisión.** Si no aceptas, no guardaremos tu avance ni tus entregas en la plataforma. Conversa con tu docente sobre cómo cumplir las actividades.

## Comprobación con el sistema

- El consentimiento guarda su fecha en `perfiles.consentimiento_en`; sin él, el servidor rechaza las entregas.
- Supabase guarda en el registro de ingreso lo que envía Google, incluida la dirección de la foto de perfil. La plataforma no la usa.
- Al iniciar sesión se crea el perfil (nombre y correo) **antes** de mostrar el aviso. Conviene que la Universidad lo sepa.
- La eliminación de datos es manual y las fotos se borran aparte (ADR-0011).
