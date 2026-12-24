/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string;
}

declare module 'canvas-confetti' {
  type Lanzar = (opciones?: {
    particleCount?: number;
    spread?: number;
    disableForReducedMotion?: boolean;
  }) => Promise<void> | null;
  const confetti: Lanzar & {
    create: (lienzo: HTMLCanvasElement | undefined, opciones: { useWorker?: boolean; resize?: boolean }) => Lanzar;
  };
  export default confetti;
}
