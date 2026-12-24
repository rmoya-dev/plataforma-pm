-- H2 · Avance de las certificaciones cortas.
-- Reversión: supabase/rollbacks/20261224020000_avances.down.sql
--
-- Principios:
--   * Las certificaciones no llevan nota: se guarda qué retos se resolvieron y cuándo se completó.
--   * El avance solo crece: al unir dos dispositivos, un reto resuelto nunca se desmarca.
--   * Se acepta el avance de un tema que ya cerró, porque pudo resolverse sin conexión.

create table public.certificaciones (
  clave text primary key,
  tema smallint not null references public.temas (numero) on delete restrict,
  retos text[] not null check (cardinality(retos) > 0)
);
comment on table public.certificaciones is 'Retos de cada certificación publicada en content/. Una prueba comprueba que coincidan.';

create table public.avances (
  estudiante_id uuid not null references public.perfiles (id) on delete cascade,
  seccion_id uuid not null references public.secciones (id) on delete cascade,
  certificacion text not null references public.certificaciones (clave) on delete restrict,
  retos text[] not null default '{}',
  completado_en timestamptz,
  actualizado_en timestamptz not null default now(),
  primary key (estudiante_id, seccion_id, certificacion)
);
create index avances_seccion_idx on public.avances (seccion_id, certificacion);

create function public.registrar_avance(p_seccion uuid, p_certificacion text, p_retos text[])
returns text[]
language plpgsql security definer set search_path = ''
as $$
declare
  v_cert public.certificaciones;
  v_retos text[];
begin
  if not exists (select 1 from public.perfiles where id = auth.uid() and consentimiento_en is not null) then
    raise exception 'sin_consentimiento' using errcode = '42501';
  end if;
  select * into v_cert from public.certificaciones where clave = p_certificacion;
  if not found or not public.esta_matriculado(p_seccion) or not exists (
    select 1 from public.aperturas
    where seccion_id = p_seccion and tema = v_cert.tema and actividad = 'certificacion' and abre_en <= now()
  ) then
    raise exception 'certificacion_cerrada' using errcode = '42501';
  end if;

  insert into public.avances (estudiante_id, seccion_id, certificacion)
  values (auth.uid(), p_seccion, p_certificacion)
  on conflict do nothing;

  -- El update bloquea la fila: dos dispositivos a la vez no se pisan.
  update public.avances a set
    retos = array(
      select r from unnest(v_cert.retos) with ordinality as t (r, n)
      where r = any (a.retos) or r = any (p_retos) order by n
    ),
    actualizado_en = now()
  where a.estudiante_id = auth.uid() and a.seccion_id = p_seccion and a.certificacion = p_certificacion
  returning a.retos into v_retos;

  if cardinality(v_retos) = cardinality(v_cert.retos) then
    update public.avances set completado_en = now()
    where estudiante_id = auth.uid() and seccion_id = p_seccion and certificacion = p_certificacion
      and completado_en is null;
  end if;
  return v_retos;
end;
$$;

alter table public.certificaciones enable row level security;
alter table public.avances enable row level security;
create policy certificaciones_leer on public.certificaciones for select to authenticated using (true);
create policy avances_leer on public.avances
  for select to authenticated
  using (estudiante_id = auth.uid() or public.dicta_seccion(seccion_id) or public.es_admin());

revoke all on public.certificaciones, public.avances from anon, authenticated;
grant select on public.certificaciones, public.avances to authenticated;
revoke all on function public.registrar_avance(uuid, text, text[]) from public, anon, authenticated;
grant execute on function public.registrar_avance(uuid, text, text[]) to authenticated;

insert into public.certificaciones (clave, tema, retos) values
  ('modelado-exponencial', 8, array['multa', 'olvido', 'punto-comun', 'rango-abajo', 'dominio-rango', 'testigo', 'rumor', 'practicante', 'peritaje']);

insert into public.meta_esquema (version, descripcion)
values (7, 'Avance de las certificaciones cortas (H2)');
