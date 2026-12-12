import React from 'react';

export function EcosystemLogos() {
  return (
    <section
      id="ecosistema"
      aria-label="Plataformas e integraciones compatibles"
      className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <p className="mb-7 text-center text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
        Integración nativa con tu entorno de desarrollo y producción
      </p>

      {/* Monochrome White Responsive Partner / Ecosystem Logos Row */}
      <div className="grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-7 sm:grid-cols-4 lg:grid-cols-7">
        {/* Windows */}
        <div className="flex items-center gap-2.5 text-white opacity-70 transition-opacity duration-200 hover:opacity-100">
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden="true">
            <path d="M2 3.4L8.8 2.5V9.3H2V3.4ZM9.7 2.38L18 1.25V9.3H9.7V2.38ZM2 10.2H8.8V17L2 16.08V10.2ZM9.7 10.2H18V18.25L9.7 17.12V10.2Z" />
          </svg>
          <span className="text-sm font-semibold tracking-tight">Windows</span>
        </div>

        {/* Android */}
        <div className="flex items-center gap-2.5 text-white opacity-70 transition-opacity duration-200 hover:opacity-100">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path
              d="M7 9L5.2 6M17 9L18.8 6M4.5 15.5C4.5 11.63 7.86 8.5 12 8.5C16.14 8.5 19.5 11.63 19.5 15.5V17H4.5V15.5Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-sm font-semibold tracking-tight">Android</span>
        </div>

        {/* .NET 10 */}
        <div className="flex items-center gap-2 text-white opacity-70 transition-opacity duration-200 hover:opacity-100">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="4" stroke="currentColor" strokeWidth="1.7" />
            <circle cx="7.5" cy="15.5" r="1.3" fill="currentColor" />
            <path d="M11 16V8L16.5 16V8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-sm font-semibold tracking-tight">.NET 10</span>
        </div>

        {/* Claude Code / AI */}
        <div className="flex items-center gap-2 text-white opacity-70 transition-opacity duration-200 hover:opacity-100">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path
              d="M12 3V21M3 12H21M5.6 5.6L18.4 18.4M18.4 5.6L5.6 18.4"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-sm font-semibold tracking-tight">Claude Code</span>
        </div>

        {/* OBS Studio */}
        <div className="flex items-center gap-2 text-white opacity-70 transition-opacity duration-200 hover:opacity-100">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
            <path
              d="M12 6.5C14.5 6.5 16 8.5 15 11C14 13.5 10.5 13 9.5 15.5M16.8 14.5C15.2 16.5 12.6 17 10.5 15.2M7.3 13.5C6.8 11 8.4 8.5 11 8.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-sm font-semibold tracking-tight">OBS Studio</span>
        </div>

        {/* Home Assistant */}
        <div className="flex items-center gap-2 text-white opacity-70 transition-opacity duration-200 hover:opacity-100">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path
              d="M4 11.5L12 4.5L20 11.5V19.5H4V11.5Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path d="M12 19.5V13M12 13L9.5 10.5M12 13L14.5 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <span className="text-sm font-semibold tracking-tight">Home Assistant</span>
        </div>

        {/* Tailscale */}
        <div className="col-span-2 flex items-center gap-2 text-white opacity-70 transition-opacity duration-200 hover:opacity-100 sm:col-span-4 lg:col-span-1">
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
            <circle cx="7" cy="7" r="1.7" opacity="0.45" />
            <circle cx="12" cy="7" r="1.7" />
            <circle cx="17" cy="7" r="1.7" opacity="0.45" />
            <circle cx="7" cy="12" r="1.7" />
            <circle cx="12" cy="12" r="1.7" />
            <circle cx="17" cy="12" r="1.7" />
            <circle cx="7" cy="17" r="1.7" opacity="0.45" />
            <circle cx="12" cy="17" r="1.7" />
            <circle cx="17" cy="17" r="1.7" opacity="0.45" />
          </svg>
          <span className="text-sm font-semibold tracking-tight">Tailscale</span>
        </div>
      </div>
    </section>
  );
}
