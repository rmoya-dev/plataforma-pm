import { VERSION_ESQUEMA_REQUERIDA } from '@pm/engine';
import type { Session, SupabaseClient } from '@supabase/supabase-js';
import { LogOut, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { elegirApariencia, useApariencia } from './apariencia.ts';
import { cargarPerfil, darConsentimiento, elegirCarrera, misSecciones, type Perfil, type Seccion } from './datos.ts';
import { registrarUso } from './docentes.ts';
import { AvisoPrivacidad } from './pantallas/AvisoPrivacidad.tsx';
import { ElegirCarrera } from './pantallas/ElegirCarrera.tsx';
import { InicioEstudiante } from './pantallas/InicioEstudiante.tsx';
import { PanelDocente } from './pantallas/PanelDocente.tsx';
import { Portada } from './pantallas/Portada.tsx';
import { Privacidad, RUTA_PRIVACIDAD } from './pantallas/Privacidad.tsx';
import { Proyeccion } from './pantallas/Proyeccion.tsx';
import { SinMatricula } from './pantallas/SinMatricula.tsx';
import { recordarEntrada, RUTA_ENTRAR, RUTA_PROYECCION } from './relampago.ts';
import { useSesion } from './sesion.ts';
import { consultarServidor, supabase, type EstadoServidor } from './supabase.ts';

const TAMANOS = ['normal', 'grande', 'muy-grande'] as const;
type Tamano = (typeof TAMANOS)[number];
const ETIQUETA_TAMANO: Record<Tamano, string> = { normal: 'Aa', grande: 'Aa+', 'muy-grande': 'Aa++' };
const CLAVE_TAMANO = 'pm-tamano-letra';

/** El aviso se ve sin iniciar sesión y aunque el servidor no responda. */
const RUTA = window.location.pathname.replace(/\/+$/, '');
const EN_PRIVACIDAD = RUTA === RUTA_PRIVACIDAD;
/** Desde el QR o el enlace del chat: al terminar de ingresar, el estudiante entra directo a la sala. */
if (RUTA === RUTA_ENTRAR) {
  recordarEntrada();
  window.history.replaceState(null, '', '/');
}
/** Ventana aparte para proyectar; el servidor decide quién puede ver la sala. */
const SECCION_PROYECTADA = RUTA === RUTA_PROYECCION ? new URLSearchParams(window.location.search).get('seccion') : null;

function leerTamano(): Tamano {
  try {
    const v = localStorage.getItem(CLAVE_TAMANO);
    return TAMANOS.includes(v as Tamano) ? (v as Tamano) : 'normal';
  } catch {
    return 'normal';
  }
}

function TextoEstado({ estado }: { estado: EstadoServidor | null }) {
  if (!estado) return <>Consultando el servidor…</>;
  switch (estado.tipo) {
    case 'sin-configurar':
      return <>Servidor sin configurar: copia `.env.example` como `.env`.</>;
    case 'sin-conexion':
      return <>Sin conexión con el servidor.</>;
    case 'conectado':
      return estado.version === VERSION_ESQUEMA_REQUERIDA ? (
        <>Conectado · esquema v{estado.version}</>
      ) : (
        <>
          El servidor tiene el esquema v{estado.version} y esta versión necesita la v{VERSION_ESQUEMA_REQUERIDA}.
        </>
      );
  }
}

export function App() {
  const [estado, setEstado] = useState<EstadoServidor | null>(null);
  const [tamano, setTamano] = useState<Tamano>(leerTamano);
  const apariencia = useApariencia();
  const sesion = useSesion();

  useEffect(() => {
    void consultarServidor().then(setEstado);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.tamano = tamano;
    try {
      localStorage.setItem(CLAVE_TAMANO, tamano);
    } catch {
      /* almacenamiento no disponible: se usa el tamaño solo en esta visita */
    }
  }, [tamano]);

  const siguiente = () => setTamano(TAMANOS[(TAMANOS.indexOf(tamano) + 1) % TAMANOS.length] ?? 'normal');
  const ok = estado?.tipo === 'conectado' && estado.version === VERSION_ESQUEMA_REQUERIDA;
  const salir = () => void supabase?.auth.signOut();

  if (SECCION_PROYECTADA && supabase && sesion) return <Proyeccion sb={supabase} seccionId={SECCION_PROYECTADA} />;

  return (
    <div className="pagina">
      <header className="cabecera">
        <h1>
          <svg className="marca" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="8" />
            <path d="M6 24Q19 23 25 8" />
          </svg>
          Plataforma PM
        </h1>
        <div className="acciones">
          <button type="button" className="boton" onClick={siguiente} aria-label="Cambiar tamaño de letra">
            {ETIQUETA_TAMANO[tamano]}
          </button>
          <button
            type="button"
            className="boton boton-icono"
            onClick={() => elegirApariencia(apariencia === 'oscuro' ? 'claro' : 'oscuro')}
            aria-label={apariencia === 'oscuro' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          >
            {apariencia === 'oscuro' ? <Sun /> : <Moon />}
          </button>
          {sesion && (
            <button type="button" className="boton boton-salir" onClick={salir}>
              <LogOut />
              <span>Salir</span>
            </button>
          )}
        </div>
      </header>

      <main>
        {EN_PRIVACIDAD ? (
          <Privacidad />
        ) : !supabase ? null : sesion === undefined ? (
          <p className="tarjeta">Cargando…</p>
        ) : sesion === null ? (
          <Portada sb={supabase} />
        ) : (
          <ConSesion sb={supabase} sesion={sesion} onSalir={salir} />
        )}
      </main>

      <footer>
        {!EN_PRIVACIDAD && (
          <a className="enlace" href={RUTA_PRIVACIDAD}>
            Aviso de privacidad
          </a>
        )}
        <p className={`estado ${ok ? 'estado-ok' : ''}`} role="status" data-testid="estado-servidor">
          <TextoEstado estado={estado} />
        </p>
      </footer>
    </div>
  );
}

type Carga =
  { tipo: 'cargando' } | { tipo: 'error'; mensaje: string } | { tipo: 'listo'; perfil: Perfil; secciones: Seccion[] };

function ConSesion({ sb, sesion, onSalir }: { sb: SupabaseClient; sesion: Session; onSalir: () => void }) {
  const [carga, setCarga] = useState<Carga>({ tipo: 'cargando' });
  const id = sesion.user.id;

  const [version, setVersion] = useState(0);
  const recargar = () => setVersion((v) => v + 1);

  useEffect(() => {
    let vivo = true;
    Promise.all([cargarPerfil(sb, id), misSecciones(sb)]).then(
      ([perfil, secciones]) => {
        if (!vivo) return;
        setCarga(
          perfil
            ? { tipo: 'listo', perfil, secciones }
            : { tipo: 'error', mensaje: 'No encontramos tu perfil. Cierra sesión e inténtalo de nuevo.' },
        );
      },
      (e: unknown) => {
        if (vivo)
          setCarga({ tipo: 'error', mensaje: e instanceof Error ? e.message : 'No se pudo cargar tu información.' });
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, id, version]);

  const ensena = carga.tipo === 'listo' && carga.perfil.rol !== 'estudiante' && !!carga.perfil.consentimiento_en;
  useEffect(() => {
    if (ensena) void registrarUso(sb);
  }, [sb, ensena]);

  if (carga.tipo === 'cargando') return <p className="tarjeta">Cargando…</p>;
  if (carga.tipo === 'error')
    return (
      <p className="tarjeta error" role="alert">
        {carga.mensaje}
      </p>
    );

  const { perfil, secciones } = carga;

  if (!perfil.consentimiento_en) {
    return (
      <AvisoPrivacidad
        onAceptar={async () => {
          await darConsentimiento(sb, id);
          recargar();
        }}
        onSalir={onSalir}
      />
    );
  }

  if (perfil.rol === 'administrador' || perfil.rol === 'docente') {
    return <PanelDocente sb={sb} perfil={perfil} />;
  }

  if (!perfil.carrera) {
    return (
      <ElegirCarrera
        onElegir={async (c) => {
          await elegirCarrera(sb, id, c);
          recargar();
        }}
      />
    );
  }

  if (secciones.length === 0) {
    return <SinMatricula onReintentar={recargar} />;
  }

  return <InicioEstudiante sb={sb} perfil={perfil} secciones={secciones} />;
}
