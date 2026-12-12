import React from 'react';

const WIN_INSTALLER_URL =
  'https://github.com/Ruiz-RS/RSDeck/releases/download/v1.0.0/RSDeck-1.0.0-win-x64-setup.exe';
const ANDROID_APK_URL =
  'https://github.com/Ruiz-RS/RSDeck/releases/download/v1.0.0/RSDeck-1.0.0.apk';

export function HeroSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 pb-12 pt-16 text-center sm:px-6 sm:pt-24 lg:px-8 lg:pt-28">
      {/* Subtle release status pill */}
      <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-purple-400/25 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-400" />
        </span>
        <span className="text-xs font-medium tracking-wide text-slate-200">
          RSDeck 1.0.0 Oficial · Creado por{' '}
          <span className="font-semibold text-purple-300">Ruiz</span> · 100% Local
        </span>
      </div>

      {/* High-Impact Gradient Display Headline */}
      <h1 className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl lg:leading-[1.06]">
        <span className="block text-white">Tu teléfono Android como</span>
        <span className="mt-1 block bg-gradient-to-r from-purple-300 via-purple-400 to-blue-400 bg-clip-text pb-2 text-transparent">
          consola táctil para tu PC
        </span>
      </h1>

      {/* Controlled Concise Subtitle */}
      <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
        Telemetría de hardware cada segundo, control de sesiones de IA, mezclador de
        audio por aplicación y macros de respuesta inmediata sobre USB o Wi-Fi con TLS
        fijado SHA-256. Sin cuentas, sin latencia en la nube y sin límites.
      </p>

      {/* Dual Aligned CTAs (Primary Neon Purple Glow + Secondary Translucent Contour) */}
      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a
          href={WIN_INSTALLER_URL}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-purple-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(168,85,247,0.45)] transition-all duration-200 hover:bg-purple-500 hover:shadow-[0_0_36px_rgba(168,85,247,0.68)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030014] sm:w-auto"
        >
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M2.5 3.75L9.25 2.82V9.4H2.5V3.75ZM10.15 2.7L17.5 1.68V9.4H10.15V2.7ZM2.5 10.3H9.25V16.92L2.5 15.98V10.3ZM10.15 10.3H17.5V18.02L10.15 17.02V10.3Z" />
          </svg>
          <span>Descargar para Windows (.exe)</span>
        </a>

        <a
          href={ANDROID_APK_URL}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-all duration-200 hover:border-white/35 hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030014] sm:w-auto"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4 text-purple-300"
            aria-hidden="true"
          >
            <path
              d="M7.5 8.5L5.75 5.5M16.5 8.5L18.25 5.5M4.5 14.5C4.5 10.634 7.85786 7.5 12 7.5C16.1421 7.5 19.5 10.634 19.5 14.5V16.5H4.5V14.5Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="9.25" cy="12.25" r="0.9" fill="currentColor" />
            <circle cx="14.75" cy="12.25" r="0.9" fill="currentColor" />
          </svg>
          <span>Obtener APK Android</span>
        </a>
      </div>

      {/* Technical Proof Metrics Strip */}
      <div className="mx-auto mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 font-mono text-xs text-slate-400">
        <span>162 Widgets Modulares</span>
        <span className="hidden text-white/20 sm:inline">•</span>
        <span>33 Plantillas 12×6</span>
        <span className="hidden text-white/20 sm:inline">•</span>
        <span>Windows 10/11 · Android 5.0+</span>
        <span className="hidden text-white/20 sm:inline">•</span>
        <span>Licencia MIT</span>
      </div>
    </section>
  );
}
