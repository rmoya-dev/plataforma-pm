import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import {
  cargarBanco,
  guardarEjercicio,
  guardarVarios,
  ocultarEjercicio,
  restaurarEjercicio,
  volverAlOriginal,
  type Destino,
} from '../banco.ts';
import type { Perfil } from '../datos.ts';
import {
  NOMBRE_DIFICULTAD,
  nombreCarreraEjercicio,
  separarBanco,
  type CarreraEjercicio,
  type ContenidoEjercicio,
  type Ejercicio,
} from '../ejercicios.ts';
import { cargarTemas, type Tema } from '../temas.ts';
import { Texto } from '../Texto.tsx';
import { FormularioEjercicio } from './FormularioEjercicio.tsx';
import { PegarEjercicios } from './PegarEjercicios.tsx';
import { VistaEjercicio } from './VistaEjercicio.tsx';

type Vista = { tipo: 'lista' } | { tipo: 'formulario'; ejercicio: Ejercicio | null } | { tipo: 'pegar' };
type FiltroCarrera = CarreraEjercicio | 'todas';

/** Banco de ejercicios del docente. Sus cambios valen solo para sus secciones. */
export function Banco({ sb, perfil }: { sb: SupabaseClient; perfil: Perfil }) {
  const [temas, setTemas] = useState<Tema[]>([]);
  const [banco, setBanco] = useState<{ ejercicios: Ejercicio[]; ocultos: Set<string> } | null>(null);
  const [vista, setVista] = useState<Vista>({ tipo: 'lista' });
  const [tema, setTema] = useState(1);
  const [carrera, setCarrera] = useState<FiltroCarrera>('todas');
  const [mensaje, setMensaje] = useState<{ ok: boolean; texto: string } | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [version, setVersion] = useState(0);
  // Quien puede escribir en el banco base.
  const esAdmin = perfil.rol === 'administrador' || perfil.responsable;

  useEffect(() => {
    let vivo = true;
    Promise.all([cargarTemas(sb), cargarBanco(sb, perfil.id)]).then(
      ([t, b]) => {
        if (!vivo) return;
        setTemas(t);
        setBanco(b);
      },
      (e: unknown) => {
        if (vivo) setMensaje({ ok: false, texto: e instanceof Error ? e.message : 'No se pudo cargar el banco.' });
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, perfil.id, version]);

  function abrir(v: Vista) {
    setMensaje(null);
    setVista(v);
  }

  function terminar(texto: string) {
    setVista({ tipo: 'lista' });
    setMensaje({ ok: true, texto });
    setVersion((v) => v + 1);
  }

  async function accion(hacer: () => Promise<void>, exito: string) {
    setOcupado(true);
    setMensaje(null);
    try {
      await hacer();
      setMensaje({ ok: true, texto: exito });
      setVersion((v) => v + 1);
    } catch (e) {
      setMensaje({ ok: false, texto: e instanceof Error ? e.message : 'No se pudo guardar.' });
    } finally {
      setOcupado(false);
    }
  }

  async function guardar(original: Ejercicio | null, datos: ContenidoEjercicio, enBase: boolean) {
    let destino: Destino;
    if (!original) destino = { base: enBase };
    else if (original.docente_id !== null || enBase) destino = { id: original.id };
    else destino = { reemplaza: original.id };
    await guardarEjercicio(sb, datos, destino);
    setTema(datos.tema);
    terminar('Ejercicio guardado.');
  }

  if (vista.tipo === 'formulario') {
    return (
      <FormularioEjercicio
        ejercicio={vista.ejercicio}
        temas={temas}
        temaInicial={tema || 1}
        esAdmin={esAdmin}
        onGuardar={(datos, enBase) => guardar(vista.ejercicio, datos, enBase)}
        onCancelar={() => abrir({ tipo: 'lista' })}
      />
    );
  }
  if (vista.tipo === 'pegar') {
    return (
      <PegarEjercicios
        temas={temas}
        esAdmin={esAdmin}
        onGuardar={async (lista, enBase) => {
          const n = await guardarVarios(sb, lista, enBase);
          setTema(0);
          terminar(n === 1 ? 'Se guardó 1 ejercicio.' : `Se guardaron ${n} ejercicios.`);
        }}
        onCancelar={() => abrir({ tipo: 'lista' })}
      />
    );
  }

  const separado = separarBanco(banco?.ejercicios ?? [], banco?.ocultos ?? new Set());
  const pasa = (e: Ejercicio) =>
    (tema === 0 || e.tema === tema) && (carrera === 'todas' || e.carrera === null || e.carrera === carrera);
  const visibles = separado.visibles.filter(pasa);
  const ocultos = separado.ocultos.filter(pasa);
  const nombreTema = (n: number) => temas.find((t) => t.numero === n)?.titulo ?? '';

  return (
    <section className="tarjeta" aria-labelledby="titulo-banco">
      <h2 id="titulo-banco">Banco de ejercicios</h2>
      <p className="nota">Lo que cambies aquí vale para todas tus secciones y no afecta a otros docentes.</p>
      <div className="acciones">
        <button
          type="button"
          className="boton boton-principal"
          disabled={!banco}
          onClick={() => abrir({ tipo: 'formulario', ejercicio: null })}
        >
          Agregar ejercicio
        </button>
        <button type="button" className="boton" disabled={!banco} onClick={() => abrir({ tipo: 'pegar' })}>
          Pegar varios
        </button>
      </div>

      <div className="fila-campos fila-campos-ancha">
        <div>
          <label htmlFor="filtro-tema" className="etiqueta">
            Tema
          </label>
          <select id="filtro-tema" className="campo" value={tema} onChange={(e) => setTema(Number(e.target.value))}>
            <option value={0}>Todos los temas</option>
            {temas.map((t) => (
              <option key={t.numero} value={t.numero}>
                {t.numero}. {t.titulo}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filtro-carrera" className="etiqueta">
            Lo que ve
          </label>
          <select
            id="filtro-carrera"
            className="campo"
            value={carrera}
            onChange={(e) => setCarrera(e.target.value as FiltroCarrera)}
          >
            <option value="todas">Cualquier carrera</option>
            <option value="derecho">Derecho</option>
            <option value="psicologia">Psicología</option>
          </select>
        </div>
      </div>

      {mensaje && (
        <p className={mensaje.ok ? 'exito' : 'error'} role={mensaje.ok ? 'status' : 'alert'}>
          {mensaje.texto}
        </p>
      )}

      {!banco ? (
        !mensaje && <p>Cargando…</p>
      ) : (
        <>
          <h3>Ejercicios ({visibles.length})</h3>
          {visibles.length === 0 && <p>No hay ejercicios con este filtro. Agrega uno o pega varios.</p>}
          <ul className="lista rejilla rejilla-ancha" aria-label="Ejercicios visibles">
            {visibles.map((e) => (
              <li key={e.id} className="lista-item">
                <Resumen ejercicio={e} tema={tema === 0 ? nombreTema(e.tema) : null} />
                <div className="acciones">
                  <button
                    type="button"
                    className="boton"
                    disabled={ocupado}
                    aria-label={`Editar ${e.titulo}`}
                    onClick={() => abrir({ tipo: 'formulario', ejercicio: e })}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="boton"
                    disabled={ocupado}
                    aria-label={`Ocultar ${e.titulo}`}
                    onClick={() =>
                      void accion(() => ocultarEjercicio(sb, perfil.id, e.id), 'Ejercicio oculto en tus secciones.')
                    }
                  >
                    Ocultar
                  </button>
                  {e.reemplaza && (
                    <button
                      type="button"
                      className="boton"
                      disabled={ocupado}
                      aria-label={`Volver al original de ${e.titulo}`}
                      onClick={() => {
                        if (window.confirm('Se borrará tu versión y volverá el ejercicio original. ¿Continuar?'))
                          void accion(() => volverAlOriginal(sb, e), 'Volvió el ejercicio original.');
                      }}
                    >
                      Volver al original
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {ocultos.length > 0 && (
            <>
              <h3>Ocultos ({ocultos.length})</h3>
              <p className="nota">Tus estudiantes no los ven.</p>
              <ul className="lista rejilla rejilla-ancha" aria-label="Ejercicios ocultos">
                {ocultos.map((e) => (
                  <li key={e.id} className="lista-item">
                    <Resumen ejercicio={e} tema={tema === 0 ? nombreTema(e.tema) : null} />
                    <div className="acciones">
                      <button
                        type="button"
                        className="boton"
                        disabled={ocupado}
                        aria-label={`Restaurar ${e.titulo}`}
                        onClick={() =>
                          void accion(() => restaurarEjercicio(sb, perfil.id, e.id), 'Ejercicio restaurado.')
                        }
                      >
                        Restaurar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </section>
  );
}

function origen(e: Ejercicio): string {
  if (e.docente_id === null) return 'Banco base';
  return e.reemplaza ? 'Tu versión' : 'Tuyo';
}

function Resumen({ ejercicio: e, tema }: { ejercicio: Ejercicio; tema: string | null }) {
  return (
    <details>
      <summary>
        <span className="lista-titulo">
          <Texto>{e.titulo}</Texto>
        </span>
        <span className="nota bloque">
          {tema && `${tema} · `}
          {nombreCarreraEjercicio(e.carrera)} · {NOMBRE_DIFICULTAD[e.dificultad]} · {origen(e)}
        </span>
      </summary>
      <VistaEjercicio ejercicio={e} />
    </details>
  );
}
