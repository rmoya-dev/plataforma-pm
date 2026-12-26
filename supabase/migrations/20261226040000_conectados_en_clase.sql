-- H6 · Quién está conectado a la certificación durante la clase.
-- Reversión: supabase/rollbacks/20261226040000_conectados_en_clase.down.sql
--
-- El dispositivo del estudiante avisa cada cierto tiempo mientras tiene la certificación a la vista (ADR-0019).
-- Solo se guarda el último aviso, que reemplaza al anterior: no queda un historial de conexiones.

alter table public.avances add column visto_en timestamptz;
comment on column public.avances.visto_en is 'Último aviso de que la certificación está abierta y a la vista. Se reemplaza; no es un historial.';

create function public.avisar_presencia(p_seccion uuid, p_certificacion text)
returns void
language sql security definer set search_path = ''
as $$
  -- Solo la fila propia, que registrar_avance creó con sus permisos y el consentimiento.
  update public.avances set visto_en = now()
  where estudiante_id = auth.uid() and seccion_id = p_seccion and certificacion = p_certificacion
    and public.esta_matriculado(p_seccion);
$$;

-- El plazo se mide con el reloj del servidor: el de cada dispositivo puede estar adelantado o atrasado.
-- Sin «security definer»: valen los permisos de lectura de avances (el estudiante, su docente y administración).
create function public.conectados(p_seccion uuid, p_certificacion text)
returns setof uuid
language sql stable set search_path = ''
as $$
  select estudiante_id from public.avances
  where seccion_id = p_seccion and certificacion = p_certificacion and visto_en > now() - interval '60 seconds';
$$;

revoke all on function public.avisar_presencia(uuid, text), public.conectados(uuid, text)
  from public, anon, authenticated;
grant execute on function public.avisar_presencia(uuid, text), public.conectados(uuid, text) to authenticated;

insert into public.meta_esquema (version, descripcion)
values (18, 'Quién está conectado a la certificación durante la clase (H6)');
