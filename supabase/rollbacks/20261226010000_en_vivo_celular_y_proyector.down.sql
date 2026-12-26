-- Revierte 20261226010000_en_vivo_celular_y_proyector.sql.
-- Las salas de 3 minutos pasan a 2; los nombres propuestos se conservan.
delete from public.meta_esquema where version = 15;
drop function if exists public.sumar_tiempo(uuid, smallint);
drop function if exists public.resumen_sala(uuid);

alter table public.salas drop constraint salas_segundos_check;
update public.salas set segundos = 120 where segundos = 180;
alter table public.salas add constraint salas_segundos_check check (segundos in (60, 90, 120));

create or replace function public.mi_nombre_ranking()
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'palabras', to_jsonb(array_remove(public.palabras_de_mi_nombre(), '')),
    'listo', p.nombre_ranking is not null or (trim(p.nombres) <> '' and trim(p.apellidos) <> '')
  )
  from public.perfiles p where p.id = auth.uid();
$$;

create or replace function public.avanzar_sala(p_sala uuid, p_desde smallint)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v public.salas := public.sala_que_controlo(p_sala);
begin
  if v.estado = 'terminada' or v.pregunta <> p_desde then
    return;
  end if;
  if v.cierra_en > now() then
    raise exception 'pregunta_abierta' using errcode = '55000';
  end if;
  if v.pregunta = (select count(*) from public.relampago_preguntas where tema = v.tema and ronda = v.ronda) then
    update public.salas set estado = 'terminada', terminada_en = now() where id = v.id;
  else
    -- Unos segundos de cuenta regresiva, para que todos empiecen a la vez.
    update public.salas set
      estado = 'en_curso', pregunta = v.pregunta + 1,
      inicia_en = now() + interval '4 seconds',
      cierra_en = now() + interval '4 seconds' + make_interval(secs => v.segundos)
    where id = v.id;
  end if;
end;
$$;

create or replace function public.entrar_sala(p_sala uuid)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v public.salas;
begin
  if not exists (select 1 from public.perfiles where id = auth.uid() and consentimiento_en is not null) then
    raise exception 'sin_consentimiento' using errcode = '42501';
  end if;
  select * into v from public.salas where id = p_sala and estado <> 'terminada';
  if not found or not public.esta_matriculado(v.seccion_id) then
    raise exception 'sala_cerrada' using errcode = '42501';
  end if;
  insert into public.sala_participantes (sala_id, estudiante_id) values (p_sala, auth.uid()) on conflict do nothing;
end;
$$;

create or replace function public.responder_relampago(p_sala uuid, p_pregunta smallint, p_opcion integer)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v public.salas;
  q public.relampago_preguntas;
  v_ms integer;
  v_opcion integer;
  v_bien boolean;
begin
  perform public.entrar_sala(p_sala);
  if exists (
    select 1 from public.sala_respuestas
    where sala_id = p_sala and estudiante_id = auth.uid() and pregunta = p_pregunta
  ) then
    return;
  end if;
  select * into v from public.salas where id = p_sala;
  if v.estado <> 'en_curso' or v.pregunta <> p_pregunta or now() < v.inicia_en or now() >= v.cierra_en then
    raise exception 'pregunta_cerrada' using errcode = '55000';
  end if;
  select * into q from public.relampago_preguntas where tema = v.tema and ronda = v.ronda and numero = p_pregunta;
  v_opcion := (public.orden_de_opciones(v.secreto, auth.uid(), p_pregunta, cardinality(q.opciones)))[p_opcion];
  if v_opcion is null then
    raise exception 'opcion_no_valida' using errcode = '22023';
  end if;
  v_ms := extract(epoch from now() - v.inicia_en) * 1000;
  v_bien := v_opcion = q.correcta;
  -- 6 puntos por acertar y hasta 4 por rapidez, que se agotan al minuto (D17).
  insert into public.sala_respuestas (sala_id, estudiante_id, pregunta, opcion, correcta, puntos, milisegundos)
  values (p_sala, auth.uid(), p_pregunta, v_opcion, v_bien,
    case when v_bien then 6 + round(4 * greatest(0, 1 - v_ms / 60000.0)) else 0 end, v_ms)
  on conflict do nothing;
end;
$$;

drop function if exists public.proponer_nombre_ranking();
