import type { SupabaseClient } from '@supabase/supabase-js';
import { Link, MonitorPlay } from 'lucide-react';
import { useEffect, useState } from 'react';
import { certificacionDeTema } from '../certificaciones.ts';
import { seccionesDocente, type Perfil, type SeccionConConteo } from '../datos.ts';
import {
  abrirSala,
  avanzarSala,
  cargarRondas,
  cerrarPregunta,
  enlaceProyeccion,
  masFallada,
  momentoDe,
  RUTA_ENTRAR,
  seccionConSala,
  SEGUNDOS_INICIALES,
  sumarTiempo,
  terminarSala,
  TIEMPOS,
  useAsistencia,
  useReloj,
  useResumen,
  useSala,
  type PreguntaEnVivo,
  type Ronda,
  type Sala,
} from '../relampago.ts';
import { Texto } from '../Texto.tsx';
import {
  AlternativasResueltas,
  letra,
  Pista,
  Podio,
  PreguntaPorReforzar,
  Reloj,
  VanAdelante,
} from './RelampagoPartes.tsx';

/** El docente abre la sala y marca el ritmo. Para la clase está la ventana de proyección; esta tampoco adelanta la respuesta. */
export function SalaDocente({ sb, perfil }: { sb: SupabaseClient; perfil: Perfil }) {
  const [datos, setDatos] = useState<{ secciones: SeccionConConteo[]; rondas: Ronda[] } | null>(null);
  const [elegida, setElegida] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    let vivo = true;
    Promise.all([seccionesDocente(sb, perfil.id), cargarRondas(sb), seccionConSala(sb)]).then(
      ([secciones, rondas, activa]) => {
        if (!vivo) return;
        setDatos({ secciones, rondas });
        if (activa) setElegida(activa);
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, perfil.id]);

  const seccion = datos?.secciones.find((s) => s.id === elegida) ?? datos?.secciones[0];
  return (
    <section className="tarjeta" aria-labelledby="titulo-vivo">
      <h2 id="titulo-vivo">Retos relámpago</h2>
      {error ? (
        <p className="error" role="alert">
          No se pudo cargar. Revisa tu conexión y vuelve a intentarlo.
        </p>
      ) : !datos ? (
        <p>Cargando…</p>
      ) : !seccion ? (
        <p>Todavía no tienes secciones. Crea la primera en «Mis secciones».</p>
      ) : (
        <>
          <label htmlFor="seccion-vivo" className="etiqueta">
            Sección
          </label>
          <select id="seccion-vivo" className="campo" value={seccion.id} onChange={(e) => setElegida(e.target.value)}>
            {datos.secciones.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nombre}
              </option>
            ))}
          </select>
          <Control key={seccion.id} sb={sb} seccion={seccion} rondas={datos.rondas} />
        </>
      )}
    </section>
  );
}

function Control({ sb, seccion, rondas }: { sb: SupabaseClient; seccion: SeccionConConteo; rondas: Ronda[] }) {
  // Las respuestas no se avisan por el canal: el conteo se consulta mientras esta pantalla está abierta.
  const { sala, desfase, sinConexion, recargar } = useSala(sb, seccion.id, 2500);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function hacer(accion: () => Promise<unknown>) {
    setOcupado(true);
    setError(null);
    try {
      await accion();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo completar.');
    } finally {
      recargar();
      setOcupado(false);
    }
  }

  const mensajes = (
    <>
      {sinConexion && (
        <p className="aviso aviso-pendiente" role="status">
          Sin conexión. Seguimos intentando.
        </p>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </>
  );

  if (sala === undefined)
    return (
      <>
        {mensajes}
        <p>Cargando la sala…</p>
      </>
    );

  if (!sala || sala.estado === 'terminada')
    return (
      <>
        {sala && (
          <div className="resultado-sala">
            <h3>Resultados: {sala.titulo}</h3>
            <p>
              {sala.participantes} {sala.participantes === 1 ? 'participante' : 'participantes'}
            </p>
            <Podio sala={sala} />
            <Reforzar key={sala.id} sb={sb} salaId={sala.id} />
          </div>
        )}
        {mensajes}
        <AbrirSala
          rondas={rondas}
          otra={sala !== null}
          ocupado={ocupado}
          onAbrir={(r, segundos, rapidez) =>
            void hacer(() => abrirSala(sb, seccion.id, r.tema, r.ronda, segundos, rapidez))
          }
        />
      </>
    );

  return (
    <>
      <h3>{sala.titulo}</h3>
      <EnlacesSala seccionId={seccion.id} />
      {sala.estado === 'espera' ? (
        <>
          <p role="status">
            <strong>
              {sala.participantes} de {seccion.estudiantes}
            </strong>{' '}
            estudiantes en la sala.
          </p>
          <p className="nota">
            A cada estudiante con la plataforma abierta le aparece el aviso para entrar. A los demás, envíales el enlace
            por el chat. También pueden entrar después de empezar.
          </p>
          <button
            type="button"
            className="boton boton-principal boton-ancho"
            disabled={ocupado}
            onClick={() => void hacer(() => avanzarSala(sb, sala.id, 0))}
          >
            Lanzar la primera pregunta
          </button>
        </>
      ) : (
        sala.pregunta && (
          <PreguntaDocente
            sala={sala}
            pregunta={sala.pregunta}
            desfase={desfase}
            ocupado={ocupado}
            onSumar={(n) => void hacer(() => sumarTiempo(sb, sala.id, n))}
            onCerrar={(n) => void hacer(() => cerrarPregunta(sb, sala.id, n))}
            onSiguiente={(n) => void hacer(() => avanzarSala(sb, sala.id, n))}
          />
        )
      )}
      {mensajes}
      <Faltan sb={sb} sala={sala} />
      <button
        type="button"
        className="boton terminar-sala"
        disabled={ocupado}
        onClick={() => {
          if (window.confirm('¿Terminar la sala? Se mostrará el ranking y no se podrá seguir respondiendo.'))
            void hacer(() => terminarSala(sb, sala.id));
        }}
      >
        Terminar la sala
      </button>
    </>
  );
}

/** La proyección va en otra ventana: en el aula se pasa al proyector; en la videollamada se comparte solo esa. */
function EnlacesSala({ seccionId }: { seccionId: string }) {
  const [copiado, setCopiado] = useState<'no' | 'si' | 'fallo'>('no');
  const direccion = window.location.origin + RUTA_ENTRAR;
  return (
    <>
      <div className="acciones enlaces-sala">
        <a className="boton boton-con-icono" href={enlaceProyeccion(seccionId)} target="proyeccion-pm">
          <MonitorPlay aria-hidden="true" /> Abrir para proyectar
        </a>
        <button
          type="button"
          className="boton boton-con-icono"
          onClick={() =>
            void navigator.clipboard.writeText(direccion).then(
              () => setCopiado('si'),
              () => setCopiado('fallo'),
            )
          }
        >
          <Link aria-hidden="true" /> Copiar enlace para el chat
        </button>
      </div>
      <p className="nota" role="status">
        {copiado === 'si' && 'Enlace copiado: pégalo en el chat de la clase.'}
        {copiado === 'fallo' && `No se pudo copiar. La dirección es ${direccion}`}
      </p>
    </>
  );
}

/** Solo aquí: la proyección no muestra quiénes faltan. */
function Faltan({ sb, sala }: { sb: SupabaseClient; sala: Sala }) {
  const asistencia = useAsistencia(sb, sala);
  if (!asistencia?.faltan.length) return null;
  const { faltan } = asistencia;
  return (
    <details className="faltan">
      <summary>{faltan.length === 1 ? 'Falta 1 estudiante' : `Faltan ${faltan.length} estudiantes`}</summary>
      <ul>
        {faltan.map((f, i) => (
          <li key={i}>
            {f.nombre}
            {!f.con_cuenta && <span className="nota"> · nunca ingresó a la plataforma</span>}
          </li>
        ))}
      </ul>
    </details>
  );
}

function Reforzar({ sb, salaId }: { sb: SupabaseClient; salaId: string }) {
  const { resumen } = useResumen(sb, salaId);
  const p = resumen && masFallada(resumen);
  return p && <PreguntaPorReforzar p={p} participantes={resumen.participantes} />;
}

function PreguntaDocente({
  sala,
  pregunta: p,
  desfase,
  ocupado,
  onSumar,
  onCerrar,
  onSiguiente,
}: {
  sala: Sala;
  pregunta: PreguntaEnVivo;
  desfase: number;
  ocupado: boolean;
  onSumar: (n: number) => void;
  onCerrar: (n: number) => void;
  onSiguiente: (n: number) => void;
}) {
  const { momento, faltan } = momentoDe(p, useReloj(desfase));
  return (
    <>
      <p className="nota">
        Pregunta {p.numero} de {sala.total}
      </p>
      <Reloj pregunta={p} desfase={desfase} />
      <p className="pregunta-viva">
        <Texto>{p.enunciado}</Texto>
      </p>
      <Pista pregunta={p} />
      {p.solucion ? (
        <>
          <AlternativasResueltas pregunta={p} />
          <button
            type="button"
            className="boton boton-principal boton-ancho"
            disabled={ocupado}
            onClick={() => onSiguiente(p.numero)}
          >
            {p.numero === sala.total ? 'Ver resultados finales' : 'Lanzar la siguiente pregunta'}
          </button>
          <VanAdelante sala={sala} />
        </>
      ) : (
        <>
          <ul className="lista" aria-label="Alternativas">
            {p.opciones.map((o, i) => (
              <li key={o} className="lista-item">
                <span>
                  <strong>{letra(i)}.</strong> <Texto>{o}</Texto>
                </span>
              </li>
            ))}
          </ul>
          <p role="status">
            {momento === 'cuenta' ? (
              `Empieza en ${faltan}…`
            ) : (
              <>
                Respondieron <strong>{p.respondieron}</strong> de {sala.participantes}.
              </>
            )}
          </p>
          <p className="nota">Cada estudiante ve las alternativas en otro orden: menciónalas por su texto.</p>
          <button
            type="button"
            className="boton boton-ancho"
            disabled={ocupado || momento !== 'abierta'}
            onClick={() => onSumar(p.numero)}
          >
            +30 segundos
          </button>
          <button
            type="button"
            className="boton boton-ancho"
            disabled={ocupado || momento !== 'abierta'}
            onClick={() => onCerrar(p.numero)}
          >
            Cerrar la pregunta y ver la respuesta
          </button>
        </>
      )}
    </>
  );
}

function AbrirSala({
  rondas,
  otra,
  ocupado,
  onAbrir,
}: {
  rondas: Ronda[];
  otra: boolean;
  ocupado: boolean;
  onAbrir: (r: Ronda, segundos: number, rapidez: boolean) => void;
}) {
  const temas = [...new Set(rondas.map((r) => r.tema))];
  const [tema, setTema] = useState(temas[0] ?? 0);
  const [numero, setNumero] = useState(1);
  const [segundos, setSegundos] = useState<number>(SEGUNDOS_INICIALES);
  const [rapidez, setRapidez] = useState(false);
  const delTema = rondas.filter((r) => r.tema === tema);
  const ronda = delTema.find((r) => r.ronda === numero) ?? delTema[0];
  if (!ronda) return <p>Todavía no hay rondas preparadas.</p>;
  return (
    <>
      <h3>{otra ? 'Abrir otra sala' : 'Abrir una sala'}</h3>
      <div className="fila-campos fila-campos-ancha">
        <div>
          <label htmlFor="tema-vivo" className="etiqueta">
            Tema
          </label>
          <select
            id="tema-vivo"
            className="campo"
            value={tema}
            onChange={(e) => {
              setTema(Number(e.target.value));
              setNumero(1);
            }}
          >
            {temas.map((t) => (
              <option key={t} value={t}>
                {t}. {certificacionDeTema(t)?.titulo}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ronda-vivo" className="etiqueta">
            Ronda
          </label>
          <select
            id="ronda-vivo"
            className="campo"
            value={ronda.ronda}
            onChange={(e) => setNumero(Number(e.target.value))}
          >
            {delTema.map((r) => (
              <option key={r.ronda} value={r.ronda}>
                {r.ronda}. {r.titulo}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tiempo-vivo" className="etiqueta">
            Tiempo por pregunta
          </label>
          <select
            id="tiempo-vivo"
            className="campo"
            value={segundos}
            onChange={(e) => setSegundos(Number(e.target.value))}
          >
            {TIEMPOS.map((t) => (
              <option key={t.segundos} value={t.segundos}>
                {t.texto}
              </option>
            ))}
          </select>
        </div>
      </div>
      <label className="casilla">
        <input type="checkbox" checked={rapidez} onChange={(e) => setRapidez(e.target.checked)} />
        <span>Dar puntos por rapidez</span>
      </label>
      <p className="nota">
        {rapidez
          ? 'Cada acierto vale 6 puntos y hasta 4 más por responder pronto.'
          : 'Cada acierto vale 10 puntos. El tiempo solo desempata.'}{' '}
        No lleva nota.
      </p>
      <button
        type="button"
        className="boton boton-principal boton-ancho"
        disabled={ocupado}
        onClick={() => onAbrir(ronda, segundos, rapidez)}
      >
        {ocupado ? 'Abriendo…' : 'Abrir la sala'}
      </button>
    </>
  );
}
