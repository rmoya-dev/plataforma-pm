export * from './avance.ts';
export * from './calculadora.ts';
export * from './contenido.ts';
export * from './evaluar.ts';
export * from './mezclar.ts';
export * from './numeros.ts';
export * from './validar.ts';
export { XP_BONO_FASE, XP_POR_RETO, resumirAvance } from './xp.ts';
export type { ResumenAvance, RetosResueltos, TotalesPorFase } from './xp.ts';

/** Versión del esquema de base de datos que este código espera (contrato versionado, sección 5.1.8). */
export const VERSION_ESQUEMA_REQUERIDA = 15;
