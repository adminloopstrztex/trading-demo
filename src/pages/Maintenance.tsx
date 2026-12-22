import { useEffect, useState } from 'react';
import Logo from '../components/Logo';

// ---- Ventana de la "descarga" ----------------------------------------------
// El porcentaje avanza solo con el tiempo real: ~1% ahora → 100% el viernes.
// Ajusta estas fechas para cambiar inicio/fin (hora local del visitante).
const START = new Date(2026, 11, 21, 17, 30, 0).getTime(); // lun 21 dic, 5:30 p.m.
const END = new Date(2026, 11, 25, 18, 0, 0).getTime(); //   vie 25 dic, 6:00 p.m.
const TOTAL_GB = 128; // "tamaño" total simulado de la descarga

const STEPS = [
  'Sincronizando datos del mercado…',
  'Descargando históricos de precios…',
  'Cargando libros de órdenes…',
  'Indexando instrumentos…',
  'Optimizando la plataforma…',
];

export default function Maintenance() {
  const [now, setNow] = useState(() => Date.now());
  const [speed, setSpeed] = useState(12.4);

  useEffect(() => {
    // 150ms: suficientemente rápido para ver correr los últimos decimales.
    const tick = setInterval(() => setNow(Date.now()), 150);
    // velocidad "en vivo" (solo cosmética)
    const spd = setInterval(() => setSpeed(7 + Math.random() * 9), 700);
    return () => {
      clearInterval(tick);
      clearInterval(spd);
    };
  }, []);

  const raw = (now - START) / (END - START);
  const pct = Math.min(1, Math.max(0.01, raw)); // mínimo 1%
  const pctNum = pct * 100;
  const done = pct >= 1;

  // El % se parte en una cabecera estable (1 decimal) + una cola de decimales
  // finos que avanza en tiempo real → se ve subir cada momento.
  const full = pctNum.toFixed(4); // p. ej. "1.0423"
  const dot = full.indexOf('.');
  const head = full.slice(0, dot + 2); // "1.0"
  const tail = full.slice(dot + 2); //    "423"

  const loadedGb = (pct * TOTAL_GB).toFixed(2);
  const step = done ? '¡Listo! Finalizando…' : STEPS[Math.floor(now / 3200) % STEPS.length];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0A0B0D] text-[#F2F3F5]">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#16C784]/10 blur-[130px]"
      />
      <div className="relative mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
        <Logo size={44} />

        <span className="mt-9 inline-flex items-center gap-2 rounded-full border border-[#262A33] bg-[#101216] px-3 py-1 text-xs font-medium text-[#B8BFCC]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#16C784] strx-pulse" />
          Preparando la plataforma
        </span>

        <h1
          className="mt-6 text-[clamp(1.6rem,4.5vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em]"
          style={{ textWrap: 'balance' }}
        >
          Estamos cargando Stratex
        </h1>

        {/* Porcentaje grande: cabecera estable + cola de decimales que corre */}
        <div
          className="mt-8 flex items-baseline justify-center font-mono font-semibold leading-none tracking-tight text-[#16C784] tabular-nums"
          style={{ textShadow: '0 0 60px rgba(22,199,132,0.3)' }}
        >
          <span style={{ fontSize: 'clamp(3rem, 11vw, 6rem)' }}>{head}</span>
          <span className="text-[#16C784]/70" style={{ fontSize: 'clamp(1.4rem, 5vw, 2.6rem)' }}>
            {tail}
          </span>
          <span className="ml-0.5 text-[#8FE9C4]" style={{ fontSize: 'clamp(1.4rem, 5vw, 2.6rem)' }}>
            %
          </span>
        </div>

        {/* Barra de progreso con brillo recorriéndola */}
        <div className="mt-6 w-full max-w-md">
          <div className="relative h-2.5 overflow-hidden rounded-full border border-[#1E2128] bg-[#101216]">
            <div
              className="h-full rounded-full bg-[#16C784] transition-[width] duration-700 ease-out"
              style={{ width: `${pctNum}%`, boxShadow: '0 0 16px rgba(22,199,132,0.5)' }}
            />
            {!done && (
              <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="strx-shimmer h-full w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              </div>
            )}
          </div>
          <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[#8B92A0] tabular-nums">
            <span>
              {loadedGb} / {TOTAL_GB} GB
            </span>
            <span className="text-[#16C784]">{done ? '' : `↓ ${speed.toFixed(1)} MB/s`}</span>
          </div>
        </div>

        {/* Estado + ETA */}
        <p className="mt-6 font-mono text-xs text-[#5B6472]">{step}</p>
        <p className="mt-1.5 text-sm text-[#B8BFCC]">
          La descarga finaliza el <span className="font-medium text-[#F2F3F5]">viernes</span>. Vuelve pronto.
        </p>
      </div>
    </div>
  );
}
