/** Campos numéricos en pantalla, para que la calculadora pueda pasarles un resultado. */
const campos = new Map<HTMLInputElement, (texto: string) => void>();
let ultimo: HTMLInputElement | null = null;

export function registrarCampo(campo: HTMLInputElement, escribir: (texto: string) => void): () => void {
  const enfocar = () => {
    ultimo = campo;
  };
  campos.set(campo, escribir);
  campo.addEventListener('focus', enfocar);
  return () => {
    campos.delete(campo);
    campo.removeEventListener('focus', enfocar);
  };
}

/** Escribe en el último campo que se tocó o, si ya no está a la vista, en el primero visible. */
export function pasarAlCampo(texto: string): boolean {
  // En el celular, las partes del reto que no se ven siguen en la página, ocultas.
  const visibles = [...campos.keys()].filter((c) => getComputedStyle(c).visibility === 'visible');
  const campo = visibles.find((c) => c === ultimo) ?? visibles[0];
  if (!campo) return false;
  campos.get(campo)?.(texto);
  campo.scrollIntoView({ block: 'center' });
  return true;
}
