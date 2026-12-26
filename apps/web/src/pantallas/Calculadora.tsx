import { ANTERIOR, calcular, operacionEnTex, valorEscrito, type Tecla } from '@pm/engine';
import { Calculator, Delete, GripHorizontal, X } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { num } from '../../../../content/formato.ts';
import { pasarAlCampo } from '../campoActivo.ts';
import { Formula } from '../Formula.tsx';

/** Lo que escribe cada tecla, cómo se ve y cómo se lee en voz alta. */
const TECLAS: readonly { pone: Tecla; tex: string; nombre?: string; clase?: string }[] = [
  { pone: 'ln(', tex: '\\ln', nombre: 'Logaritmo natural', clase: 'tecla-funcion' },
  { pone: 'log(', tex: '\\log', nombre: 'Logaritmo de base 10', clase: 'tecla-funcion' },
  { pone: 'exp(', tex: 'e^{x}', nombre: 'e elevado a', clase: 'tecla-funcion' },
  { pone: '^(', tex: 'x^{y}', nombre: 'Elevado a', clase: 'tecla-funcion' },
  { pone: 'sqrt(', tex: '\\sqrt{x}', nombre: 'Raíz cuadrada', clase: 'tecla-funcion' },
  { pone: '7', tex: '7' },
  { pone: '8', tex: '8' },
  { pone: '9', tex: '9' },
  { pone: '(', tex: '(', nombre: 'Abrir paréntesis', clase: 'tecla-funcion' },
  { pone: ')', tex: ')', nombre: 'Cerrar paréntesis', clase: 'tecla-funcion' },
  { pone: '4', tex: '4' },
  { pone: '5', tex: '5' },
  { pone: '6', tex: '6' },
  { pone: '*', tex: '\\times', nombre: 'Por', clase: 'tecla-funcion' },
  { pone: '/', tex: '\\div', nombre: 'Entre', clase: 'tecla-funcion' },
  { pone: '1', tex: '1' },
  { pone: '2', tex: '2' },
  { pone: '3', tex: '3' },
  { pone: '+', tex: '+', nombre: 'Más', clase: 'tecla-funcion' },
  { pone: '-', tex: '-', nombre: 'Menos', clase: 'tecla-funcion' },
  { pone: '0', tex: '0' },
  { pone: '.', tex: '.', nombre: 'Punto decimal' },
  { pone: ANTERIOR, tex: '\\text{Resp}', nombre: 'Resultado anterior' },
];

/** El resultado con miles separados; si es enorme o diminuto, con potencia de 10. */
function enTex(valor: number): string {
  const escrito = valorEscrito(valor);
  if (escrito !== null) return num(Number(escrito), escrito.split('.')[1]?.length ?? 0);
  const [cifras = '', exponente = ''] = valor.toExponential(6).split('e');
  return `${Number(cifras)}\\times 10^{${Number(exponente)}}`;
}

/** Botón y ventana flotante. Cerrarla no borra la operación. */
export function Calculadora({
  flotante = false,
  conPasar = false,
}: {
  /** El botón queda fijo en la esquina; si no, va donde se lo ponga. */
  flotante?: boolean;
  /** Ofrece llevar el resultado al campo de respuesta. */
  conPasar?: boolean;
}) {
  const [abierta, setAbierta] = useState(false);
  const [teclas, setTeclas] = useState<readonly Tecla[]>([]);
  const [anterior, setAnterior] = useState(0);
  const [resuelta, setResuelta] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const [lugar, setLugar] = useState<{ x: number; y: number } | null>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const ventana = useRef<HTMLDivElement>(null);
  const pantalla = useRef<HTMLDivElement>(null);
  const arrastre = useRef<{ dx: number; dy: number; x: number; y: number; movio: boolean } | null>(null);

  // El foco pasa a la ventana: se cierra el teclado del celular y en la computadora ya se puede escribir.
  useEffect(() => {
    if (abierta) ventana.current?.focus({ preventScroll: true });
  }, [abierta]);
  // Una operación larga se desplaza sola para ver lo último que se escribió.
  useEffect(() => {
    if (pantalla.current) pantalla.current.scrollLeft = pantalla.current.scrollWidth;
  }, [teclas, abierta]);

  const calculo = calcular(teclas, anterior);
  const escrito = calculo.estado === 'ok' ? valorEscrito(calculo.valor) : null;

  function cambiar(nuevas: readonly Tecla[]) {
    setTeclas(nuevas);
    setResuelta(false);
    setAviso(null);
  }

  function tocar(t: Tecla) {
    if (!resuelta) return cambiar([...teclas, t]);
    // Después de «=», un signo sigue con el resultado y lo demás empieza otra operación.
    const sigue = ['+', '-', '*', '/', '^('].includes(t);
    if (calculo.estado === 'ok') setAnterior(calculo.valor);
    cambiar(sigue ? [ANTERIOR, t] : [t]);
  }

  function igual() {
    if (calculo.estado === 'error') setAviso(calculo.mensaje);
    if (calculo.estado === 'ok') setResuelta(true);
  }

  function cerrar() {
    setAbierta(false);
    boton.current?.focus({ preventScroll: true });
  }

  function pasar() {
    if (escrito === null) return;
    if (pasarAlCampo(escrito)) cerrar();
    else setAviso('Aquí no hay un campo para escribir un número.');
  }

  function escribir(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const enBoton = e.target instanceof HTMLButtonElement;
    const t = e.key === '^' ? '^(' : e.key === ',' ? '.' : e.key;
    if (e.key === 'Escape') cerrar();
    else if (e.key === 'Backspace') cambiar(teclas.slice(0, -1));
    else if (e.key === '=' || (e.key === 'Enter' && !enBoton)) igual();
    else if (/^[0-9.+\-*/()]$/.test(t) || t === '^(') tocar(t);
    else return;
    e.preventDefault();
  }

  function mover(x: number, y: number) {
    const caja = ventana.current?.getBoundingClientRect();
    if (!caja) return;
    setLugar({
      x: Math.max(0, Math.min(x, window.innerWidth - caja.width)),
      y: Math.max(0, Math.min(y, window.innerHeight - caja.height)),
    });
  }

  function empezar(e: PointerEvent<HTMLButtonElement>) {
    const caja = ventana.current?.getBoundingClientRect();
    if (!caja) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    arrastre.current = {
      dx: e.clientX - caja.left,
      dy: e.clientY - caja.top,
      x: e.clientX,
      y: e.clientY,
      movio: false,
    };
  }

  function arrastrar(e: PointerEvent<HTMLButtonElement>) {
    const a = arrastre.current;
    if (!a || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    // Un dedo nunca queda quieto del todo: hasta 5 píxeles es un toque.
    if (!a.movio && Math.hypot(e.clientX - a.x, e.clientY - a.y) < 5) return;
    a.movio = true;
    mover(e.clientX - a.dx, e.clientY - a.dy);
  }

  /** Sin arrastrar: un toque la lleva arriba o la devuelve abajo. */
  function alternar() {
    if (arrastre.current?.movio) {
      arrastre.current = null;
      return;
    }
    const caja = ventana.current?.getBoundingClientRect();
    if (!caja) return;
    if (caja.top > window.innerHeight - caja.bottom) mover(caja.left, 8);
    else setLugar(null);
  }

  function moverConFlechas(e: KeyboardEvent) {
    const paso = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key];
    const caja = ventana.current?.getBoundingClientRect();
    if (!paso || !caja) return;
    e.preventDefault();
    mover(caja.left + (paso[0] ?? 0), caja.top + (paso[1] ?? 0));
  }

  return (
    <>
      <button
        ref={boton}
        type="button"
        className={`boton boton-icono ${flotante ? 'calculadora-abrir' : ''}`}
        aria-label="Calculadora"
        aria-expanded={abierta}
        onClick={() => setAbierta((a) => !a)}
      >
        <Calculator />
      </button>
      {abierta && (
        <div
          ref={ventana}
          className="calculadora"
          role="dialog"
          aria-label="Calculadora"
          tabIndex={-1}
          style={lugar ? { left: lugar.x, top: lugar.y, right: 'auto', bottom: 'auto' } : undefined}
          onKeyDown={escribir}
        >
          <div className="calculadora-barra">
            <button
              type="button"
              className="calculadora-asa"
              aria-label="Mover la calculadora"
              onPointerDown={empezar}
              onPointerMove={arrastrar}
              onClick={alternar}
              onKeyDown={moverConFlechas}
            >
              <GripHorizontal /> Calculadora
            </button>
            <button type="button" className="boton boton-icono" aria-label="Cerrar la calculadora" onClick={cerrar}>
              <X />
            </button>
          </div>
          <div className="calculadora-pantalla">
            <div ref={pantalla} className="calculadora-operacion" data-testid="operacion">
              {teclas.length > 0 ? (
                <Formula tex={operacionEnTex(teclas)} />
              ) : (
                <span className="nota">Escribe tu operación</span>
              )}
            </div>
            <div
              className={`calculadora-resultado ${resuelta ? 'calculadora-final' : ''}`}
              data-testid="resultado"
              aria-live={resuelta ? 'polite' : 'off'}
            >
              {calculo.estado === 'ok' && <Formula tex={`=${enTex(calculo.valor)}`} />}
            </div>
          </div>
          {aviso && (
            <p className="error" role="alert">
              {aviso}
            </p>
          )}
          {/* Sin quitar el foco de la ventana: así «Enter» sigue siendo «=» aunque se use también el mouse. */}
          <div className="calculadora-teclas" onMouseDown={(e) => e.preventDefault()}>
            {TECLAS.map((t) => (
              <button
                key={t.pone}
                type="button"
                className={`boton ${t.clase ?? ''}`}
                aria-label={t.nombre ?? t.pone}
                onClick={() => tocar(t.pone)}
              >
                <Formula tex={t.tex} />
              </button>
            ))}
            <button
              type="button"
              className="boton tecla-funcion"
              aria-label="Borrar lo último"
              onClick={() => cambiar(teclas.slice(0, -1))}
            >
              <Delete />
            </button>
            <button type="button" className="boton boton-principal" aria-label="Igual" onClick={igual}>
              <Formula tex="=" />
            </button>
          </div>
          <div className="calculadora-pie">
            <button type="button" className="boton" disabled={teclas.length === 0} onClick={() => cambiar([])}>
              Limpiar
            </button>
            {conPasar && (
              <button type="button" className="boton boton-principal" disabled={escrito === null} onClick={pasar}>
                Pasar a mi respuesta
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
