-- Revierte supabase/migrations/20261224000000_temas_y_ejercicios.sql
-- Borra el banco de ejercicios y las aperturas: exporta esos datos antes si importan.
delete from public.meta_esquema where version = 5;

drop function if exists public.guardar_ejercicios(jsonb);
drop function if exists public.guardar_ejercicio(jsonb);

drop table if exists public.ejercicios_ocultos;
drop table if exists public.ejercicio_claves;
drop table if exists public.ejercicios;
drop table if exists public.aperturas;
drop table if exists public.temas;

drop function if exists public.validar_ejercicio();
drop function if exists public.edita_clave(uuid);
drop function if exists public.edita_ejercicio(uuid);
drop function if exists public.lee_banco(uuid);
drop function if exists public.puede_ver_ejercicio(uuid);
drop function if exists public.tema_visible(smallint);

alter table public.secciones drop column if exists modalidad;
drop type if exists public.dificultad;
drop type if exists public.actividad;
drop type if exists public.modalidad;
