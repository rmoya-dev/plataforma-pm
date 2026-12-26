import { type ChangeEvent, type ReactNode } from 'react';

/** Zona para tocar o soltar archivos. El campo real la cubre entera, así también recibe lo que se arrastra. */
export function ElegirArchivo({
  etiqueta,
  icono,
  accion,
  ayuda,
  accept,
  multiple = false,
  disabled,
  onElegir,
}: {
  etiqueta: string;
  icono: ReactNode;
  accion: string;
  ayuda?: ReactNode;
  accept: string;
  multiple?: boolean;
  disabled: boolean;
  onElegir: (e: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="zona-archivo">
      {icono}
      <strong>{accion}</strong>
      {ayuda && <span className="nota">{ayuda}</span>}
      <input
        type="file"
        aria-label={etiqueta}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={onElegir}
      />
    </div>
  );
}
