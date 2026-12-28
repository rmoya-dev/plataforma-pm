import { readdirSync, readFileSync } from 'node:fs';
import { resumirAvance, totalesPorFase, validarCertificacion, VERSION_ESQUEMA_REQUERIDA, type Paso } from '@pm/engine';
import { describe, expect, it } from 'vitest';
import { azarCon, crearPractica } from './practica.ts';
import { partirTerminos, type Dibujo, type Laboratorio, type PaqueteCertificacion } from './tipos.ts';
import { compararPrediccion, prepararPrediccion } from './prediccion.ts';
import { ajustarParametro, valorEn, valoresIniciales } from './tipos.ts';

const aqui = new URL('.', import.meta.url);
const claves = readdirSync(aqui, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
  .map((d) => d.name);
const sql = readdirSync(new URL('../supabase/migrations/', aqui))
  .map((f) => readFileSync(new URL(`../supabase/migrations/${f}`, aqui), 'utf8'))
  .join('\n')
  .replace(/\s+/g, ' ');

it('el código espera la última versión del esquema', () => {
  const versiones = [...sql.matchAll(/insert into public\.meta_esquema \(version, descripcion\) values \((\d+)/g)];
  expect(Math.max(...versiones.map((v) => Number(v[1])))).toBe(VERSION_ESQUEMA_REQUERIDA);
});

const paquetes = await Promise.all(
  claves.map(async (c) => ((await import(`./${c}/index.ts`)) as { paquete: PaqueteCertificacion }).paquete),
);

/** Fuera de `$…$` no puede quedar notación matemática, ni `NaN` por un cálculo sin sentido. */
function crudo(texto: string): string[] {
  const fuera = texto.replace(/\$[^$]+\$/g, '');
  return /[$^\\]|NaN|Infinity|undefined/.test(fuera) || /NaN|Infinity|undefined/.test(texto) ? [texto] : [];
}

function revisarDibujo(d: Dibujo) {
  expect(d.x[0]).toBeLessThan(d.x[1]);
  expect(d.y[0]).toBeLessThan(d.y[1]);
  expect(d.trazos.length).toBeLessThanOrEqual(3);
  // Cada trazo pasa por la ventana: si no, el estudiante vería una gráfica vacía.
  for (const { funcion } of d.trazos) {
    const pasos = Array.from({ length: 401 }, (_, i) => d.x[0] + ((d.x[1] - d.x[0]) * i) / 400);
    expect(pasos.some((x) => valorEn(funcion, x) >= d.y[0] && valorEn(funcion, x) <= d.y[1])).toBe(true);
  }
}

/** Extremos y centro de cada deslizador, en todas las combinaciones. */
function combinaciones(l: Laboratorio): Record<string, number>[] {
  return l.parametros.reduce<Record<string, number>[]>(
    (todas, p) => {
      const n = Math.round((p.maximo - p.minimo) / p.paso);
      const valores = Array.from({ length: n + 1 }, (_, i) => p.minimo + i * p.paso);
      const usados =
        valores.length <= 14 ? valores : valores.filter((_, i) => i % Math.ceil(valores.length / 12) === 0 || i === n);
      return todas.flatMap((c) => usados.map((v) => ({ ...c, [p.clave]: v })));
    },
    [{}],
  );
}

/** Todos los valores de todos los controles. */
function combinacionesExactas(l: Laboratorio): Record<string, number>[] {
  return l.parametros.reduce<Record<string, number>[]>(
    (todas, p) =>
      todas.flatMap((c) =>
        Array.from({ length: Math.round((p.maximo - p.minimo) / p.paso) + 1 }, (_, i) => ({
          ...c,
          [p.clave]: p.minimo + i * p.paso,
        })),
      ),
    [{}],
  );
}

it('hay una certificación por tema', () => expect(claves).toHaveLength(14));

describe.each(paquetes.map((p) => [p.contenido.clave, p] as const))('%s', (clave, paquete) => {
  const { contenido, respuestas, teoria, graficas, laboratorios, laboratoriosReto = {}, apoyos, despejes } = paquete;
  const retos = contenido.fases.flatMap((f) => f.retos);

  it('la carpeta, el contenido y las respuestas encajan', () => {
    expect(claves).toContain(clave);
    expect(validarCertificacion(contenido, respuestas)).toEqual([]);
  });

  it('es corta, termina en un caso final y el último nivel pide todos los XP', () => {
    // El inicio del estudiante muestra «n de 9 retos» (RETOS_POR_CERTIFICACION).
    expect(retos).toHaveLength(9);
    expect(resumirAvance(totalesPorFase(contenido), {}).xpMaximo).toBe(contenido.niveles.at(-1)?.xpMinimo);
    const jefe = retos.at(-1);
    expect(jefe?.jefe).toBe(true);
    expect(respuestas.retos[jefe?.clave ?? '']?.dictamen).toBeTruthy();
  });

  it('cada paso tiene pista y explicación, y la pista no dice la respuesta', () => {
    for (const reto of retos)
      for (const paso of reto.pasos as readonly Paso[]) {
        const c = respuestas.retos[reto.clave]?.pasos[paso.clave];
        expect(c?.explicacion, `${reto.clave}/${paso.clave}`).toBeTruthy();
        expect(c?.pista, `${reto.clave}/${paso.clave}`).toBeTruthy();
        if (c?.tipo === 'opciones' && paso.tipo === 'opciones') {
          const correcta = paso.opciones.find((o) => o.clave === c.correcta)?.texto ?? '';
          expect(c.pista?.includes(correcta), `${reto.clave}/${paso.clave}`).toBe(false);
        }
        // En el tema 8, los números de un solo paso se resuelven con la pista.
        if (c?.tipo === 'numero' && clave !== 'modelado-exponencial')
          expect(c.guia?.length, `${reto.clave}/${paso.clave}`).toBeGreaterThan(0);
      }
  });

  it('los textos no tienen fórmulas crudas', () => {
    const textos: string[] = [];
    JSON.stringify([contenido, respuestas, teoria, apoyos], (k, v: unknown) => {
      // Las fórmulas destacadas de la teoría se escriben sin los signos $.
      if (typeof v === 'string') textos.push(k === 'tex' ? `$${v}$` : v);
      return v;
    });
    expect(textos.flatMap(crudo)).toEqual([]);
    expect(Object.keys(teoria)).toEqual(contenido.fases.map((f) => f.clave));
  });

  it('las gráficas son de retos que existen y se ven', () => {
    for (const [reto, d] of Object.entries(graficas)) {
      expect(retos.map((r) => r.clave)).toContain(reto);
      revisarDibujo(d);
    }
  });

  it('los laboratorios funcionan en todo su recorrido', () => {
    expect(Object.keys(laboratorios).length).toBeGreaterThan(0);
    expect(contenido.fases.map((f) => f.clave)).toEqual(expect.arrayContaining(Object.keys(laboratorios)));
    expect(retos.map((r) => r.clave)).toEqual(expect.arrayContaining(Object.keys(laboratoriosReto)));
    // El título identifica las predicciones ya hechas.
    const distintos = new Set([...Object.values(laboratorios), ...Object.values(laboratoriosReto)]);
    expect(new Set([...distintos].map((l) => l.titulo)).size).toBe(distintos.size);
    for (const [fase, l] of Object.entries({ ...laboratorios, ...laboratoriosReto })) {
      const formas = new Set<string>();
      for (const v of combinaciones(l)) {
        const dicho = [
          l.lectura(v),
          ...(l.formula ? [`$${l.formula(v)}$`] : []),
          ...(l.medidores?.(v).map((m) => m.etiqueta) ?? []),
        ];
        expect(dicho.flatMap(crudo)).toEqual([]);
        expect(dicho.join(' '), JSON.stringify(v)).not.toMatch(/--|\+-|\+\+/);
        for (const b of l.barras?.(v) ?? [])
          for (const p of b.partes) expect(p.valor, `${b.nombre} ${JSON.stringify(v)}`).toBeGreaterThanOrEqual(0);
        const d = l.dibujo?.(v);
        if (d) formas.add([d.trazos.length, d.guias?.length, d.puntos?.length, d.x, d.y].join('|'));
      }
      // Un punto que no se mueve deja los valores como estaban, y al inicio está a la vista.
      const ventana = l.dibujo?.(valoresIniciales(l));
      for (const v of combinaciones(l))
        for (const t of l.tiradores?.(v) ?? []) {
          const nuevos = ajustarParametro(l.parametros, t.mover(t.x, t.y));
          expect(Object.keys(nuevos).length).toBeGreaterThan(0);
          const usaTope = fase === 'aplica' && clave === 'ecuaciones-lineales';
          if (!usaTope)
            for (const [k, x] of Object.entries(nuevos)) expect(x, `${fase} ${k}`).toBeCloseTo(v[k] ?? NaN, 3);
        }
      for (const t of l.tiradores?.(valoresIniciales(l)) ?? []) {
        expect(ventana && t.x >= ventana.x[0] && t.x <= ventana.x[1]).toBe(true);
        expect(ventana && t.y >= ventana.y[0] && t.y <= ventana.y[1]).toBe(true);
      }
      // La gráfica se crea una vez: no puede cambiar de ventana ni de cantidad de elementos.
      expect(formas.size).toBeLessThanOrEqual(1);
      const inicial = l.dibujo?.(Object.fromEntries(l.parametros.map((p) => [p.clave, p.inicial])));
      if (inicial) revisarDibujo(inicial);
    }
  });

  it('la ayuda por reto está completa y no da la respuesta', () => {
    if (!apoyos) return;
    expect(Object.keys(apoyos)).toEqual(retos.map((r) => r.clave));
    for (const reto of retos) {
      const textos = JSON.stringify(apoyos[reto.clave]);
      expect(apoyos[reto.clave]?.ejemplo.pasos.length).toBeGreaterThanOrEqual(3);
      for (const paso of reto.pasos as readonly Paso[]) {
        const c = respuestas.retos[reto.clave]?.pasos[paso.clave];
        if (paso.tipo === 'opciones' && c?.tipo === 'opciones') {
          const correcta = paso.opciones.find((o) => o.clave === c.correcta)?.texto ?? '';
          expect(textos.includes(JSON.stringify(correcta).slice(1, -1)), `${reto.clave}/${paso.clave}`).toBe(false);
        }
      }
    }
  });

  it('las ecuaciones para despejar dan un entero distinto de la respuesta del reto', () => {
    for (const [reto, lista] of Object.entries(despejes ?? {})) {
      const valores = Object.values(respuestas.retos[reto]?.pasos ?? {}).flatMap((p) =>
        p.tipo === 'numero' ? [p.valor] : [],
      );
      expect(valores.length).toBeGreaterThan(0);
      for (const { a, b, c, d } of lista) {
        const x = (d - b) / (a - c);
        expect(Number.isInteger(x)).toBe(true);
        expect(valores).not.toContain(x);
      }
    }
  });

  it('las predicciones se pueden marcar, obligan a mover puntos y no muestran la respuesta', () => {
    for (const l of Object.values(laboratorios))
      l.predicciones?.forEach((caso, i) => {
        const donde = `${l.titulo} ${JSON.stringify(caso.valores)}`;
        for (const [k, v] of Object.entries(caso.valores))
          expect(ajustarParametro(l.parametros, { [k]: v }), donde).toEqual({ [k]: v });
        const p = prepararPrediccion(l, i);
        if (!p) throw new Error(`sin curva que predecir: ${donde}`);
        expect(p.cambios.length, donde).toBe(Object.keys(caso.valores).length);

        // Cada altura correcta cabe en la ventana y los puntos no se enciman.
        const [y0, y1] = p.real.y;
        for (const { real } of compararPrediccion(p, {})) {
          expect(real, donde).toBeGreaterThan(y0 + (y1 - y0) * 0.02);
          expect(real, donde).toBeLessThan(y1 - (y1 - y0) * 0.02);
        }
        for (const [n, x] of caso.x.entries())
          if (n > 0) expect(x - (caso.x[n - 1] ?? NaN), donde).toBeGreaterThan((p.real.x[1] - p.real.x[0]) / 7);

        // Dejar los puntos donde estaban no puede dar todo por acertado; ponerlos en la curva, sí.
        expect(
          compararPrediccion(p, {}).every((r) => r.cerca),
          donde,
        ).toBe(false);
        const exactas = Object.fromEntries(p.puntos.map((q) => [q.clave, valorEn(p.trazo.funcion, q.x)]));
        const ajustadas = ajustarParametro(p.puntos, exactas);
        expect(
          compararPrediccion(p, ajustadas).every((r) => r.cerca),
          donde,
        ).toBe(true);

        // Antes de comprobar no queda a la vista ni la curva, ni su asíntota, ni sus puntos.
        const visibles = p.oculto.trazos.map((t) => t.funcion).filter((f) => !Number.isNaN(valorEn(f, 1)));
        expect(visibles, donde).not.toContainEqual(p.trazo.funcion);
        expect(p.oculto.nombreGuia).toBeUndefined();
        for (const g of p.oculto.guias ?? []) expect(Object.values(g)).toEqual([NaN]);
        for (const q of p.oculto.puntos ?? []) expect(q).toEqual([NaN, NaN]);
        const cuenta = (d: Dibujo) => [d.trazos.length, d.guias?.length, d.puntos?.length, d.x, d.y];
        expect(cuenta(p.oculto), donde).toEqual(cuenta(p.real));
        expect([l.lectura(p.valores)].flatMap(crudo)).toEqual([]);
      });
  });

  it('la pregunta de curiosidad tiene respuesta y no la adelanta', () => {
    const { curiosidad: c } = paquete;
    if (!c) return;
    expect(c.opciones.length).toBeGreaterThanOrEqual(2);
    expect(c.opciones.map((o) => o.clave)).toContain(c.correcta);
    expect([c.pregunta, c.revelacion, ...c.opciones.map((o) => o.texto)].flatMap(crudo)).toEqual([]);
  });

  it('cada término marcado está en el glosario, y cada término del glosario se usa', () => {
    const usados = new Set<string>();
    JSON.stringify([teoria, apoyos], (_, v: unknown) => {
      if (typeof v === 'string') for (const p of partirTerminos(v)) if (p.clave) usados.add(p.clave);
      return v;
    });
    expect([...usados].sort()).toEqual(Object.keys(paquete.glosario ?? {}).sort());
    expect(Object.values(paquete.glosario ?? {}).flatMap(crudo)).toEqual([]);
    // Solo la teoría y los párrafos de la ayuda saben mostrarlos.
    expect(JSON.stringify([contenido, respuestas, Object.values(apoyos ?? {}).map((a) => a.ejemplo)])).not.toMatch(
      /\[\[\p{L}/u,
    );
  });

  it('el caso de cada laboratorio tiene una meta que falta al inicio y se puede alcanzar', () => {
    for (const l of [...Object.values(laboratorios), ...Object.values(laboratoriosReto)]) {
      if (!l.caso) continue;
      const { situacion, meta, logro, cumple } = l.caso;
      expect([situacion, meta, logro].flatMap(crudo)).toEqual([]);
      expect(cumple(valoresIniciales(l)), l.titulo).toBe(false);
      const inicio = valoresIniciales(l);
      const { mueve } = l.caso;
      expect(l.parametros.map((q) => q.clave)).toEqual(expect.arrayContaining([...(mueve ?? [])]));
      const alcanzables = combinacionesExactas(l).filter((v) =>
        Object.keys(v).every((k) => !mueve || mueve.includes(k) || v[k] === inicio[k]),
      );
      expect(alcanzables.some(cumple), l.titulo).toBe(true);
    }
  });

  it('en el recorrido guiado, cada predicción trae los datos del caso', () => {
    if (!paquete.guiado) return;
    for (const l of [...Object.values(laboratorios), ...Object.values(laboratoriosReto)]) {
      expect(l.contexto, l.titulo).toMatch(/\d/);
      expect(crudo(l.contexto ?? '')).toEqual([]);
    }
  });

  it('las predicciones de un caso caben en el laboratorio y cambian algo', () => {
    for (const l of [...Object.values(laboratorios), ...Object.values(laboratoriosReto)])
      for (const a of l.apuestas ?? []) {
        const donde = `${l.titulo}: ${a.pregunta}`;
        expect(
          a.opciones.map((o) => o.clave),
          donde,
        ).toContain(a.correcta);
        expect(new Set(a.opciones.map((o) => o.texto)).size, donde).toBe(a.opciones.length);
        expect([a.situacion, a.pregunta, a.explicacion, ...a.opciones.map((o) => o.texto)].flatMap(crudo)).toEqual([]);
        for (const [k, v] of Object.entries(a.valores))
          expect(ajustarParametro(l.parametros, { [k]: v }), donde).toEqual({ [k]: v });
        expect({ ...valoresIniciales(l), ...a.valores }, donde).not.toEqual(valoresIniciales(l));
        const d = l.dibujo?.({ ...valoresIniciales(l), ...a.valores });
        if (d) revisarDibujo(d);
      }
  });

  it('el recorrido guiado explica cada error y sus ejemplos para completar traen números', () => {
    if (!paquete.guiado) return;
    expect(paquete.base).toHaveLength(3);
    for (const b of paquete.base ?? []) expect([b.pregunta, b.siAcierta, b.siFalla].flatMap(crudo)).toEqual([]);
    for (const reto of retos)
      for (const paso of reto.pasos as readonly Paso[]) {
        const c = respuestas.retos[reto.clave]?.pasos[paso.clave];
        const donde = `${reto.clave}/${paso.clave}`;
        if (paso.tipo === 'opciones' && c?.tipo === 'opciones')
          expect(Object.keys(c.errores ?? {}).sort(), donde).toEqual(
            paso.opciones
              .map((o) => o.clave)
              .filter((o) => o !== c.correcta)
              .sort(),
          );
        if (c?.tipo === 'numero') expect(c.errores?.length, donde).toBeGreaterThan(0);
        if (paso.tipo === 'clasificar' && c?.tipo === 'clasificar')
          for (const e of paso.elementos)
            expect(Object.keys(c.errores?.[e.clave] ?? {}), donde).toHaveLength(paso.categorias.length - 1);
      }
    for (const { ejemplo, pistas } of Object.values(apoyos ?? {})) {
      expect([...(pistas ?? []), ...(ejemplo.completar ?? [])].flatMap(crudo)).toEqual([]);
      for (const paso of ejemplo.completar ?? [])
        for (const [, n] of paso.matchAll(/\{\{(.+?)\}\}/g)) expect(Number(n), paso).not.toBeNaN();
    }
  });

  it('la práctica siempre sale bien escrita, con números razonables y sin alternativas repetidas', () => {
    if (paquete.practica) expect(Object.keys(paquete.practica)).toEqual(contenido.fases.map((f) => f.clave));
    if (paquete.practicaReto) expect(Object.keys(paquete.practicaReto)).toEqual(retos.map((r) => r.clave));
    let semilla = 7;
    const azar = azarCon(() => (semilla = (semilla * 48271) % 2147483647) / 2147483647);
    for (const [fase, generadores] of Object.entries({ ...paquete.practica, ...paquete.practicaReto }))
      for (const [i, generador] of generadores.entries())
        for (let n = 0; n < 300; n++) {
          const { reto, clave: r } = crearPractica(generador, azar);
          const donde = `${fase} ${i}: ${reto.relato}`;
          const unica = {
            clave: 'x',
            titulo: 'x',
            niveles: [{ xpMinimo: 0, nombre: 'x' }],
            fases: [{ clave: 'x', etiqueta: 'x', subtitulo: 'x', retos: [reto] }],
          };
          expect(validarCertificacion(unica, { retos: { [reto.clave]: r } }), donde).toEqual([]);
          const textos: string[] = [];
          JSON.stringify([reto, r], (_, v: unknown) => {
            if (typeof v === 'string') textos.push(v);
            return v;
          });
          expect(textos.flatMap(crudo), donde).toEqual([]);
          expect(textos.join(' '), donde).not.toMatch(/--|\+-|\+\+/);
          const paso = reto.pasos[0];
          const c = r.pasos.practica;
          if (paso?.tipo === 'opciones') expect(new Set(paso.opciones.map((o) => o.texto)).size, donde).toBe(4);
          if (c?.tipo === 'numero') {
            // Los decimales se avisan en la pregunta.
            const avisa = /decimal|céntimo/.test(paso?.enunciado ?? '');
            expect((Number.isInteger(c.valor) || avisa) && c.valor > 0, donde).toBe(true);
            expect(c.guia?.length, donde).toBeGreaterThan(0);
          }
        }
  });

  it('la base de datos conoce los mismos retos', () => {
    expect(sql).toMatch(
      new RegExp(`\\('${clave}', \\d+, array\\[${retos.map((r) => `'${r.clave}'`).join(', ')}\\]\\)`),
    );
  });
});
