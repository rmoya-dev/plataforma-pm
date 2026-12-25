-- Revierte supabase/migrations/20261225040000_contenido_14_temas.sql
-- ATENCIÓN: borra las salas y el avance de los temas agregados. El tema 8 no se toca.
delete from public.meta_esquema where version = 12;
delete from public.salas where tema <> 8;
delete from public.relampago_rondas where tema <> 8;
delete from public.avances where certificacion <> 'modelado-exponencial';
delete from public.certificaciones where clave <> 'modelado-exponencial';
