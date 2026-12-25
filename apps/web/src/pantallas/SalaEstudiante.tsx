import type { SupabaseClient } from '@supabase/supabase-js';
import { useState } from 'react';
import {
  entrarSala,
  miNombreRanking,
  momentoDe,
  responder,
  useReloj,
  useSala,
  type EnVivo,
  type PreguntaEnVivo,
  type Sala,
} from '../relampago.ts';
import { Texto } from '../Texto.tsx';
import { NombreRanking } from './NombreRanking.tsx';
import { AlternativasResueltas, letra, Pista, Ranking, Reloj } from './RelampagoPartes.tsx';

/** Fuera de la sala es un aviso para entrar; dentro, ocupa la pantalla. El docente marca el ritmo. */
export function SalaEstudiante({
  sb,
  seccionId,
  dentro,
  onEntrar,
  onSalir,
}: {
  sb: SupabaseClient;
  seccionId: string;
  dentro: boolean;
  onEntrar: () => void;
  onSalir: () => void;
}) {
  const vivo = useSala(sb, seccionId, dentro ? 15_000 : 60_000);
  const { sala } = vivo;
  const [palabras, setPalabras] = useState<string[] | null>(null);
  const [entrando, setEntrando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function entrar(salaId: string, revisarNombre: boolean) {
    setEntrando(true);
    setError(null);
    try {
      if (revisarNombre) {
        const n = await miNombreRanking(sb);
        if (!n.listo && n.palabras.length > 1) {
          setPalabras(n.palabras);
          return;
        }
      }
      await entrarSala(sb, salaId);
      setPalabras(null);
      vivo.recargar();
      onEntrar();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo entrar.');
    } finally {
      setEntrando(false);
    }
  }

  // Si el docente abre otra sala mientras se ven los resultados, hay que volver a entrar.
  const enMarcha = sala && sala.estado !== 'terminada' ? sala : null;
  if (!dentro || (enMarcha && !enMarcha.entre)) {
    if (!enMarcha) return null;
    return (
      <section className="tarjeta aviso-sala" aria-label="Reto relámpago">
        {palabras ? (
          <NombreRanking sb={sb} palabras={palabras} onListo={() => void entrar(enMarcha.id, false)} />
        ) : (
          <>
            <h2>⚡ Reto relámpago en vivo</h2>
            <p>
              Tu docente abrió la sala: <strong>{enMarcha.titulo}</strong>
            </p>
            <button
              type="button"
              className="boton boton-principal boton-ancho"
              disabled={entrando}
              onClick={() => void entrar(enMarcha.id, true)}
            >
              {entrando ? 'Entrando…' : enMarcha.entre ? 'Volver a la sala' : 'Entrar a la sala'}
            </button>
          </>
        )}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        {dentro && (
          <button type="button" className="boton boton-ancho" onClick={onSalir}>
            Ahora no, volver al inicio
          </button>
        )}
      </section>
    );
  }

  return (
    <>
      <div className="acciones barra">
        <button type="button" className="boton" onClick={onSalir}>
          ← Salir de la sala
        </button>
      </div>
      <section className="tarjeta" aria-labelledby="titulo-sala">
        <h2 id="titulo-sala">⚡ {sala?.titulo ?? 'Reto relámpago'}</h2>
        {vivo.sinConexion && (
          <p className="aviso aviso-pendiente" role="status">
            Sin conexión. Seguimos intentando; no cierres esta página.
          </p>
        )}
        {!sala ? (
          <p>{sala === null ? 'La sala ya no está disponible.' : 'Cargando la sala…'}</p>
        ) : (
          <Contenido sb={sb} sala={sala} vivo={vivo} />
        )}
      </section>
    </>
  );
}

function Contenido({ sb, sala, vivo }: { sb: SupabaseClient; sala: Sala; vivo: EnVivo }) {
  if (sala.estado === 'espera')
    return (
      <div role="status">
        <p>
          <strong>Ya estás en la sala.</strong> Tu docente lanzará la primera pregunta.
        </p>
        <p className="nota">
          Son {sala.total} preguntas. Tendrás {sala.segundos} segundos para cada una: léela con calma. No lleva nota.
        </p>
      </div>
    );
  if (sala.estado === 'terminada')
    return (
      <>
        <p role="status">
          <strong>¡Ronda terminada!</strong>{' '}
          {sala.yo && `Acertaste ${sala.yo.aciertos} de ${sala.total} y sumaste ${sala.yo.puntos} puntos.`}
        </p>
        <Ranking sala={sala} />
      </>
    );
  if (!sala.pregunta) return null;
  return (
    <>
      <p className="nota">
        Pregunta {sala.pregunta.numero} de {sala.total}
      </p>
      <Pregunta
        key={`${sala.id}-${sala.pregunta.numero}`}
        sb={sb}
        sala={sala}
        pregunta={sala.pregunta}
        desfase={vivo.desfase}
        onEnviada={vivo.recargar}
      />
    </>
  );
}

function Pregunta({
  sb,
  sala,
  pregunta,
  desfase,
  onEnviada,
}: {
  sb: SupabaseClient;
  sala: Sala;
  pregunta: PreguntaEnVivo;
  desfase: number;
  onEnviada: () => void;
}) {
  const { momento, faltan } = momentoDe(pregunta, useReloj(desfase));
  const [elegida, setElegida] = useState<number | null>(null);
  const [envio, setEnvio] = useState<'no' | 'enviando' | 'enviada'>('no');
  const [error, setError] = useState<string | null>(null);

  if (pregunta.solucion) {
    const { mis_puntos } = pregunta.solucion;
    return (
      <>
        <p className="pregunta-viva">
          <Texto>{pregunta.enunciado}</Texto>
        </p>
        <Pista pregunta={pregunta} />
        <p role="status">
          <strong>
            {pregunta.mi_opcion === null
              ? 'No llegaste a responder.'
              : mis_puntos
                ? `¡Correcto! +${mis_puntos} puntos`
                : 'Esta vez no.'}
          </strong>{' '}
          {sala.yo && `Llevas ${sala.yo.puntos} puntos y vas en el puesto ${sala.yo.puesto}.`}
        </p>
        <AlternativasResueltas pregunta={pregunta} conteo={false} />
        <p className="nota">Espera a tu docente para continuar.</p>
      </>
    );
  }

  if (momento === 'cuenta')
    return (
      <p className="cuenta" role="status">
        Prepárate… <strong>{faltan}</strong>
      </p>
    );

  const respondida = pregunta.mi_opcion ?? (envio === 'enviada' ? elegida : null);
  const marcada = respondida ?? elegida;

  async function enviar() {
    if (elegida === null) return;
    setEnvio('enviando');
    setError(null);
    try {
      await responder(sb, sala.id, pregunta.numero, elegida);
      setEnvio('enviada');
      onEnviada();
    } catch (e) {
      setEnvio('no');
      setError(e instanceof Error ? e.message : 'No se pudo enviar.');
    }
  }

  return (
    <>
      <Reloj pregunta={pregunta} desfase={desfase} segundos={sala.segundos} />
      <p className="pregunta-viva">
        <Texto>{pregunta.enunciado}</Texto>
      </p>
      <Pista pregunta={pregunta} />
      <fieldset className="opciones" disabled={respondida !== null || envio === 'enviando' || momento === 'cerrada'}>
        <legend className="solo-lector">Alternativas</legend>
        {pregunta.opciones.map((o, i) => (
          <label key={o} className={`opcion ${marcada === i + 1 ? 'opcion-elegida' : ''}`}>
            <input type="radio" name="alternativa" checked={marcada === i + 1} onChange={() => setElegida(i + 1)} />
            <span>
              <strong>{letra(i)}.</strong> <Texto>{o}</Texto>
            </span>
          </label>
        ))}
      </fieldset>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {respondida !== null ? (
        <p role="status">
          <strong>Respuesta enviada.</strong> Verás la solución cuando se cierre la pregunta.
        </p>
      ) : momento === 'cerrada' ? (
        <p role="status">Se acabó el tiempo. Cargando la solución…</p>
      ) : (
        <button
          type="button"
          className="boton boton-principal boton-ancho"
          disabled={elegida === null || envio === 'enviando'}
          onClick={() => void enviar()}
        >
          {envio === 'enviando' ? 'Enviando…' : 'Enviar respuesta'}
        </button>
      )}
    </>
  );
}
