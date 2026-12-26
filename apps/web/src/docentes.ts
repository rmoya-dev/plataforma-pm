import type { SupabaseClient } from '@supabase/supabase-js';

export type CargoDocente = 'administrador' | 'responsable' | 'docente';

export const NOMBRE_CARGO: Record<CargoDocente, string> = {
  administrador: 'Administrador',
  responsable: 'Responsable de asignatura',
  docente: 'Docente',
};

export interface SeccionSeguimiento {
  id: string;
  nombre: string;
  periodo: string;
  /** El periodo de la sección todavía no termina. */
  vigente: boolean;
  estudiantes: number;
  ingresaron: number;
  temas_abiertos: number;
  retos_en_vivo: number;
  por_calificar: number;
}

export interface CargoHistorial {
  cargo: CargoDocente;
  periodo: string | null;
  /** Vacío si el cargo es anterior al registro. */
  desde: string | null;
  hasta: string | null;
}

export interface FichaDocente {
  correo: string;
  nombre: string;
  rol: 'administrador' | 'docente' | 'estudiante';
  estado: 'activo' | 'pendiente' | 'cerrado';
  soy_yo: boolean;
  desde: string | null;
  ultimo_dia: string | null;
  responsable_de: { id: string; nombre: string; fin: string }[];
  historial: CargoHistorial[];
  secciones: SeccionSeguimiento[];
}

const DIA = new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const DIA_LIMA = new Intl.DateTimeFormat('es-PE', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'America/Lima',
});

/** Un día sin hora («2027-01-04»). */
export const fechaDeDia = (dia: string) => DIA.format(new Date(`${dia}T00:00:00Z`));
/** Un instante, como día de Lima. */
export const fechaDeInstante = (iso: string) => DIA_LIMA.format(new Date(iso));

/** Fecha de hoy en Lima, como «2027-01-04». */
export function hoyEnLima(ahora: Date = new Date()): string {
  return new Date(ahora.getTime() - 5 * 3600_000).toISOString().slice(0, 10);
}

export function textoUltimoUso(ultimoDia: string | null, hoy: string): string {
  if (!ultimoDia) return 'Sin uso registrado';
  const dias = Math.round((Date.parse(ultimoDia) - Date.parse(hoy)) / -86_400_000);
  if (dias <= 0) return 'Último uso: hoy';
  if (dias === 1) return 'Último uso: ayer';
  return `Último uso: ${fechaDeDia(ultimoDia)} (hace ${dias} días)`;
}

export function textoPeriodoDeCargo(c: Pick<CargoHistorial, 'desde' | 'hasta'>): string {
  const desde = c.desde ? fechaDeInstante(c.desde) : 'inicio sin registrar';
  return `${desde} – ${c.hasta ? fechaDeInstante(c.hasta) : 'hoy'}`;
}

const MENSAJES: Record<string, string> = {
  dominio_no_permitido: 'Solo se pueden autorizar correos institucionales.',
  acceso_cerrado: 'A esta persona se le cerró el acceso. Solo un administrador puede reabrirlo.',
  periodo_no_vigente: 'Ese periodo ya terminó. Elige otro.',
  ya_es_administrador: 'Ya es administrador: tiene todos los permisos del responsable.',
  cuenta_no_encontrada:
    'Esa persona todavía no ingresa a la plataforma. Debe entrar una vez antes de ser administrador.',
  no_puedes_cambiar_tu_propio_rol: 'No puedes cambiar tu propio rol.',
  tiene_secciones: 'No se puede cerrar: tiene secciones en un periodo que no ha terminado.',
  es_administrador: 'Primero quítale el rol de administrador.',
  solo_administrador: 'No tienes permiso para hacer este cambio.',
};

function falla(error: { message: string } | null): void {
  if (error) throw new Error(MENSAJES[error.message] ?? error.message);
}

export async function seguimientoDocentes(sb: SupabaseClient): Promise<FichaDocente[]> {
  const { data, error } = await sb.rpc('seguimiento_docentes');
  falla(error);
  return (data ?? []) as FichaDocente[];
}

export type ResultadoCargo = 'asignado' | 'invitado' | 'ya_era_docente' | 'ya_era_responsable';

export async function asignarCargo(
  sb: SupabaseClient,
  correo: string,
  cargo: CargoDocente,
  periodoId: string,
): Promise<ResultadoCargo> {
  if (cargo === 'administrador') {
    const { error } = await sb.rpc('asignar_rol', { p_correo: correo, p_rol: 'administrador' });
    falla(error);
    return 'asignado';
  }
  const { data, error } =
    cargo === 'responsable'
      ? await sb.rpc('asignar_responsable', { p_correo: correo, p_periodo: periodoId })
      : await sb.rpc('autorizar_docente', { p_correo: correo });
  falla(error);
  return data as ResultadoCargo;
}

/** Deja de ser administrador y sigue como docente. */
export async function quitarAdministrador(sb: SupabaseClient, correo: string): Promise<void> {
  const { error } = await sb.rpc('asignar_rol', { p_correo: correo, p_rol: 'docente' });
  falla(error);
}

export async function quitarResponsable(sb: SupabaseClient, periodoId: string): Promise<void> {
  const { error } = await sb.rpc('quitar_responsable', { p_periodo: periodoId });
  falla(error);
}

export async function cerrarAcceso(sb: SupabaseClient, correo: string): Promise<void> {
  const { error } = await sb.rpc('cerrar_acceso', { p_correo: correo });
  falla(error);
}

/** Anota que hoy se usó la plataforma (solo el día). Si falla, no se interrumpe a nadie. */
export async function registrarUso(sb: SupabaseClient): Promise<void> {
  try {
    await sb.rpc('registrar_uso');
  } catch {
    /* sin conexión: se anotará la próxima vez */
  }
}
