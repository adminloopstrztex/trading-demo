import Logo from '../components/Logo';

// Página de mantenimiento a pantalla completa. Se muestra en lugar de toda la
// app cuando MAINTENANCE está activo (ver App.tsx).
export default function Maintenance() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0A0B0D] text-[#F2F3F5]">
      {/* glow de marca */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#16C784]/10 blur-[130px]"
      />
      <div className="relative mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
        <Logo size={44} />

        <span className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#262A33] bg-[#101216] px-3 py-1 text-xs font-medium text-[#B8BFCC]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#16C784] strx-pulse" />
          En mantenimiento
        </span>

        <h1 className="mt-6 text-[clamp(1.9rem,5vw,3rem)] font-semibold leading-tight tracking-[-0.02em]" style={{ textWrap: 'balance' }}>
          Estamos mejorando Stratex
        </h1>

        <p className="mt-4 max-w-md text-[16px] leading-relaxed text-[#B8BFCC]">
          Estamos haciendo algunas mejoras en la plataforma. Volvemos muy pronto —
          gracias por tu paciencia.
        </p>

        <div className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-[#5B6472]">
          Stratex · volvemos pronto
        </div>
      </div>
    </div>
  );
}
