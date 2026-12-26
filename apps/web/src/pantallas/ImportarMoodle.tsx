import type { SupabaseClient } from '@supabase/supabase-js';
import { FileUp } from 'lucide-react';
import { useState, type ChangeEvent } from 'react';
import { importarMatriculas, type ResultadoImportacion } from '../datos.ts';
import { leerCsvMoodle, type FilaMoodle, type Problema } from '../moodle.ts';
import { DOMINIOS_PERMITIDOS } from '../supabase.ts';
import { ElegirArchivo } from './ElegirArchivo.tsx';

const TEXTO_RESULTADO: Record<ResultadoImportacion, string> = {
  agregado: 'agregados',
  ya_estaba: 'ya estaban en la sección',
  en_otra_seccion: 'están en otra sección de este periodo (no se movieron)',
  dominio_no_permitido: 'no tienen correo institucional',
};

type EstadoImportacion =
  | { tipo: 'inicio' }
  | { tipo: 'error'; mensaje: string }
  | { tipo: 'vista'; archivo: string; filas: FilaMoodle[]; problemas: Problema[] }
  | { tipo: 'importando' }
  | { tipo: 'hecho'; resultados: { correo: string; resultado: ResultadoImportacion }[] };

export function ImportarMoodle({
  sb,
  seccionId,
  onImportado,
}: {
  sb: SupabaseClient;
  seccionId: string;
  onImportado: () => void;
}) {
  const [estado, setEstado] = useState<EstadoImportacion>({ tipo: 'inicio' });

  async function leerArchivo(e: ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0];
    e.target.value = '';
    if (!archivo) return;
    if (archivo.size > 2_000_000) {
      setEstado({ tipo: 'error', mensaje: 'El archivo es demasiado grande (máximo 2 MB).' });
      return;
    }
    const lectura = leerCsvMoodle(await archivo.text(), DOMINIOS_PERMITIDOS);
    setEstado(
      lectura.ok
        ? { tipo: 'vista', archivo: archivo.name, filas: lectura.filas, problemas: lectura.problemas }
        : { tipo: 'error', mensaje: lectura.error },
    );
  }

  async function importar(filas: FilaMoodle[]) {
    setEstado({ tipo: 'importando' });
    try {
      const resultados = await importarMatriculas(sb, seccionId, filas);
      setEstado({ tipo: 'hecho', resultados });
      onImportado();
    } catch (e) {
      setEstado({ tipo: 'error', mensaje: e instanceof Error ? e.message : 'No se pudo importar la lista.' });
    }
  }

  return (
    <section className="panel" aria-labelledby="titulo-importar">
      <h4 id="titulo-importar">Importar lista de Moodle</h4>
      <p className="nota">
        Descarga desde Moodle la lista de participantes de tu aula en formato CSV. Debe incluir el correo; el nombre y
        el grupo son opcionales. El archivo se lee en tu navegador.
      </p>
      <ElegirArchivo
        etiqueta="Archivo CSV de Moodle"
        icono={<FileUp />}
        accion="Elige o suelta aquí el archivo CSV"
        accept=".csv,text/csv"
        disabled={estado.tipo === 'importando'}
        onElegir={(e) => void leerArchivo(e)}
      />

      {estado.tipo === 'error' && (
        <p className="error" role="alert">
          {estado.mensaje}
        </p>
      )}

      {estado.tipo === 'vista' && (
        <div className="aviso" role="status">
          <p>
            <strong>{estado.filas.length}</strong> estudiantes listos para importar desde «{estado.archivo}».
          </p>
          {estado.problemas.length > 0 && (
            <>
              <p>Se omitirán {estado.problemas.length} filas:</p>
              <ul className="nota">
                {estado.problemas.slice(0, 10).map((p) => (
                  <li key={p.linea}>
                    Línea {p.linea}: {p.motivo}
                  </li>
                ))}
                {estado.problemas.length > 10 && <li>… y {estado.problemas.length - 10} más.</li>}
              </ul>
            </>
          )}
          <div className="acciones">
            <button
              type="button"
              className="boton boton-principal"
              disabled={estado.filas.length === 0}
              onClick={() => void importar(estado.filas)}
            >
              Importar {estado.filas.length} estudiantes
            </button>
            <button type="button" className="boton" onClick={() => setEstado({ tipo: 'inicio' })}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      {estado.tipo === 'importando' && <p role="status">Importando…</p>}

      {estado.tipo === 'hecho' && <ResumenImportacion resultados={estado.resultados} />}
    </section>
  );
}

function ResumenImportacion({ resultados }: { resultados: { correo: string; resultado: ResultadoImportacion }[] }) {
  const grupos = (Object.keys(TEXTO_RESULTADO) as ResultadoImportacion[])
    .map((r) => ({ r, correos: resultados.filter((x) => x.resultado === r).map((x) => x.correo) }))
    .filter((g) => g.correos.length > 0);
  return (
    <div className="aviso aviso-ok" role="status">
      <p>
        <strong>Importación terminada.</strong>
      </p>
      <ul>
        {grupos.map((g) => (
          <li key={g.r}>
            {g.correos.length} {TEXTO_RESULTADO[g.r]}
            {g.r === 'en_otra_seccion' && <span className="nota correo">: {g.correos.join(', ')}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
