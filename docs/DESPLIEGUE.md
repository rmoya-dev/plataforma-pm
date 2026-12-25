# Despliegue en la nube

Guía para crear el ambiente de ensayo (`staging`) y, después, producción. Las cuentas y su plan los decide la responsable (ADR-0006 y ADR-0008). **Ninguna clave secreta se escribe aquí, en el repositorio ni en un chat.**

## Estado del ambiente de ensayo (25/12/2026)

| Paso | Estado |
|---|---|
| Organización «Plataforma PM» en Supabase | Creada |
| Proyecto `plataforma-pm-staging` en São Paulo (ADR-0012) | Creado y vinculado |
| Tablas y permisos (esquema v12) | Aplicados: 21 tablas; permisos, cálculo de notas y sala en vivo comprobados; sin datos de prueba |
| Actualización automática desde GitHub | Conectada a `rmoya-dev/plataforma-pm`, rama `main`; comprobada con la v11 y la v12 (25/12/2026) |
| Filtro de correos de la Universidad | Activo: un correo de otro dominio recibe un error 403 |
| Página en Cloudflare | Publicada en <https://plataforma-pm-staging.pages.dev>; conecta con el servidor (esquema v12) |
| Dirección de la página en Supabase (*Site URL* y *Redirect URLs*) | Registrada |
| Ingreso con Google | Activo, en modo de prueba: solo entran las personas de la lista de Google |
| Prueba con una cuenta de la Universidad | Correcta con la cuenta de la responsable; falta una de estudiante |
| Nombre y apellido por separado | **No llegan:** Google entregó solo el nombre completo |
| Rechazo de una cuenta de Gmail desde la página | Correcto: la rechaza y no se crea ninguna cuenta |
| Rol de administradora | Asignado a la responsable |
| Banco base de ejercicios | 114 cargados, idénticos al original; una cuenta sin sección no ve ejercicios ni respuestas |
| Publicar la aplicación en Google | Pendiente, necesario antes de que entren estudiantes |

**Quién hace qué:** la responsable inicia sesión en cada servicio y escribe contraseñas, tokens y secretos. Claude Code hace el resto, y pide confirmación antes de crear cuentas o proyectos, autorizar accesos o publicar.

## Antes de empezar

- **Supabase gratuito:** hasta 2 proyectos activos por persona, sumando todas las organizaciones donde es propietaria o administradora; los pausados no cuentan ([fuente](https://supabase.com/docs/guides/platform/billing-on-supabase)). Un proyecto gratuito y uno Pro no pueden estar en la misma organización.
- **Correo:** sin un servicio propio (SMTP), Supabase solo escribe a los miembros del equipo y 2 mensajes por hora ([fuente](https://supabase.com/docs/guides/auth/auth-smtp)). Por eso Google es la vía de ingreso y el enlace por correo se oculta hasta configurar ese servicio.
- No se reutilizan proyectos de otras iniciativas (CLAUDE.md, sección 8).
- Producción no recibe estudiantes hasta que la Universidad apruebe el aviso (`docs/AVISO_PRIVACIDAD.md`).

## 1. Supabase

1. Crear un proyecto nuevo, `plataforma-pm-staging`, con PostgreSQL 17 y región São Paulo (`sa-east-1`), la más cercana al Perú. En *Data access* se dejan los valores iniciales: las primeras migraciones cuentan con el permiso automático sobre las tablas nuevas, y todas tienen seguridad por fila.
2. Crear un token de acceso con vencimiento corto (**Account → Access Tokens**) y ponerlo en `.env.nube`, que Git ignora, como `SUPABASE_ACCESS_TOKEN=…`. Limitarlo a este proyecto, con lectura y escritura en *Project settings*, *Database*, *Migrations* y *Auth config*, y solo lectura en *Advisors*, *Connection pooling*, *API keys* y *API key secrets*. Así no se cambia la cuenta que ya usa la CLI. Se anula al terminar.
3. Enlazar y aplicar las migraciones. **Sin** `--include-seed`: la semilla tiene cuentas ficticias. `--remote` es necesario: sin él, la CLI actúa sobre la base local.

   ```bash
   supabase link --project-ref <ref>
   ```
   ```bash
   supabase db push --remote --dry-run
   ```
   ```bash
   supabase db push --remote
   ```

4. **Authentication → Hooks:** activar «Before User Created» con la función `public.hook_antes_de_crear_usuario`.
5. **Authentication → URL Configuration:** la dirección de Cloudflare como *Site URL* y en *Redirect URLs*.

No usar `supabase config push`: `config.toml` tiene valores solo para el ambiente local.

## 2. Google

1. En Google Cloud, crear un proyecto propio de la plataforma y configurar la pantalla de consentimiento. Solo los permisos `openid`, correo y perfil.
2. Público: **interno** si el proyecto pertenece a la organización de la Universidad; si no, **externo** y publicado.
3. Crear un cliente OAuth de tipo aplicación web:
   - Origen autorizado: la dirección de Cloudflare.
   - Redirección autorizada: `https://<ref>.supabase.co/auth/v1/callback`.
4. La responsable pulsa **Create** y copia el identificador y el secreto en Supabase, **Authentication → Providers → Google**. *Skip nonce checks* y *Allow users without an email* quedan apagados.
5. Mientras la aplicación esté en modo de prueba, agregar los correos en **Audience → Test users** (máximo 100).
6. Antes de abrirla a estudiantes, completar **Branding** y publicar la aplicación. Según la [ayuda de Google](https://support.google.com/cloud/answer/15549049):
   - **Correo de asistencia:** lo ven los estudiantes. Sirve cualquier dominio, pero debe ser una cuenta de Google que sea editora o propietaria del proyecto, o un grupo de Google que administre la responsable. Se elige con esa cuenta iniciada.
   - **Página de inicio y aviso de privacidad:** la dirección de la página y la misma con `/privacidad`. Ambas se ven sin iniciar sesión.
   - **Sin verificación de marca**, Google muestra el dominio en lugar del nombre y el logo. Falta comprobar si acepta una dirección `pages.dev`.

El área de TI de la Universidad puede bloquear aplicaciones externas: hay que probar con una cuenta de estudiante. El dominio lo comprueba el servidor; el filtro de Google es solo una ayuda.

## 3. Cloudflare Pages

El proyecto se llama `plataforma-pm-staging`; `plataforma-pm` queda reservado para la versión definitiva. La dirección `.pages.dev` no se puede cambiar después. En GitHub, la aplicación de Cloudflare tiene acceso solo a los repositorios elegidos, y ese permiso se cambia con la cuenta dueña del repositorio.

Cada cambio en `main` se publica solo, y cada rama genera una vista previa. El ingreso con Google no funciona en las vistas previas, porque su dirección no está autorizada.

Conectar el repositorio con estos valores:

| Campo | Valor |
|---|---|
| Rama de producción | `main` |
| Comando | `npm run build` |
| Carpeta de salida | `apps/web/dist` |
| `NODE_VERSION` | `22` |
| `VITE_SUPABASE_URL` | `https://<ref>.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | clave **publicable** (nunca la secreta) |
| `VITE_DOMINIOS_PERMITIDOS` | `continental.edu.pe` |
| `VITE_GOOGLE_HABILITADO` | `true` |
| `VITE_CORREO_HABILITADO` | `false` hasta tener SMTP |

Las cabeceras de seguridad están en `apps/web/public/_headers`.

## 4. Comprobar

1. El pie de página dice «Conectado» y la versión del esquema (v9 desde la pestaña «En vivo»).
2. Una cuenta de la Universidad ingresa; una de Gmail recibe el mensaje «Esa cuenta no es de la Universidad».
3. Nombrar a la administradora una sola vez (`docs/MODELO_DATOS.md`) y comprobar cómo llegó el nombre (Google no separa el apellido; ver `docs/MODELO_DATOS.md`).
4. Cargar el banco base con «Pegar varios».
5. Con datos ficticios: abrir un tema, entregar una foto desde un celular real y calificarla.
6. En Supabase, revisar **Advisors → Security**. Son esperables los avisos sobre funciones *security definer* (cada una comprueba el rol por dentro) y el de `meta_esquema` sin reglas (nadie la lee directamente).

## Actualizar cuando cambia el esquema

En el ensayo, integrar en `main` publica la página y aplica las migraciones nuevas, sin tokens: Supabase está conectado a GitHub (**Project Settings → Integrations → GitHub**). La página y la base se actualizan por separado y pueden no coincidir durante unos minutos; el pie de página lo avisa.

1. Se integra el *pull request*, con todas las comprobaciones en verde. **Integrar equivale a cambiar la base de ensayo**: conviene mirar antes las migraciones que incluye.
2. Se comprueba la versión en el pie de página.
3. Si no cambia, se revisa el resultado en Supabase. Como respaldo, se aplica a mano con un token temporal (sección 1, pasos 2 y 3).

Configuración: carpeta `.`, *Deploy to production* activo con la rama `main` y ramas automáticas desactivadas, porque son de pago. Supabase llama «production» a la base principal de cada proyecto; aquí es la de ensayo. Por defecto solo aplica migraciones, funciones y depósitos declarados en `config.toml`, no la configuración de acceso ni la semilla ([fuente](https://supabase.com/docs/guides/deployment/branching/github-integration)). Cada migración corre en una transacción: no admite `create index concurrently`.

La conexión usa la cuenta de GitHub dueña del repositorio, que puede tener un correo distinto del de Supabase. Se le da acceso solo a `plataforma-pm`: el permiso incluye escribir en comprobaciones, *pull requests* y flujos de trabajo.

**Producción no se conecta así:** sus migraciones se aplican a mano, con la aprobación de la responsable.

Última actualización del ensayo: v12 (certificaciones y retos en vivo de los 14 temas), el 25/12/2026, aplicada desde GitHub. El servicio de tiempo real crea sus tablas en la primera conexión: antes de eso, los avisos de la sala no salen. En un servidor nuevo, abrir la pestaña «En vivo» con una sección creada antes de la primera clase.

## Reversión

- **Página:** en Cloudflare Pages, volver a un despliegue anterior.
- **Base de datos:** aplicar el archivo de `supabase/rollbacks/`. Los que borran tablas avisan en su cabecera; antes hay que exportar los datos.
