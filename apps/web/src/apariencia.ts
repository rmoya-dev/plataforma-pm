import { useSyncExternalStore } from 'react';

export type Apariencia = 'claro' | 'oscuro';

const CLAVE = 'pm-apariencia';
const dispositivo = window.matchMedia('(prefers-color-scheme: dark)');
const avisar = new Set<() => void>();
let elegida: Apariencia | null = leer();

function leer(): Apariencia | null {
  try {
    const v = localStorage.getItem(CLAVE);
    return v === 'claro' || v === 'oscuro' ? v : null;
  } catch {
    return null;
  }
}

/** Sin elección propia, sigue al dispositivo. */
function actual(): Apariencia {
  return elegida ?? (dispositivo.matches ? 'oscuro' : 'claro');
}

function aplicar(): void {
  document.documentElement.dataset.apariencia = actual();
  avisar.forEach((f) => f());
}

dispositivo.addEventListener('change', aplicar);
aplicar();

export function elegirApariencia(a: Apariencia): void {
  elegida = a;
  try {
    localStorage.setItem(CLAVE, a);
  } catch {
    /* almacenamiento no disponible: vale solo para esta visita */
  }
  aplicar();
}

export function useApariencia(): Apariencia {
  return useSyncExternalStore((f) => {
    avisar.add(f);
    return () => avisar.delete(f);
  }, actual);
}
