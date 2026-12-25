import { useEffect, useState } from 'react';
import Logo from '../components/Logo';

// ---- Línea de tiempo de la "carga" -----------------------------------------
// loading : START → ERROR_AT   (sube de ~1% a ~99%)
// error   : ERROR_AT → END     (se "rompe": error que están solucionando)
// done    : END en adelante    (100% completado)
// Reinicio: arranca "ahora" (lun 9:54 p.m.) en ~1% y se retrasa a la próxima semana.
const START = new Date(2026, 11, 25, 18, 30, 0).getTime(); //  inicio (lun 9:54 p.m.)
const ERROR_AT = new Date(2027, 0, 1, 18, 0, 0).getTime(); //  vie próx., 6:00 p.m.
const END = new Date(2027, 0, 1, 23, 0, 0).getTime(); //       vie próx., 11:00 p.m.
const STARTED_LABEL = 'lun · 9:54 p.m.';
const TOTAL_GB = 128;

const STEPS = [
  'Compilando la terminal de trading…',
  'Sincronizando feeds de mercado por WebSocket…',
  'Migrando la base de datos a PostgreSQL…',
  'Desplegando la API en el nuevo servidor…',
  'Cargando libros de órdenes y velas históricas…',
  'Optimizando el motor de ejecución de órdenes…',
  'Configurando WAF, SSL y rate limiting…',
  'Indexando instrumentos: cripto, acciones y forex…',
  'Calibrando los gráficos en tiempo real…',
  'Verificando la integridad de los datos de mercado…',
];

export default function Maintenance() {
  const [now, setNow] = useState(() => Date.now());
  const [speed, setSpeed] = useState(12.4);

  useEffect(() => {
    const tick = setInterval(() => setNow(Date.now()), 150);
    const spd = setInterval(() => setSpeed(7 + Math.random() * 9), 700);
    return () => {
      clearInterval(tick);
      clearInterval(spd);
    };
  }, []);

  const phase = now >= END ? 'done' : now >= ERROR_AT ? 'error' : 'loading';

  // Porcentaje: sube de 1% a 99% entre START y ERROR_AT; 99% congelado en error; 100% al terminar.
  let pctNum: number;
  if (phase === 'loading') {
    const frac = Math.min(1, Math.max(0, (now - START) / (ERROR_AT - START)));
    pctNum = (0.01 + frac * 0.98) * 100;
  } else if (phase === 'error') {
    pctNum = 99;
  } else {
    pctNum = 100;
  }

  const full = pctNum.toFixed(4);
  const dot = full.indexOf('.');
  const head = full.slice(0, dot + 2);
  const tail = full.slice(dot + 2);
  const loadedGb = ((pctNum / 100) * TOTAL_GB).toFixed(2);
  const step = STEPS[Math.floor(now / 3200) % STEPS.length];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0A0B0D] text-[#F2F3F5]">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full blur-[130px]"
        style={{ background: phase === 'error' ? 'rgba(232,179,57,0.10)' : 'rgba(22,199,132,0.10)' }}
      />
      <div className="relative mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
        <Logo size={44} />

        {/* Pill de estado */}
        {phase === 'loading' && (
          <span className="mt-9 inline-flex items-center gap-2 rounded-full border border-[#262A33] bg-[#101216] px-3 py-1 text-xs font-medium text-[#B8BFCC]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16C784] strx-pulse" />
            Preparando la plataforma
          </span>
        )}
        {phase === 'error' && (
          <span className="mt-9 inline-flex items-center gap-2 rounded-full border border-[#E8B339]/30 bg-[#E8B339]/10 px-3 py-1 text-xs font-medium text-[#E8B339]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E8B339] strx-pulse" />
            Error de sincronización
          </span>
        )}
        {phase === 'done' && (
          <span className="mt-9 inline-flex items-center gap-2 rounded-full border border-[#16C784]/30 bg-[#16C784]/10 px-3 py-1 text-xs font-medium text-[#16C784]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16C784]" />
            Completado
          </span>
        )}

        <h1
          className="mt-6 text-[clamp(1.6rem,4.5vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em]"
          style={{ textWrap: 'balance' }}
        >
          {phase === 'done' ? 'Stratex está lista' : 'Estamos cargando Stratex'}
        </h1>

        {/* Porcentaje grande */}
        <div
          className="mt-8 flex items-baseline justify-center font-mono font-semibold leading-none tracking-tight tabular-nums"
          style={{
            color: phase === 'error' ? '#E8B339' : '#16C784',
            textShadow: phase === 'error' ? '0 0 60px rgba(232,179,57,0.25)' : '0 0 60px rgba(22,199,132,0.3)',
          }}
        >
          <span style={{ fontSize: 'clamp(3rem, 11vw, 6rem)' }}>{head}</span>
          <span style={{ fontSize: 'clamp(1.4rem, 5vw, 2.6rem)', opacity: 0.7 }}>{tail}</span>
          <span className="ml-0.5" style={{ fontSize: 'clamp(1.4rem, 5vw, 2.6rem)', opacity: 0.85 }}>
            %
          </span>
        </div>

        {/* Barra de progreso */}
        <div className="mt-6 w-full max-w-md">
          <div className="relative h-2.5 overflow-hidden rounded-full border border-[#1E2128] bg-[#101216]">
            <div
              className="h-full rounded-full transition-[width,background-color] duration-700 ease-out"
              style={{
                width: `${pctNum}%`,
                background: phase === 'error' ? '#E8B339' : '#16C784',
                boxShadow: phase === 'error' ? '0 0 16px rgba(232,179,57,0.5)' : '0 0 16px rgba(22,199,132,0.5)',
              }}
            />
            {phase === 'loading' && (
              <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="strx-shimmer h-full w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              </div>
            )}
          </div>
          {phase !== 'done' && (
            <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[#8B92A0] tabular-nums">
              <span>
                {loadedGb} / {TOTAL_GB} GB
              </span>
              <span style={{ color: phase === 'error' ? '#E8B339' : '#16C784' }}>
                {phase === 'error' ? 'reintentando…' : `↓ ${speed.toFixed(1)} MB/s`}
              </span>
            </div>
          )}
        </div>

        {/* Mensajes por estado */}
        {phase === 'loading' && (
          <>
            <p className="mt-6 font-mono text-xs text-[#5B6472]">{step}</p>
            <p className="mt-1.5 text-sm text-[#B8BFCC]">
              La descarga finaliza el <span className="font-medium text-[#F2F3F5]">viernes</span>. Vuelve pronto.
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.15em] text-[#5B6472]">
              Iniciado: {STARTED_LABEL}
            </p>
          </>
        )}
        {phase === 'error' && (
          <>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#E8B339]">
              Se produjo un error al finalizar la carga de datos. Nuestro equipo ya está solucionándolo.
            </p>
            <p className="mt-1.5 text-sm text-[#B8BFCC]">
              Reintentando automáticamente… Volvemos esta misma noche.
            </p>
          </>
        )}
        {phase === 'done' && (
          <>
            <p className="mt-6 text-[15px] leading-relaxed text-[#B8BFCC]">
              Carga completa. Gracias por tu paciencia — ya puedes operar.
            </p>
            <div className="mt-8">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  window.location.reload();
                }}
                className="inline-flex rounded-xl bg-[#16C784] px-6 py-3 text-sm font-semibold text-[#0A0B0D] transition hover:bg-[#13B374]"
              >
                Entrar a Stratex
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
