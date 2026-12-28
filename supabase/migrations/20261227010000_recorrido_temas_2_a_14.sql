-- Temas 2 al 14 con el recorrido del tema 1 (docs/ENCARGO_MEJORA_PEDAGOGICA.md).
--
-- Los retos conservan su clave: cambia el orden, no la identidad. Ningún avance ni XP se pierde.
--
-- Reversión: supabase/rollbacks/20261227010000_recorrido_temas_2_a_14.down.sql

insert into public.certificaciones (clave, tema, retos) values
  ('ecuaciones-cuadraticas', 2, array['cortes', 'coeficientes', 'cuantas', 'factoriza', 'formula', 'perdida', 'mural', 'aforo', 'alquiler']),
  ('maximos-minimos', 4, array['tabla', 'signo', 'forma', 'estudio', 'defensoria', 'error', 'memoria', 'terapia', 'renta']),
  ('sistemas-metodos', 5, array['cruce', 'comprueba', 'cuantas', 'sustitucion', 'reduccion', 'igualacion', 'suma', 'cero-cero', 'facturas'])
on conflict (clave) do update set retos = excluded.retos;
