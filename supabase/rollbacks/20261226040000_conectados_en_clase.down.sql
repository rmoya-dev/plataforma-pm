-- Revierte 20261226040000_conectados_en_clase.sql. Se pierde solo el último aviso de conexión.
drop function public.conectados(uuid, text);
drop function public.avisar_presencia(uuid, text);
alter table public.avances drop column visto_en;
delete from public.meta_esquema where version = 18;
