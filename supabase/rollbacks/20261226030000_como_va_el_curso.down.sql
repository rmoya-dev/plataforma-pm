-- Revierte 20261226030000_como_va_el_curso.sql. No se pierden datos: la función solo lee.
delete from public.meta_esquema where version = 17;
drop function if exists public.como_va_el_curso(uuid);
