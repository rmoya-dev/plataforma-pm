import type { SupabaseClient } from '@supabase/supabase-js';
import { Check, ChevronRight, Star, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { certificacionDeTema } from '../certificaciones.ts';
import {
  entradaPendiente,
  entrarSala,
  logro,
  mensajeFinal,
  miNombreRanking,
  momentoDe,
  olvidarEntrada,
  responder,
  useReloj,
  useResumen,
  useSala,
  VIGENCIA_ENTRADA,
  type EnVivo,
  type NombreRanking as MiNombre,
  type PreguntaEnVivo,
  type Sala,
} from '../relampago.ts';
import { cargarAperturas, cargarTemas, estadoApertura, type Tema } from '../temas.ts';
import { Texto } from '../Texto.tsx';
import { AvisoSala, BarraSala } from './AvisoSala.tsx';
import { Calculadora } from './Calculadora.tsx';
import { NombreRanking } from './NombreRanking.tsx';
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

/** Fuera de la sala es un aviso para entrar; dentro, ocupa la pantalla. El docente marca el ritmo. */
export function SalaEstudiante({
  sb,
  seccionId,
  dentro,
  onEntrar,
  onSalir,
  onPracticar,
}: {
  sb: SupabaseClient;
  seccionId: string;
  dentro: boolean;
  onEntrar: () => void;
  onSalir: () => void;
  onPracticar: (tema: Tema) => void;
}) {
  const vivo = useSala(sb, seccionId, dentro ? 15_000 : 60_000);
  const { sala } = vivo;
  const [entrando, setEntrando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** Sala que decidió dejar para después: queda una barra, sin tapar lo que estaba haciendo. */
  const [pospuesta, setPospuesta] = useState<string | null>(null);
  const [directa, setDirecta] = useState(entradaPendiente);

  async function entrar(salaId: string) {
    setEntrando(true);
    setError(null);
    try {
      await entrarSala(sb, salaId);
      vivo.recargar();
      onEntrar();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo entrar.');
    } finally {
      setEntrando(false);
    }
  }

  const enMarcha = sala && sala.estado !== 'terminada' ? sala : null;

  // Llegó por el QR o el enlace del chat: entra sin otro toque.
  const idDirecta = !dentro && directa && enMarcha ? enMarcha.id : null;
  useEffect(() => {
    if (!idDirecta) return;
    olvidarEntrada();
    entrarSala(sb, idDirecta)
      .then(
        () => {
          vivo.recargar();
          onEntrar();
        },
        (e: unknown) => setError(e instanceof Error ? e.message : 'No se pudo entrar.'),
      )
      .finally(() => setDirecta(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- se entra una sola vez por sala
  }, [idDirecta]);
  useEffect(() => {
    if (!directa) return;
    const t = setTimeout(() => setDirecta(false), VIGENCIA_ENTRADA);
    return () => clearTimeout(t);
  }, [directa]);

  // Si el docente abre otra sala mientras se ven los resultados, hay que volver a entrar.
  if (!dentro || (enMarcha && !enMarcha.entre)) {
    if (!enMarcha) return null;
    const aviso = {
      sala: enMarcha,
      entrando: entrando || idDirecta !== null,
      error,
      onEntrar: () => void entrar(enMarcha.id),
    };
    return pospuesta === enMarcha.id || idDirecta ? (
      <BarraSala {...aviso} />
    ) : (
      <AvisoSala
        key={enMarcha.id}
        {...aviso}
        onLuego={() => {
          setPospuesta(enMarcha.id);
          if (dentro) onSalir();
        }}
      />
    );
  }

  const jugando = sala?.estado === 'en_curso';
  return (
    // Durante la ronda se ocultan la cabecera y el pie: toda la pantalla es para la pregunta.
    <section className={`tarjeta sala-estudiante ${jugando ? 'sala-jugando' : ''}`} aria-labelledby="titulo-sala">
      <div className="sala-barra">
        <button
          type="button"
          className="boton boton-icono"
          onClick={() => {
            setPospuesta(sala?.id ?? null);
            onSalir();
          }}
          aria-label="Salir de la sala"
        >
          <X />
        </button>
        <h2 id="titulo-sala">{sala?.titulo ?? 'Reto relámpago'}</h2>
        {jugando && sala.pregunta && (
          <span className="sala-numero">
            <span className="solo-lector">Pregunta </span>
            {sala.pregunta.numero} de {sala.total}
          </span>
        )}
        {jugando && <Calculadora />}
      </div>
      {vivo.sinConexion && (
        <p className="aviso aviso-pendiente" role="status">
          Sin conexión. Seguimos intentando; no cierres esta página.
        </p>
      )}
      {!sala ? (
        <p>{sala === null ? 'La sala ya no está disponible.' : 'Cargando la sala…'}</p>
      ) : (
        <Contenido sb={sb} seccionId={seccionId} sala={sala} vivo={vivo} onPracticar={onPracticar} />
      )}
    </section>
  );
}

function Contenido({
  sb,
  seccionId,
  sala,
  vivo,
  onPracticar,
}: {
  sb: SupabaseClient;
  seccionId: string;
  sala: Sala;
  vivo: EnVivo;
  onPracticar: (tema: Tema) => void;
}) {
  if (sala.estado === 'espera') return <Espera sb={sb} sala={sala} />;
  if (sala.estado === 'terminada')
    return <Final key={sala.id} sb={sb} seccionId={seccionId} sala={sala} onPracticar={onPracticar} />;
  if (!sala.pregunta) return null;
  return (
    <Pregunta
      key={`${sala.id}-${sala.pregunta.numero}`}
      sb={sb}
      sala={sala}
      pregunta={sala.pregunta}
      desfase={vivo.desfase}
      onEnviada={vivo.recargar}
    />
  );
}

/** Nadie llena un formulario para jugar: se muestra el nombre propuesto y se puede corregir. */
function Espera({ sb, sala }: { sb: SupabaseClient; sala: Sala }) {
  const [mio, setMio] = useState<MiNombre | null>(null);
  const [cambiando, setCambiando] = useState(false);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let vivo = true;
    miNombreRanking(sb).then(
      (n) => vivo && setMio(n),
      () => {
        /* es informativo: sin él, la ronda sigue igual */
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, version]);

  if (cambiando && mio)
    return (
      <NombreRanking
        sb={sb}
        palabras={mio.palabras}
        onCancelar={() => setCambiando(false)}
        onListo={() => {
          setCambiando(false);
          setVersion((v) => v + 1);
        }}
      />
    );
  return (
    <div className="sala-espera">
      <p role="status">
        <strong>Ya estás en la sala.</strong> Tu docente lanzará la primera pregunta.
      </p>
      {mio && (
        <div className="apareces">
          <span>Apareces como</span>
          <strong>{mio.nombre}</strong>
          {mio.palabras.length > 1 && (
            <button type="button" className="boton" onClick={() => setCambiando(true)}>
              Cambiar
            </button>
          )}
        </div>
      )}
      <p className="nota">
        Son {sala.total} preguntas y tendrás {sala.segundos} segundos para cada una. Léelas con calma: no lleva nota.
      </p>
      <p className="nota">Si estás en una videollamada, quédate en esta pantalla: aquí aparecerá todo.</p>
    </div>
  );
}

/** El tema de la ronda, solo si su certificación está abierta para esta sección. */
function useTemaPorPracticar(sb: SupabaseClient, seccionId: string, numero: number | undefined): Tema | null {
  const [tema, setTema] = useState<Tema | null>(null);
  useEffect(() => {
    if (numero === undefined || !certificacionDeTema(numero)) return;
    let vivo = true;
    Promise.all([cargarTemas(sb), cargarAperturas(sb, seccionId)]).then(
      ([temas, aperturas]) => {
        const apertura = aperturas.find((a) => a.tema === numero && a.actividad === 'certificacion');
        if (vivo && estadoApertura(apertura, new Date()) === 'abierta')
          setTema(temas.find((t) => t.numero === numero) ?? null);
      },
      () => {
        /* sin este dato solo falta el botón para practicar */
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, seccionId, numero]);
  return tema;
}

function Final({
  sb,
  seccionId,
  sala,
  onPracticar,
}: {
  sb: SupabaseClient;
  seccionId: string;
  sala: Sala;
  onPracticar: (tema: Tema) => void;
}) {
  const { yo } = sala;
  const { resumen, error } = useResumen(sb, sala.id);
  const tema = useTemaPorPracticar(sb, seccionId, resumen?.tema);
  const destacado = resumen && logro(resumen);
  useConfeti((yo?.puesto ?? 99) <= 3 && (yo?.puntos ?? 0) > 0);
  const porRepasar = resumen?.preguntas.filter((p) => !p.acerte) ?? [];
  return (
    <div className="sala-final">
      <div>
        {yo && (
          <div className="mi-resultado" role="status">
            <span className="mi-resultado-titulo">¡Ronda terminada!</span>
            <span>
              Acertaste
              <strong>
                {yo.aciertos} de {resumen?.preguntas.length ?? sala.total}
              </strong>
              {yo.puntos} puntos
            </span>
            <span>
              Tu puesto
              <strong>{yo.puesto}.º</strong>
              de {sala.participantes}
            </span>
          </div>
        )}
        {resumen && resumen.preguntas.length > 0 && (
          <ol className="recorrido-ronda" aria-label="Tus respuestas">
            {resumen.preguntas.map((p) => (
              <li key={p.numero} className={p.acerte ? 'ronda-bien' : 'ronda-repasar'}>
                {p.numero}
                {p.acerte ? <Check aria-hidden="true" /> : <X aria-hidden="true" />}
                <span className="solo-lector">
                  {p.acerte ? 'correcta' : p.mi_respuesta ? 'incorrecta' : 'sin responder'}
                </span>
              </li>
            ))}
          </ol>
        )}
        {destacado && (
          <p className="logro">
            <Star aria-hidden="true" />
            <span>
              Acertaste la pregunta {destacado.numero}, que solo resolvió el {destacado.porcentaje} % de la clase.
            </span>
          </p>
        )}
        <p className="mensaje-final">{mensajeFinal(sala)}</p>
        <Podio sala={sala} />
      </div>
      <section aria-label="Repaso">
        <h3>Para repasar</h3>
        {error ? (
          <p className="nota">No se pudo cargar el repaso. Sal de la sala y vuelve a intentarlo.</p>
        ) : !resumen ? (
          <p>Cargando…</p>
        ) : porRepasar.length === 0 ? (
          <p>
            {resumen.preguntas.length === 0 ? 'No se jugó ninguna pregunta.' : '¡Acertaste todas! Nada por repasar.'}
          </p>
        ) : (
          <>
            <p className="nota">Toca una pregunta para ver su solución.</p>
            {porRepasar.map((p) => (
              <details key={p.numero} className="repaso">
                <summary>
                  <ChevronRight aria-hidden="true" />
                  <span>
                    <strong>{p.numero}.</strong> <Texto>{p.enunciado}</Texto>
                  </span>
                </summary>
                <p>
                  <strong>Tu respuesta:</strong>{' '}
                  {p.mi_respuesta ? <Texto>{p.mi_respuesta}</Texto> : 'no llegaste a responder.'}
                </p>
                <p>
                  <strong>Correcta:</strong> <Texto>{p.correcta}</Texto>
                </p>
                <p>
                  <strong>Por qué:</strong> <Texto>{p.explicacion}</Texto>
                </p>
                {p.pista && (
                  <p>
                    <strong>Pista:</strong> <Texto>{p.pista}</Texto>
                  </p>
                )}
              </details>
            ))}
          </>
        )}
        {tema && (
          <button type="button" className="boton boton-principal boton-ancho" onClick={() => onPracticar(tema)}>
            Practicar este tema
          </button>
        )}
      </section>
    </div>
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
      <div className="sala-pregunta">
        <div>
          <div className={`veredicto ${mis_puntos ? 'veredicto-bien' : ''}`} role="status">
            <strong>
              {pregunta.mi_opcion === null
                ? 'No llegaste a responder.'
                : mis_puntos
                  ? `¡Correcto! +${mis_puntos} puntos`
                  : 'Esta vez no.'}
            </strong>
            {sala.yo && (
              <span>
                Llevas {sala.yo.puntos} puntos y vas en el puesto {sala.yo.puesto} de {sala.participantes}.
              </span>
            )}
          </div>
          <p className="pregunta-viva">
            <Texto>{pregunta.enunciado}</Texto>
          </p>
        </div>
        <div>
          <AlternativasResueltas pregunta={pregunta} />
          <VanAdelante sala={sala} filas={3} />
          <p className="nota">Espera a tu docente para continuar.</p>
        </div>
      </div>
    );
  }

  if (momento === 'cuenta') return <CuentaRegresiva faltan={faltan} />;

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
    <div className="sala-pregunta">
      <div>
        <Reloj pregunta={pregunta} desfase={desfase} />
        <p className="pregunta-viva">
          <Texto>{pregunta.enunciado}</Texto>
        </p>
        <Pista pregunta={pregunta} plegada />
      </div>
      <div>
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
        <div className="sala-enviar">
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
        </div>
      </div>
    </div>
  );
}
