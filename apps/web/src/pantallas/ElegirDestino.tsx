/** Solo eligen la administradora y el responsable de asignatura: sus secciones o el banco base, que comparten todos los docentes. */
export function ElegirDestino({ enBase, onCambio }: { enBase: boolean; onCambio: (enBase: boolean) => void }) {
  return (
    <fieldset className="opciones">
      <legend className="etiqueta">¿Dónde se guarda?</legend>
      <label className={`opcion ${!enBase ? 'opcion-elegida' : ''}`}>
        <input type="radio" name="destino" checked={!enBase} onChange={() => onCambio(false)} />
        Solo en mis secciones
      </label>
      <label className={`opcion ${enBase ? 'opcion-elegida' : ''}`}>
        <input type="radio" name="destino" checked={enBase} onChange={() => onCambio(true)} />
        En el banco base, para todos los docentes
      </label>
    </fieldset>
  );
}
