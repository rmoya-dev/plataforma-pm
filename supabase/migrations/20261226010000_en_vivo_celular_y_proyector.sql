-- H3 · En vivo para celular y proyector: nombre automático, tiempos y repaso (ADR-0017).
-- Reversión: supabase/rollbacks/20261226010000_en_vivo_celular_y_proyector.down.sql
--
-- Principios:
--   * Nadie contesta un formulario para jugar: el nombre del ranking se propone solo y se puede cambiar.
--   * La rapidez se mide sobre todo el tiempo elegido: analizar con calma no quita puntos de golpe.
--   * El repaso y la pregunta más fallada salen del servidor solo cuando la sala terminó.

-- ---------------------------------------------------------------------------
-- Tiempos
-- ---------------------------------------------------------------------------
alter table public.salas drop constraint salas_segundos_check;
alter table public.salas add constraint salas_segundos_check check (segundos in (60, 90, 120, 180));

-- Igual que antes, con 10 segundos antes de la primera pregunta: hay quien vuelve desde la videollamada.
create or replace function public.avanzar_sala(p_sala uuid, p_desde smallint)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v public.salas := public.sala_que_controlo(p_sala);
  v_inicia timestamptz := now() + case when p_desde = 0 then interval '10 seconds' else interval '4 seconds' end;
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
    update public.salas set
      estado = 'en_curso', pregunta = v.pregunta + 1,
      inicia_en = v_inicia,
      cierra_en = v_inicia + make_interval(secs => v.segundos)
    where id = v.id;
  end if;
end;
$$;

-- Suma 30 segundos a la pregunta abierta, hasta 2 minutos más de lo elegido.
create function public.sumar_tiempo(p_sala uuid, p_pregunta smallint)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v public.salas := public.sala_que_controlo(p_sala);
begin
  if v.estado <> 'en_curso' or v.pregunta <> p_pregunta or now() < v.inicia_en or now() >= v.cierra_en then
    raise exception 'pregunta_cerrada' using errcode = '55000';
  end if;
  if v.cierra_en + interval '30 seconds' > v.inicia_en + make_interval(secs => v.segundos + 120) then
    raise exception 'tiempo_maximo' using errcode = '55000';
  end if;
  update public.salas set cierra_en = cierra_en + interval '30 seconds' where id = v.id;
end;
$$;

-- ---------------------------------------------------------------------------
-- Nombre para el ranking
-- ---------------------------------------------------------------------------
-- Google entrega el nombre completo sin separar. Lo más común es «nombre apellido», «nombre apellido apellido»
-- o «nombre nombre apellido apellido». Solo se guarda si la persona todavía no tiene uno.
create function public.proponer_nombre_ranking()
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_palabras text[];
  v_total integer;
begin
  if exists (
    select 1 from public.perfiles
    where id = auth.uid() and (nombre_ranking is not null or (trim(nombres) <> '' and trim(apellidos) <> ''))
  ) then
    return;
  end if;
  v_palabras := array_remove(public.palabras_de_mi_nombre(), '');
  v_total := coalesce(cardinality(v_palabras), 0);
  if v_total = 0 then
    return;
  end if;
  update public.perfiles set nombre_ranking = initcap(v_palabras[1])
    || case
      when v_total = 1 then ''
      else ' ' || upper(left(v_palabras[case when v_total <= 3 then 2 else v_total - 1 end], 1)) || '.'
    end
  where id = auth.uid();
end;
$$;

-- Igual que antes, más `nombre`: cómo aparece ahora.
create or replace function public.mi_nombre_ranking()
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'palabras', to_jsonb(array_remove(public.palabras_de_mi_nombre(), '')),
    'listo', p.nombre_ranking is not null or (trim(p.nombres) <> '' and trim(p.apellidos) <> ''),
    'nombre', public.nombre_para_ranking(p)
  )
  from public.perfiles p where p.id = auth.uid();
$$;

-- Igual que antes, y propone el nombre al entrar.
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
  if found then
    perform public.proponer_nombre_ranking();
  end if;
end;
$$;

-- ---------------------------------------------------------------------------
-- Puntos
-- ---------------------------------------------------------------------------
-- Igual que antes, salvo los puntos por rapidez: se reparten en todo el tiempo elegido.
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
  -- 6 puntos por acertar y hasta 4 por rapidez. El tiempo agregado no da puntos por rapidez.
  insert into public.sala_respuestas (sala_id, estudiante_id, pregunta, opcion, correcta, puntos, milisegundos)
  values (p_sala, auth.uid(), p_pregunta, v_opcion, v_bien,
    case when v_bien then 6 + round(4 * greatest(0, 1 - v_ms / (v.segundos * 1000.0))) else 0 end, v_ms)
  on conflict do nothing;
end;
$$;

-- ---------------------------------------------------------------------------
-- Repaso de la sala terminada
-- ---------------------------------------------------------------------------
-- Cada pregunta jugada, con su solución, cuántos acertaron y lo que respondió quien consulta.
create function public.resumen_sala(p_sala uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v public.salas;
begin
  select * into v from public.salas where id = p_sala;
  if not found or not (
    public.es_admin() or public.dicta_seccion(v.seccion_id)
    or exists (select 1 from public.sala_participantes where sala_id = v.id and estudiante_id = auth.uid())
  ) then
    raise exception 'sin_permiso' using errcode = '42501';
  end if;
  if v.estado <> 'terminada' then
    raise exception 'sala_abierta' using errcode = '55000';
  end if;
  return jsonb_build_object(
    'participantes', (select count(*) from public.sala_participantes where sala_id = v.id),
    'preguntas', coalesce((
      select jsonb_agg(jsonb_build_object(
        'numero', q.numero,
        'enunciado', q.enunciado,
        'pista', q.pista,
        'correcta', q.opciones[q.correcta],
        'explicacion', q.explicacion,
        'aciertos', (select count(*) from public.sala_respuestas s
          where s.sala_id = v.id and s.pregunta = q.numero and s.correcta),
        'mi_respuesta', q.opciones[r.opcion],
        'acerte', coalesce(r.correcta, false)
      ) order by q.numero)
      from public.relampago_preguntas q
      left join public.sala_respuestas r
        on r.sala_id = v.id and r.pregunta = q.numero and r.estudiante_id = auth.uid()
      where q.tema = v.tema and q.ronda = v.ronda
        -- La última no cuenta si la sala terminó antes de que apareciera.
        and (q.numero < v.pregunta or (q.numero = v.pregunta and v.cierra_en > v.inicia_en))
    ), '[]'::jsonb)
  );
end;
$$;

revoke all on function
  public.sumar_tiempo(uuid, smallint), public.proponer_nombre_ranking(), public.resumen_sala(uuid)
  from public, anon, authenticated;
grant execute on function public.sumar_tiempo(uuid, smallint), public.resumen_sala(uuid) to authenticated;

insert into public.meta_esquema (version, descripcion)
values (15, 'En vivo para celular y proyector: nombre automático, tiempos y repaso (H3)');
