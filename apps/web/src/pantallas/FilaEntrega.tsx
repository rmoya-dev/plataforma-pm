import type { SupabaseClient } from '@supabase/supabase-js';
import { useState } from 'react';
import { contenidoDeEntrega, type Entrega } from '../entregas.ts';
import { Texto } from '../Texto.tsx';
import { FotosEntrega } from './FotosEntrega.tsx';
import { ResultadoEntrega } from './ResultadoEntrega.tsx';
import { VistaEjercicio } from './VistaEjercicio.tsx';

/** Una entrega del estudiante: sigue disponible aunque el tema ya esté cerrado. */
export function FilaEntrega({ sb, entrega: e }: { sb: SupabaseClient; entrega: Entrega }) {
  // Las fotos se piden solo al abrir, para no gastar datos del celular.
  const [abierta, setAbierta] = useState(false);
  return (
    <li className="lista-item">
      <details onToggle={(ev) => setAbierta(ev.currentTarget.open)}>
        <summary>
          <span className="lista-titulo">
            <Texto>{e.titulo}</Texto>
          </span>
          <span className={`pastilla pastilla-${e.nota !== null ? 'ok' : e.confirmado_en ? 'espera' : 'pendiente'}`}>
            {e.nota !== null ? `Nota: ${e.nota} / 20` : e.confirmado_en ? 'Por calificar' : 'Enviado, sin confirmar'}
          </span>
        </summary>
        <ResultadoEntrega entrega={e} />
        {abierta && (
          <>
            <VistaEjercicio ejercicio={contenidoDeEntrega(e)} />
            <FotosEntrega sb={sb} rutas={e.fotos} de="tu entrega" />
          </>
        )}
      </details>
    </li>
  );
}
