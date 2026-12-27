import type { SupabaseClient } from '@supabase/supabase-js';
import { useCallback, useEffect, useRef, useState } from 'react';
import { conReintentos } from './entregas.ts';

export interface Solucion {
  /** Posición de la correcta en el orden en que esta persona ve las alternativas, desde 1. */
  correcta: number;
  explicacion: string;
  mis_puntos: number | null;
  /** Cuántos eligieron cada alternativa, en el mismo orden. */
  elegidas: number[];
}

export interface PreguntaEnVivo {
  numero: number;
  enunciado: string;
  /** Regla que ayuda a pensar, sin revelar la respuesta. */
  pista?: string | null;
  opciones: string[];
  inicia_en: string;
  cierra_en: string;
  mi_opcion: number | null;
  respondieron: number;
  /** Llega solo cuando la pregunta ya cerró. */
  solucion: Solucion | null;
}

export interface Puesto {
  puesto: number;
  nombre: string;
  puntos: number;
  aciertos: number;
  yo: boolean;
}

export interface Sala {
  id: string;
  estado: 'espera' | 'en_curso' | 'terminada';
  titulo: string;
  segundos: number;
  /** Si el docente la activó, responder pronto da hasta 4 de los 10 puntos. */
  rapidez: boolean;
  total: number;
  participantes: number;
  entre: boolean;
  pregunta: PreguntaEnVivo | null;
  ranking: Puesto[];
  yo: Omit<Puesto, 'nombre' | 'yo'> | null;
}

/** Analizar toma tiempo: se propone 1½ minutos y el docente puede cambiarlo. */
export const SEGUNDOS_INICIALES = 90;

export const TIEMPOS = [
  { segundos: 60, texto: '1 minuto' },
  { segundos: 90, texto: '1½ minutos' },
  { segundos: 120, texto: '2 minutos' },
  { segundos: 180, texto: '3 minutos' },
] as const;

const MENSAJES: Record<string, string> = {
  ya_hay_sala: 'Esta sección ya tiene una sala abierta.',
  pregunta_abierta: 'La pregunta sigue abierta. Ciérrala antes de pasar a la siguiente.',
  pregunta_cerrada: 'La pregunta ya cerró y tu respuesta no llegó a tiempo.',
  tiempo_maximo: 'Ya agregaste el máximo: 2 minutos más por pregunta.',
  sala_cerrada: 'La sala ya terminó.',
  sin_permiso: 'No tienes permiso para esta sala.',
  sin_consentimiento: 'Primero debes aceptar el aviso de privacidad.',
  nombre_no_valido: 'Elige dos palabras distintas de tu nombre.',
};

/** Si el servidor respondió que no, se avisa en el acto; solo se reintenta cuando no hubo respuesta. */
async function llamar(sb: SupabaseClient, funcion: string, datos: Record<string, unknown>): Promise<unknown> {
  const r = await conReintentos(async () => {
    const { data, error } = await sb.rpc(funcion, datos);
    if (error && !error.code) throw new Error('Sin conexión. Revisa tu internet y vuelve a intentarlo.');
    return { data: data as unknown, error };
  });
  if (r.error) throw new Error(MENSAJES[r.error.message] ?? 'No se pudo completar. Inténtalo otra vez.');
  return r.data;
}

export const abrirSala = (
  sb: SupabaseClient,
  seccionId: string,
  tema: number,
  ronda: number,
  segundos: number,
  rapidez: boolean,
) =>
  llamar(sb, 'abrir_sala', {
    p_seccion: seccionId,
    p_tema: tema,
    p_ronda: ronda,
    p_segundos: segundos,
    p_rapidez: rapidez,
  });
export const avanzarSala = (sb: SupabaseClient, salaId: string, desde: number) =>
  llamar(sb, 'avanzar_sala', { p_sala: salaId, p_desde: desde });
export const cerrarPregunta = (sb: SupabaseClient, salaId: string, pregunta: number) =>
  llamar(sb, 'cerrar_pregunta', { p_sala: salaId, p_pregunta: pregunta });
export const sumarTiempo = (sb: SupabaseClient, salaId: string, pregunta: number) =>
  llamar(sb, 'sumar_tiempo', { p_sala: salaId, p_pregunta: pregunta });
export const terminarSala = (sb: SupabaseClient, salaId: string) => llamar(sb, 'terminar_sala', { p_sala: salaId });
export const entrarSala = (sb: SupabaseClient, salaId: string) => llamar(sb, 'entrar_sala', { p_sala: salaId });
export const responder = (sb: SupabaseClient, salaId: string, pregunta: number, opcion: number) =>
  llamar(sb, 'responder_relampago', { p_sala: salaId, p_pregunta: pregunta, p_opcion: opcion });

export interface NombreRanking {
  palabras: string[];
  /** Cómo aparece ahora, por ejemplo «María Q.». */
  nombre: string;
}
export const miNombreRanking = async (sb: SupabaseClient) =>
  (await llamar(sb, 'mi_nombre_ranking', {})) as NombreRanking;
export const elegirNombreRanking = (sb: SupabaseClient, nombre: number, apellido: number) =>
  llamar(sb, 'elegir_nombre_ranking', { p_nombre: nombre, p_apellido: apellido });

// ---------------------------------------------------------------- Repaso

export interface PreguntaJugada {
  numero: number;
  enunciado: string;
  pista: string | null;
  correcta: string;
  explicacion: string;
  /** Cuántos participantes acertaron. */
  aciertos: number;
  mi_respuesta: string | null;
  acerte: boolean;
}

export interface Resumen {
  tema: number;
  participantes: number;
  preguntas: PreguntaJugada[];
}

export const resumenSala = async (sb: SupabaseClient, salaId: string) =>
  (await llamar(sb, 'resumen_sala', { p_sala: salaId })) as Resumen;

/** El repaso no cambia cuando la sala terminó: se pide una sola vez. */
export function useResumen(sb: SupabaseClient, salaId: string): { resumen: Resumen | null; error: boolean } {
  const [estado, setEstado] = useState<{ resumen: Resumen | null; error: boolean }>({ resumen: null, error: false });
  useEffect(() => {
    let vivo = true;
    resumenSala(sb, salaId).then(
      (resumen) => vivo && setEstado({ resumen, error: false }),
      () => vivo && setEstado({ resumen: null, error: true }),
    );
    return () => {
      vivo = false;
    };
  }, [sb, salaId]);
  return estado;
}

/** La pregunta con menos aciertos; `null` si todos acertaron todas o nadie participó. */
export function masFallada(r: Resumen): PreguntaJugada | null {
  const peor = r.preguntas.reduce<PreguntaJugada | null>((m, p) => (!m || p.aciertos < m.aciertos ? p : m), null);
  return peor && peor.aciertos < r.participantes ? peor : null;
}

/** Lo que esta persona acertó y a la mayoría le costó: un logro concreto, sin importar su puesto. */
export function logro(r: Resumen): { numero: number; porcentaje: number } | null {
  if (r.participantes < 2) return null;
  const mejor = r.preguntas
    .filter((p) => p.acerte)
    .reduce<PreguntaJugada | null>((m, p) => (!m || p.aciertos < m.aciertos ? p : m), null);
  const porcentaje = mejor ? Math.round((100 * mejor.aciertos) / r.participantes) : 100;
  return mejor && porcentaje <= 50 ? { numero: mejor.numero, porcentaje } : null;
}

/** Porcentaje de aciertos de toda la sala; quien no respondió cuenta como no acertado. */
export function porcentajeAciertos(r: Resumen): number {
  const posibles = r.participantes * r.preguntas.length;
  return posibles === 0 ? 0 : Math.round((100 * r.preguntas.reduce((n, p) => n + p.aciertos, 0)) / posibles);
}

/** Un mensaje que reconoce el avance, no solo el primer puesto. */
export function mensajeFinal(sala: Pick<Sala, 'yo' | 'ranking'>): string {
  const { yo, ranking } = sala;
  if (!yo) return '';
  if (yo.puntos === 0) return 'Repasa las preguntas de abajo: la próxima ronda empieza de cero.';
  if (yo.puesto === 1) return '¡Primer puesto!';
  if (yo.puesto <= 3) return '¡Estás en el podio!';
  const falta = (ranking[2]?.puntos ?? yo.puntos) - yo.puntos;
  if (falta === 0) return 'Empataste en puntos con el podio: solo te ganó la rapidez.';
  return `Estás a ${falta} ${falta === 1 ? 'punto' : 'puntos'} del podio.`;
}

// ---------------------------------------------------------------- Asistencia

/** Solo para quien dicta la sección. */
export interface Asistencia {
  matriculados: number;
  /** Como en el ranking; primero quien acaba de entrar. */
  entraron: string[];
  /** `con_cuenta` es falso si todavía no ingresó nunca a la plataforma. */
  faltan: { nombre: string; con_cuenta: boolean }[];
}

/** Se vuelve a pedir cuando cambia el número de participantes. */
export function useAsistencia(sb: SupabaseClient, sala: Pick<Sala, 'id' | 'participantes'>): Asistencia | null {
  const [asistencia, setAsistencia] = useState<Asistencia | null>(null);
  const { id, participantes } = sala;
  useEffect(() => {
    let vivo = true;
    llamar(sb, 'asistencia_sala', { p_sala: id }).then(
      (a) => vivo && setAsistencia(a as Asistencia),
      () => {
        /* es informativo: el conteo de la sala sigue a la vista */
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, id, participantes]);
  return asistencia;
}

// ---------------------------------------------------------------- Entrada directa

/** Dirección del código QR y del enlace para el chat. */
export const RUTA_ENTRAR = '/entrar';
const CLAVE_ENTRADA = 'pm-entrar-sala';
export const VIGENCIA_ENTRADA = 10 * 60_000;

/** Se guarda porque el ingreso con Google o por correo vuelve a la página de inicio, a veces en otra pestaña. */
export function recordarEntrada(ahora = Date.now()): void {
  try {
    localStorage.setItem(CLAVE_ENTRADA, String(ahora));
  } catch {
    /* sin almacenamiento, el aviso de la sala aparece igual */
  }
}

/** ¿Llegó hace poco por el QR o el enlace? */
export function entradaPendiente(ahora = Date.now()): boolean {
  try {
    const desde = Number(localStorage.getItem(CLAVE_ENTRADA));
    return desde > 0 && ahora - desde < VIGENCIA_ENTRADA;
  } catch {
    return false;
  }
}

export function olvidarEntrada(): void {
  try {
    localStorage.removeItem(CLAVE_ENTRADA);
  } catch {
    /* nada que olvidar */
  }
}

// ---------------------------------------------------------------- Proyección

export const RUTA_PROYECCION = '/proyectar';
export const enlaceProyeccion = (seccionId: string) => `${RUTA_PROYECCION}?seccion=${encodeURIComponent(seccionId)}`;

/** Lo más común: «nombre apellido», «nombre apellido apellido» o «nombre nombre apellido apellido». Desde 1. */
export function apellidoProbable(palabras: readonly string[]): number {
  return palabras.length <= 3 ? Math.min(2, palabras.length) : palabras.length - 1;
}

export interface Ronda {
  tema: number;
  ronda: number;
  titulo: string;
}

export async function cargarRondas(sb: SupabaseClient): Promise<Ronda[]> {
  const { data, error } = await sb.from('relampago_rondas').select('tema, ronda, titulo').order('tema').order('ronda');
  if (error) throw new Error(error.message);
  return (data ?? []) as Ronda[];
}

/** Sección que tiene una sala en marcha, para volver a ella si el docente recarga la página. */
export async function seccionConSala(sb: SupabaseClient): Promise<string | null> {
  const { data, error } = await sb
    .from('salas')
    .select('seccion_id')
    .neq('estado', 'terminada')
    .order('abierta_en', { ascending: false })
    .limit(1);
  if (error) throw new Error(error.message);
  return (data as { seccion_id: string }[])[0]?.seccion_id ?? null;
}

// ---------------------------------------------------------------- Reloj

export type Momento = 'cuenta' | 'abierta' | 'cerrada';

/** En qué va la pregunta según la hora del servidor, y cuántos segundos faltan para el siguiente cambio. */
export function momentoDe(
  p: Pick<PreguntaEnVivo, 'inicia_en' | 'cierra_en'>,
  ahora: number,
): { momento: Momento; faltan: number } {
  const inicia = Date.parse(p.inicia_en);
  const cierra = Date.parse(p.cierra_en);
  if (ahora < inicia) return { momento: 'cuenta', faltan: Math.ceil((inicia - ahora) / 1000) };
  if (ahora < cierra) return { momento: 'abierta', faltan: Math.ceil((cierra - ahora) / 1000) };
  return { momento: 'cerrada', faltan: 0 };
}

export function minutosYSegundos(s: number): string {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** Hora del servidor, actualizada cuatro veces por segundo. */
export function useReloj(desfase: number): number {
  const [ahora, setAhora] = useState(() => Date.now() + desfase);
  useEffect(() => {
    const t = setInterval(() => setAhora(Date.now() + desfase), 250);
    return () => clearInterval(t);
  }, [desfase]);
  return ahora;
}

// ---------------------------------------------------------------- Sala en vivo

export interface EnVivo {
  /** `undefined` mientras carga; `null` si no hay sala. */
  sala: Sala | null | undefined;
  /** Milisegundos que el reloj del servidor adelanta al de este dispositivo. */
  desfase: number;
  sinConexion: boolean;
  recargar: () => void;
}

/**
 * Sigue la sala de una sección. El canal solo avisa que algo cambió y entonces se pide el estado.
 * Además se consulta cada `cadaMs`, por si un aviso se pierde; más seguido mientras el canal esté caído.
 */
export function useSala(sb: SupabaseClient, seccionId: string, cadaMs: number): EnVivo {
  const [estado, setEstado] = useState<{ sala: Sala | null; desfase: number } | null>(null);
  const [sinConexion, setSinConexion] = useState(false);
  const [canalListo, setCanalListo] = useState(false);
  const pedido = useRef(0);

  const recargar = useCallback(() => {
    const n = ++pedido.current;
    const antes = Date.now();
    void sb.rpc('ver_sala', { p_seccion: seccionId }).then(({ data, error }) => {
      // Una respuesta que llega tarde no pisa a la más nueva.
      if (n !== pedido.current) return;
      setSinConexion(error !== null);
      if (error) return;
      const r = data as { ahora: string; sala: Sala | null };
      setEstado({ sala: r.sala, desfase: Date.parse(r.ahora) - (antes + Date.now()) / 2 });
    });
  }, [sb, seccionId]);

  useEffect(() => {
    let vivo = true;
    let quitar = () => {};
    recargar();
    void sb.realtime.setAuth().then(() => {
      if (!vivo) return;
      const canal = sb
        .channel(`seccion:${seccionId}`, { config: { private: true } })
        // Una pequeña espera al azar evita que toda la clase consulte en el mismo instante.
        .on('broadcast', { event: 'sala' }, () => setTimeout(recargar, Math.random() * 250))
        .subscribe((s) => {
          if (!vivo) return;
          setCanalListo(s === 'SUBSCRIBED');
          // Al reconectar pudo perderse un aviso.
          if (s === 'SUBSCRIBED') recargar();
        });
      quitar = () => void sb.removeChannel(canal);
    });
    const volver = () => {
      if (!document.hidden) recargar();
    };
    window.addEventListener('online', volver);
    document.addEventListener('visibilitychange', volver);
    return () => {
      vivo = false;
      quitar();
      window.removeEventListener('online', volver);
      document.removeEventListener('visibilitychange', volver);
    };
  }, [sb, seccionId, recargar]);

  const cada = canalListo && !sinConexion ? cadaMs : Math.min(cadaMs, 5000);
  useEffect(() => {
    const t = setInterval(() => {
      if (!document.hidden) recargar();
    }, cada);
    return () => clearInterval(t);
  }, [cada, recargar]);

  // Al agotarse el tiempo nadie avisa: cada quien pide la solución.
  const pregunta = estado?.sala?.pregunta;
  const cierra = pregunta && !pregunta.solucion ? pregunta.cierra_en : null;
  const desfase = estado?.desfase ?? 0;
  useEffect(() => {
    if (!cierra) return;
    const espera = Math.max(0, Date.parse(cierra) - Date.now() - desfase) + 150 + Math.random() * 350;
    const t = setTimeout(recargar, espera);
    return () => clearTimeout(t);
  }, [cierra, desfase, recargar]);

  return { sala: estado ? estado.sala : undefined, desfase, sinConexion, recargar };
}
