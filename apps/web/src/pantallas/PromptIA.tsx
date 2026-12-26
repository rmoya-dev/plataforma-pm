import { Check, Copy } from 'lucide-react';
import { useRef, useState } from 'react';
import { NOMBRE_DIFICULTAD, type CarreraEjercicio, type Dificultad } from '../ejercicios.ts';
import { construirPrompt, MAXIMO_POR_PEDIDO, type ModoPrompt } from '../prompt.ts';
import type { Tema } from '../temas.ts';
import { Selector } from './Selector.tsx';

/** Paso 1: el docente elige qué necesita y copia el texto para la IA que prefiera. */
export function PromptIA({ temas, temaInicial }: { temas: Tema[]; temaInicial: number }) {
  const [modo, setModo] = useState<ModoPrompt>('crear');
  const [tema, setTema] = useState(temaInicial);
  const [carrera, setCarrera] = useState<CarreraEjercicio | null>(null);
  const [dificultad, setDificultad] = useState<Dificultad | null>(null);
  const [cantidad, setCantidad] = useState(5);
  const [indicaciones, setIndicaciones] = useState('');
  const [copia, setCopia] = useState<'copiado' | 'a-mano' | null>(null);
  const [abierto, setAbierto] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);

  // «Varios temas» solo existe al convertir; al crear se vuelve al tema con el que se entró.
  const elegido = modo === 'crear' && tema === 0 ? temaInicial : tema;
  const prompt = construirPrompt(
    { modo, tema: temas.find((t) => t.numero === elegido) ?? null, carrera, dificultad, cantidad, indicaciones },
    temas,
  );

  function cambiar(hacer: () => void) {
    hacer();
    setCopia(null);
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopia('copiado');
    } catch {
      setAbierto(true);
      setCopia('a-mano');
      requestAnimationFrame(() => area.current?.select());
    }
  }

  return (
    <>
      <Selector
        etiqueta="Qué necesitas"
        opciones={[
          { valor: 'crear', texto: 'Crear nuevos' },
          { valor: 'convertir', texto: 'Convertir los míos' },
        ]}
        valor={modo}
        onElegir={(m) => cambiar(() => setModo(m))}
      />
      <p className="nota">
        {modo === 'crear'
          ? 'La IA redacta ejercicios nuevos con su clave de respuestas.'
          : 'La IA pasa al formato los ejercicios que ya tienes en Word, PDF o texto. Adjúntalos en su chat, sin datos de estudiantes.'}
      </p>
      <div className="fila-campos fila-campos-ancha">
        <div>
          <label htmlFor="ia-tema" className="etiqueta">
            Tema
          </label>
          <select
            id="ia-tema"
            className="campo"
            value={elegido}
            onChange={(e) => cambiar(() => setTema(Number(e.target.value)))}
          >
            {modo === 'convertir' && <option value={0}>Varios: que la IA los ubique</option>}
            {temas.map((t) => (
              <option key={t.numero} value={t.numero}>
                {t.numero}. {t.titulo}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ia-carrera" className="etiqueta">
            Carrera
          </label>
          <select
            id="ia-carrera"
            className="campo"
            value={carrera ?? ''}
            onChange={(e) => cambiar(() => setCarrera((e.target.value || null) as CarreraEjercicio | null))}
          >
            <option value="">Ambas carreras</option>
            <option value="derecho">Derecho</option>
            <option value="psicologia">Psicología</option>
          </select>
        </div>
        <div>
          <label htmlFor="ia-dificultad" className="etiqueta">
            Dificultad
          </label>
          <select
            id="ia-dificultad"
            className="campo"
            value={dificultad ?? ''}
            onChange={(e) => cambiar(() => setDificultad((e.target.value || null) as Dificultad | null))}
          >
            <option value="">Variada</option>
            {(Object.keys(NOMBRE_DIFICULTAD) as Dificultad[]).map((d) => (
              <option key={d} value={d}>
                {NOMBRE_DIFICULTAD[d]}
              </option>
            ))}
          </select>
        </div>
        {modo === 'crear' && (
          <div>
            <label htmlFor="ia-cantidad" className="etiqueta">
              Cantidad
            </label>
            <select
              id="ia-cantidad"
              className="campo"
              value={cantidad}
              onChange={(e) => cambiar(() => setCantidad(Number(e.target.value)))}
            >
              {Array.from({ length: MAXIMO_POR_PEDIDO }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
      <label htmlFor="ia-indicaciones" className="etiqueta">
        Indicaciones para la IA (opcional)
      </label>
      <input
        id="ia-indicaciones"
        className="campo"
        value={indicaciones}
        maxLength={500}
        placeholder="Por ejemplo: casos de derecho laboral"
        onChange={(e) => cambiar(() => setIndicaciones(e.target.value))}
      />
      <div className="acciones acciones-formulario">
        <button type="button" className="boton boton-principal" onClick={() => void copiar()}>
          {copia === 'copiado' ? <Check /> : <Copy />} Copiar prompt
        </button>
      </div>
      <p className={copia === 'copiado' ? 'exito' : 'nota'} role="status">
        {copia === 'copiado' && 'Copiado. Pégalo en ChatGPT, Gemini, Claude o la IA que uses.'}
        {copia === 'a-mano' && 'Tu navegador no permitió copiar. El texto quedó seleccionado: cópialo a mano.'}
      </p>
      <details open={abierto} onToggle={(e) => setAbierto(e.currentTarget.open)}>
        <summary>Ver el prompt</summary>
        <textarea ref={area} className="campo" rows={12} readOnly value={prompt} aria-label="Prompt para la IA" />
      </details>
    </>
  );
}
