import { useState } from 'react';
import {
  avisosDeFormulas,
  leerEjerciciosPegados,
  textosDeEjercicio,
  type ContenidoEjercicio,
  type LecturaPegado,
} from '../ejercicios.ts';
import type { Tema } from '../temas.ts';
import { ElegirDestino } from './ElegirDestino.tsx';

const MAXIMO = 300;
const EJEMPLO = `Semana: 1
Carrera: Derecho
Dificultad: básico
Título: Escribe aquí el título
Escenario: Escribe aquí el caso
Preguntas:
a) Primera pregunta
b) Segunda pregunta
Datos: …
Variables: …
Ecuación: …
Interpretación: …
===
Semana: 1
…`;

export function PegarEjercicios({
  temas,
  esAdmin,
  onGuardar,
  onCancelar,
}: {
  temas: Tema[];
  esAdmin: boolean;
  onGuardar: (lista: ContenidoEjercicio[], enBase: boolean) => Promise<void>;
  onCancelar: () => void;
}) {
  const [texto, setTexto] = useState('');
  const [lectura, setLectura] = useState<LecturaPegado | null>(null);
  const [enBase, setEnBase] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function revisar() {
    const r = leerEjerciciosPegados(texto, temas);
    const total = r.ejercicios.length + r.problemas.length;
    if (total === 0 || total > MAXIMO) {
      setLectura(null);
      setError(total === 0 ? 'No encontramos ejercicios en el texto.' : `Pega como máximo ${MAXIMO} a la vez.`);
      return;
    }
    setError(null);
    setLectura(r);
  }

  async function guardar(lista: ContenidoEjercicio[]) {
    setGuardando(true);
    setError(null);
    try {
      await onGuardar(lista, enBase);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudieron guardar los ejercicios.');
      setGuardando(false);
    }
  }

  const n = lectura?.ejercicios.length ?? 0;
  const avisos = lectura ? avisosDeFormulas(lectura.ejercicios.flatMap(textosDeEjercicio)) : [];

  return (
    <section className="tarjeta" aria-labelledby="titulo-pegar">
      <h2 id="titulo-pegar">Pegar varios ejercicios</h2>
      <p className="nota">
        Usa el mismo formato del Tutor PM. Separa los ejercicios con una línea <code>===</code>. La semana es la de la
        modalidad presencial (1 a 15). El «StarterPrompt» no se guarda.
      </p>
      <details>
        <summary>Ver el formato</summary>
        <pre className="formato">{EJEMPLO}</pre>
      </details>
      <label htmlFor="texto-pegado" className="etiqueta">
        Ejercicios
      </label>
      <textarea
        id="texto-pegado"
        className="campo"
        rows={12}
        value={texto}
        onChange={(e) => {
          setTexto(e.target.value);
          setLectura(null);
        }}
      />
      {esAdmin && <ElegirDestino enBase={enBase} onCambio={setEnBase} />}

      {lectura && (
        <div className="aviso" role="status">
          {lectura.problemas.length > 0 ? (
            <>
              <p className="error">
                <strong>Corrige esto y vuelve a revisar.</strong> Todavía no se guardó nada.
              </p>
              <ul>
                {lectura.problemas.map((p) => (
                  <li key={p.bloque}>
                    Ejercicio {p.bloque}
                    {p.titulo && ` («${p.titulo}»)`}: {p.motivos.join(' ')}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p>
                <strong>{n === 1 ? '1 ejercicio listo' : `${n} ejercicios listos`} para guardar:</strong>
              </p>
              <ul>
                {lectura.ejercicios.map((e, i) => (
                  <li key={i}>
                    {e.titulo} <span className="nota">(tema {e.tema})</span>
                  </li>
                ))}
              </ul>
              {avisos.map((a) => (
                <p key={a} className="nota aviso-formula">
                  {a}
                </p>
              ))}
            </>
          )}
        </div>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <div className="acciones acciones-formulario">
        {lectura && lectura.problemas.length === 0 ? (
          <button
            type="button"
            className="boton boton-principal"
            disabled={guardando}
            onClick={() => void guardar(lectura.ejercicios)}
          >
            {guardando ? 'Guardando…' : `Guardar ${n === 1 ? '1 ejercicio' : `${n} ejercicios`}`}
          </button>
        ) : (
          <button type="button" className="boton boton-principal" disabled={!texto.trim()} onClick={revisar}>
            Revisar
          </button>
        )}
        <button
          type="button"
          className="boton"
          disabled={guardando}
          onClick={() => {
            if (!texto.trim() || window.confirm('El texto pegado no se guardó. ¿Salir de todos modos?')) onCancelar();
          }}
        >
          Cancelar
        </button>
      </div>
    </section>
  );
}
