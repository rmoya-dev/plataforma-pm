import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { guardarTexto, leerTexto } from '../enDispositivo.ts';
import { Texto } from '../Texto.tsx';

/** Cierre del tema: explicarlo a otra persona. Sin nota y sin servidor: lo escrito queda en el dispositivo. */
export function DiloConTusPalabras({ consigna, claveLocal }: { consigna: string; claveLocal: string | null }) {
  const [texto, setTexto] = useState(() => leerTexto(claveLocal) ?? '');
  return (
    <section className="tarjeta" aria-labelledby="titulo-cierre">
      <h3 id="titulo-cierre" className="con-icono">
        <MessageCircle /> Dilo con tus palabras
      </h3>
      <label htmlFor="cierre">
        <Texto>{consigna}</Texto>
      </label>
      <textarea
        id="cierre"
        className="campo"
        rows={4}
        maxLength={600}
        value={texto}
        onChange={(e) => {
          setTexto(e.target.value);
          guardarTexto(claveLocal, e.target.value);
        }}
      />
      <p className="nota">Sin nota. {claveLocal ? 'Se guarda solo en este dispositivo; nadie más lo lee.' : ''}</p>
    </section>
  );
}
