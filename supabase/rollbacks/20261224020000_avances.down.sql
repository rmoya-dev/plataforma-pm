-- Revierte supabase/migrations/20261224020000_avances.sql
-- Borra el avance de las certificaciones: expórtalo antes si importa.
delete from public.meta_esquema where version = 7;
drop function if exists public.registrar_avance(uuid, text, text[]);
drop table if exists public.avances;
drop table if exists public.certificaciones;
