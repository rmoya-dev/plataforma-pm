import type { SupabaseClient } from '@supabase/supabase-js';
import { CalendarClock, CircleCheck, ClipboardCheck, ListPlus, UserX, type LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  atenciones,
  cargarCurso,
  listaDeTemas,
  momentoDe,
  ritmoDe,
  semanaDe,
  semanasDe,
  temaMasDificil,
  temasConDatos,
  type Atencion,
  type Curso as DatosCurso,
  type PeriodoCurso,
  type Ritmo,
  type SeccionCurso,
  type TemaCurso,
} from '../curso.ts';
import { fechaDeDia } from '../docentes.ts';

const ICONO: Record<Atencion['tipo'], LucideIcon> = {
  calificar: ClipboardCheck,
  ritmo: CalendarClock,
  ingreso: UserX,
  lista: ListPlus,
};

/** Portada de quien coordina: qué atender hoy, cómo va cada sección y qué temas cuestan más. Solo totales. */
export function Curso({ sb }: { sb: SupabaseClient }) {
  const [elegido, setElegido] = useState<string | null>(null);
  const [curso, setCurso] = useState<DatosCurso | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let vivo = true;
    cargarCurso(sb, elegido).then(
      (c) => {
        if (!vivo) return;
        setCurso(c);
        setError(false);
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, elegido]);

  const periodo = curso?.periodo;
  return (
    <>
      <section className="tarjeta" aria-labelledby="titulo-curso">
        <h2 id="titulo-curso">Cómo va el curso</h2>
        {error && (
          <p className="error" role="alert">
            No se pudo cargar. Revisa tu conexión y vuelve a entrar a esta pestaña.
          </p>
        )}
        {!curso && !error && <p>Cargando…</p>}
        {curso && !periodo && <p>Todavía no hay periodos. Crea el primero en «Periodos».</p>}
        {curso && periodo && (
          <>
            {curso.periodos.length > 1 && (
              <>
                <label htmlFor="curso-periodo" className="etiqueta">
                  Periodo
                </label>
                <select
                  id="curso-periodo"
                  className="campo campo-periodo"
                  value={periodo.id}
                  onChange={(e) => setElegido(e.target.value)}
                >
                  {curso.periodos.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nombre}
                    </option>
                  ))}
                </select>
              </>
            )}
            <p className="nota">
              {curso.periodos.length > 1 ? '' : `${periodo.nombre} · `}
              {textoMomento(periodo, curso.hoy)}
            </p>
            <Resumen curso={curso} periodo={periodo} />
          </>
        )}
      </section>
      {curso && periodo && curso.secciones.length > 0 && (
        <>
          {momentoDe(periodo, curso.hoy) === 'en_curso' && <Atender lista={atenciones(curso)} />}
          <Secciones curso={curso} periodo={periodo} />
          <Temas temas={temasConDatos(curso.temas)} />
        </>
      )}
    </>
  );
}

function textoMomento(p: PeriodoCurso, hoy: string): string {
  switch (momentoDe(p, hoy)) {
    case 'antes':
      return `Empieza el ${fechaDeDia(p.inicio)}`;
    case 'terminado':
      return `Terminó el ${fechaDeDia(p.fin)}`;
    case 'en_curso':
      return `Semana ${semanaDe(p, hoy)} de ${semanasDe(p)} del periodo`;
  }
}

function Resumen({ curso, periodo }: { curso: DatosCurso; periodo: PeriodoCurso }) {
  const { secciones } = curso;
  if (secciones.length === 0) return <p>Este periodo todavía no tiene secciones.</p>;
  const sumar = (campo: 'estudiantes' | 'ingresaron' | 'activos' | 'participaron' | 'por_calificar') =>
    secciones.reduce((total, s) => total + s[campo], 0);
  const total = sumar('estudiantes');
  const terminado = momentoDe(periodo, curso.hoy) === 'terminado';
  const cifras = [
    { valor: secciones.length, texto: secciones.length === 1 ? 'sección' : 'secciones' },
    { valor: `${sumar('ingresaron')} de ${total}`, texto: 'estudiantes ingresaron' },
    terminado
      ? { valor: `${sumar('participaron')} de ${total}`, texto: 'participaron en el periodo' }
      : { valor: `${sumar('activos')} de ${total}`, texto: 'activos en los últimos 7 días' },
    { valor: sumar('por_calificar'), texto: 'tareas por calificar' },
  ];
  return (
    <ul className="cifras" aria-label="Resumen del periodo">
      {cifras.map((c) => (
        <li key={c.texto}>
          <strong>{c.valor}</strong>
          <span className="nota">{c.texto}</span>
        </li>
      ))}
    </ul>
  );
}

function Atender({ lista }: { lista: Atencion[] }) {
  return (
    <section className="tarjeta" aria-labelledby="titulo-atender">
      <h3 id="titulo-atender">Qué atender hoy</h3>
      {lista.length === 0 ? (
        <p className="todo-al-dia">
          <CircleCheck /> Nada pendiente: las secciones van al día.
        </p>
      ) : (
        <ul className="filas" aria-label="Qué atender hoy">
          {lista.map((a) => {
            const Icono = ICONO[a.tipo];
            return (
              <li key={`${a.seccion.id}-${a.tipo}`} className="fila-atender">
                <Icono />
                <div>
                  <span className="lista-titulo">{a.seccion.nombre}</span>{' '}
                  <span className="nota">· {a.seccion.soy_yo ? 'Tu sección' : a.seccion.docente}</span>
                  <p>{a.texto}</p>
                </div>
                {!a.seccion.soy_yo && (
                  <a
                    className="boton"
                    href={`mailto:${a.seccion.correo}`}
                    aria-label={`Escribir a ${a.seccion.docente} por ${a.seccion.nombre}`}
                  >
                    Escribir
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function textoRitmo(r: Ritmo, ultimo: number | undefined): string {
  if (r.estado === 'sin_calculo') return ultimo ? `Va en el tema ${ultimo}` : 'Sin temas abiertos';
  if (r.estado === 'atrasado') return `Falta abrir ${listaDeTemas(r.faltan)}`;
  return ultimo ? `Al día, en el tema ${ultimo}` : 'Al día';
}

function Secciones({ curso, periodo }: { curso: DatosCurso; periodo: PeriodoCurso }) {
  const momento = momentoDe(periodo, curso.hoy);
  const ritmo = (s: SeccionCurso) => ritmoDe(s, curso.temas, periodo, curso.hoy);
  const sinCalculo = momento === 'en_curso' && curso.secciones.some((s) => ritmo(s).estado === 'sin_calculo');
  return (
    <section className="tarjeta" aria-labelledby="titulo-curso-secciones">
      <h3 id="titulo-curso-secciones">Cómo va cada sección</h3>
      <p className="nota">
        {momento === 'terminado'
          ? 'Participaron: hicieron una tarea, una certificación o un reto en vivo durante el periodo.'
          : 'Activos: hicieron una tarea, una certificación o un reto en vivo en los últimos 7 días.'}
        {sinCalculo &&
          ' En algunas secciones no se compara el ritmo, porque el periodo dura distinto que su modalidad (16 u 8 semanas).'}
      </p>
      <ul className="filas" aria-label="Avance por sección">
        {curso.secciones.map((s) => {
          const r = ritmo(s);
          const ultimo = s.temas_abiertos.length > 0 ? Math.max(...s.temas_abiertos) : undefined;
          const activos = momento === 'terminado' ? s.participaron : s.activos;
          return (
            <li key={s.id} className="fila-seccion">
              <span>
                <span className="lista-titulo">{s.nombre}</span>
                <span className="nota">{s.soy_yo ? 'Tu sección' : s.docente}</span>
              </span>
              {s.estudiantes === 0 ? (
                <span className="nota">Sin estudiantes</span>
              ) : (
                <span>
                  <progress
                    className="progreso"
                    max={s.estudiantes}
                    value={activos}
                    aria-label={`Participación en ${s.nombre}`}
                  />
                  <span className="nota">
                    {activos} de {s.estudiantes} {momento === 'terminado' ? 'participaron' : 'activos'}
                  </span>
                </span>
              )}
              {momento === 'en_curso' && (
                <span>
                  <span className={r.estado === 'atrasado' ? 'dato dato-pendiente' : 'dato'}>
                    {textoRitmo(r, ultimo)}
                  </span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Temas({ temas }: { temas: TemaCurso[] }) {
  const dificil = temaMasDificil(temas);
  return (
    <section className="tarjeta" aria-labelledby="titulo-curso-temas">
      <h3 id="titulo-curso-temas">Temas: qué cuesta y qué se usa</h3>
      {temas.length === 0 ? (
        <p>Aparecerán cuando alguna sección abra un tema.</p>
      ) : (
        <>
          {dificil && (
            <p>
              El que más cuesta en vivo: <strong>{dificil.titulo}</strong>, con {dificil.aciertos}&nbsp;% de aciertos.
            </p>
          )}
          <p className="nota">Los aciertos en vivo se muestran desde 10 estudiantes; con menos no son confiables.</p>
          <ul className="filas" aria-label="Uso por tema">
            {temas.map((t) => (
              <li key={t.numero} className="fila-seccion">
                <span>
                  <span className="nota">Tema {t.numero}</span>
                  <span className="lista-titulo">{t.titulo}</span>
                </span>
                <span>
                  {t.aciertos === null ? (
                    <span className="nota">
                      {t.respondieron > 0 ? 'En vivo: pocas respuestas' : 'Sin retos en vivo'}
                    </span>
                  ) : (
                    <>
                      <progress
                        className="progreso"
                        max={100}
                        value={t.aciertos}
                        aria-label={`Aciertos en vivo del tema ${t.numero}`}
                      />
                      <span className="nota">{t.aciertos}&nbsp;% de aciertos en vivo</span>
                    </>
                  )}
                </span>
                <span className="fichas">
                  <Uso nombre="Tareas" uso={t.tareas_uso} alcance={t.tareas_alcance} />
                  <Uso nombre="Certificación" uso={t.certificacion_uso} alcance={t.certificacion_alcance} />
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

function Uso({ nombre, uso, alcance }: { nombre: string; uso: number; alcance: number }) {
  if (alcance === 0) return <span className="dato">{nombre}: sin abrir</span>;
  return (
    <span className={uso === 0 ? 'dato dato-pendiente' : 'dato'}>
      {nombre}: {uso === 0 ? `nadie de ${alcance}` : `${uso} de ${alcance}`}
    </span>
  );
}
