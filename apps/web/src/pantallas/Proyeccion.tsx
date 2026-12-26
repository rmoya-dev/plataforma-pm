import type { SupabaseClient } from '@supabase/supabase-js';
import { Maximize } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  masFallada,
  momentoDe,
  porcentajeAciertos,
  useReloj,
  useResumen,
  useSala,
  type PreguntaEnVivo,
  type Sala,
} from '../relampago.ts';
import { Texto } from '../Texto.tsx';
import { CodigoQR } from './CodigoQR.tsx';
import {
  AlternativasResueltas,
  CuentaRegresiva,
  letra,
  Pista,
  Podio,
  Reloj,
  useConfeti,
  VanAdelante,
} from './RelampagoPartes.tsx';

/** Ventana para proyectar o compartir en la videollamada. Solo muestra: la sala se maneja desde «En vivo». */
export function Proyeccion({ sb, seccionId }: { sb: SupabaseClient; seccionId: string }) {
  const { sala, desfase, sinConexion } = useSala(sb, seccionId, 2500);
  const completa = usePantallaCompleta();
  return (
    <main className="proyeccion">
      <header className="proyeccion-barra">
        <h1>{sala?.titulo ?? 'Reto relámpago'}</h1>
        {sala?.pregunta && (
          <span>
            Pregunta {sala.pregunta.numero} de {sala.total}
          </span>
        )}
        {!completa && document.fullscreenEnabled && (
          <button
            type="button"
            className="boton boton-icono"
            aria-label="Pantalla completa"
            onClick={() => void document.documentElement.requestFullscreen()}
          >
            <Maximize />
          </button>
        )}
      </header>
      {sinConexion && (
        <p className="aviso aviso-pendiente" role="status">
          Sin conexión. Seguimos intentando.
        </p>
      )}
      {sala === undefined ? (
        !sinConexion && <p className="proyeccion-centro">Cargando la sala…</p>
      ) : sala === null ? (
        <p className="proyeccion-centro">Todavía no hay una sala abierta. Aparecerá aquí cuando se abra.</p>
      ) : sala.estado === 'espera' ? (
        <EsperaProyectada sala={sala} />
      ) : sala.estado === 'terminada' ? (
        <FinalProyectado key={sala.id} sb={sb} sala={sala} />
      ) : (
        sala.pregunta && <PreguntaProyectada sala={sala} pregunta={sala.pregunta} desfase={desfase} />
      )}
    </main>
  );
}

function usePantallaCompleta(): boolean {
  const [completa, setCompleta] = useState(() => document.fullscreenElement !== null);
  useEffect(() => {
    const cambio = () => setCompleta(document.fullscreenElement !== null);
    document.addEventListener('fullscreenchange', cambio);
    return () => document.removeEventListener('fullscreenchange', cambio);
  }, []);
  return completa;
}

function EsperaProyectada({ sala }: { sala: Sala }) {
  return (
    <div className="proyeccion-espera">
      <div>
        <h2>Entra desde tu celular o laptop</h2>
        <p className="proyeccion-direccion">{window.location.host}</p>
        <p>Ingresa con tu cuenta y toca «Entrar a la sala». Si ya estás en la plataforma, el aviso aparece solo.</p>
        <p className="proyeccion-conteo" role="status">
          <strong>{sala.participantes}</strong> {sala.participantes === 1 ? 'estudiante listo' : 'estudiantes listos'}
        </p>
      </div>
      <CodigoQR texto={window.location.origin} />
    </div>
  );
}

function PreguntaProyectada({ sala, pregunta: p, desfase }: { sala: Sala; pregunta: PreguntaEnVivo; desfase: number }) {
  const { momento, faltan } = momentoDe(p, useReloj(desfase));
  if (momento === 'cuenta' && !p.solucion) return <CuentaRegresiva faltan={faltan} />;
  return (
    <div className="proyeccion-pregunta">
      <Reloj pregunta={p} desfase={desfase} />
      <p className="pregunta-viva">
        <Texto>{p.enunciado}</Texto>
      </p>
      {p.solucion ? (
        <div className="proyeccion-columnas">
          <div>
            <AlternativasResueltas pregunta={p} />
          </div>
          <VanAdelante sala={sala} />
        </div>
      ) : (
        <>
          <ul className="proyeccion-opciones" aria-label="Alternativas">
            {p.opciones.map((o, i) => (
              <li key={o}>
                <strong>{letra(i)}.</strong> <Texto>{o}</Texto>
              </li>
            ))}
          </ul>
          <Pista pregunta={p} />
          <p className="proyeccion-conteo" role="status">
            Respondieron <strong>{p.respondieron}</strong> de {sala.participantes}
          </p>
          <p className="nota">En tu pantalla las alternativas están en otro orden.</p>
        </>
      )}
    </div>
  );
}

function FinalProyectado({ sb, sala }: { sb: SupabaseClient; sala: Sala }) {
  const { resumen } = useResumen(sb, sala.id);
  useConfeti(sala.ranking.length > 0);
  const dificil = resumen && masFallada(resumen);
  return (
    <div className="proyeccion-final">
      <h2>Resultados</h2>
      <p>
        {sala.participantes} {sala.participantes === 1 ? 'participante' : 'participantes'}
        {resumen && ` · ${porcentajeAciertos(resumen)} % de aciertos`}
        {dificil && ` · la más difícil: pregunta ${dificil.numero}`}
      </p>
      <Podio sala={sala} filas={9} />
    </div>
  );
}
