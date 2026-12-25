-- Revierte supabase/migrations/20261225000000_avance_y_notas.sql
-- Borra las metas por unidad. Las notas no se pierden: se calculan desde las entregas.
delete from public.meta_esquema where version = 8;
drop function if exists public.registro_notas(uuid);
drop table if exists public.metas_unidad;
