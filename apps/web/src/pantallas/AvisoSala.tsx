import { Zap } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Sala } from '../relampago.ts';

interface Aviso {
  sala: Sala;
  entrando: boolean;
  error: string | null;
  onEntrar: () => void;
}

/** Tres notas cortas. Sin archivo de audio: suena igual aunque la conexión sea mala. */
function sonar(): () => void {
  const audio = new AudioContext();
  [523, 659, 784].forEach((frecuencia, i) => {
    const nota = audio.createOscillator();
    const volumen = audio.createGain();
    const inicio = audio.currentTime + i * 0.16;
    nota.frequency.value = frecuencia;
    volumen.gain.setValueAtTime(0.15, inicio);
    volumen.gain.exponentialRampToValueAtTime(0.001, inicio + 0.3);
    nota.connect(volumen).connect(audio.destination);
    nota.start(inicio);
    nota.stop(inicio + 0.3);
  });
  return () => void audio.close();
}

/** Vibra (el iPhone no lo permite a las páginas web) y suena una vez; el título avisa si está en otra pestaña. */
function useLlamado() {
  useEffect(() => {
    const titulo = document.title;
    document.title = '¡Empezó el reto! · Plataforma PM';
    // El navegador solo deja vibrar y sonar si la persona ya tocó la página.
    let callar = () => {};
    if (navigator.userActivation?.hasBeenActive) {
      navigator.vibrate?.([200, 100, 200]);
      try {
        callar = sonar();
      } catch {
        /* sin sonido, queda el aviso en pantalla */
      }
    }
    return () => {
      document.title = titulo;
      callar();
    };
  }, []);
}

/** Aparece sobre cualquier pantalla del estudiante cuando el docente abre la sala. */
export function AvisoSala({ sala, entrando, error, onEntrar, onLuego }: Aviso & { onLuego: () => void }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  useLlamado();
  useEffect(() => {
    if (!dialogo.current?.open) dialogo.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialogo}
      className="llamado"
      aria-labelledby="titulo-llamado"
      onCancel={(e) => {
        e.preventDefault();
        onLuego();
      }}
    >
      <span className="llamado-icono">
        <Zap aria-hidden="true" />
      </span>
      <h2 id="titulo-llamado">
        {sala.estado === 'espera' ? '¡Empieza un reto en vivo!' : 'El reto en vivo ya empezó'}
      </h2>
      <p className="llamado-tema">{sala.titulo}</p>
      {sala.participantes > 0 && (
        <p>{sala.participantes === 1 ? '1 estudiante ya entró' : `${sala.participantes} estudiantes ya entraron`}</p>
      )}
      {error && (
        <p className="llamado-error" role="alert">
          {error}
        </p>
      )}
      <button type="button" className="boton llamado-entrar" disabled={entrando} onClick={onEntrar}>
        {entrando ? 'Entrando…' : sala.entre ? 'Volver a la sala' : 'Entrar ahora'}
      </button>
      <button type="button" className="boton llamado-luego" onClick={onLuego}>
        Ahora no
      </button>
    </dialog>
  );
}

/** Lo que queda después de «Ahora no»: siempre a la vista, sin tapar la pantalla. */
export function BarraSala({ sala, entrando, error, onEntrar }: Aviso) {
  return (
    <aside className="barra-sala" aria-label="Reto en vivo">
      <Zap aria-hidden="true" />
      <span>{error ?? `Reto en vivo: ${sala.titulo}`}</span>
      <button type="button" className="boton" disabled={entrando} onClick={onEntrar}>
        {entrando ? 'Entrando…' : sala.entre ? 'Volver a la sala' : 'Entrar'}
      </button>
    </aside>
  );
}
