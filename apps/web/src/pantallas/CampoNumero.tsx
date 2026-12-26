import { useEffect, useRef } from 'react';
import { cambiarSigno } from '@pm/engine';
import { registrarCampo } from '../campoActivo.ts';

/**
 * Campo para escribir un número como respuesta. El teclado numérico de muchos celulares no trae
 * el signo menos y una página no puede agregárselo, así que el signo va en un botón propio.
 * Se muestra siempre: si saliera solo cuando la respuesta es negativa, la delataría.
 */
export function CampoNumero({
  id,
  etiqueta,
  valor,
  onCambio,
}: {
  id?: string;
  /** Nombre accesible, si no hay un `<label>` que apunte a `id`. */
  etiqueta?: string;
  valor: string;
  onCambio: (texto: string) => void;
}) {
  const campo = useRef<HTMLInputElement>(null);
  useEffect(() => (campo.current ? registrarCampo(campo.current, onCambio) : undefined), [onCambio]);
  return (
    <div className="campo-con-signo">
      <button
        type="button"
        className="boton"
        aria-label="Cambiar el signo"
        // Sin esto, el campo pierde el foco y el teclado del celular se cierra y se vuelve a abrir.
        onPointerDown={(e) => e.preventDefault()}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => {
          onCambio(cambiarSigno(valor));
          campo.current?.focus();
        }}
      >
        +/−
      </button>
      <input
        ref={campo}
        id={id}
        className="campo"
        inputMode="decimal"
        autoComplete="off"
        aria-label={etiqueta}
        value={valor}
        onChange={(e) => onCambio(e.target.value)}
      />
    </div>
  );
}
