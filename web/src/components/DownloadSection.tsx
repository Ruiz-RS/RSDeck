import React from 'react';

const ARTIFACTS = [
  {
    platform: 'Windows 10 / 11 (x64)',
    name: 'RSDeck-1.0.0-win-x64-setup.exe',
    size: '53.1 MB',
    detail: 'Instalador oficial (incluye RSDeck.apk integrado y regla de Firewall)',
    sha256: 'd4311bdc374e80b48ea2887a629b7ce44e63a10612ad981164c877f1ca0a07cf',
    url: 'https://github.com/Ruiz-RS/RSDeck/releases/download/v1.0.0/RSDeck-1.0.0-win-x64-setup.exe',
    primary: true,
  },
  {
    platform: 'Android 5.0 – 15',
    name: 'RSDeck-1.0.0.apk',
    size: '3.89 MB',
    detail: 'Paquete com.ruiz.rsdeck firmado RSA-4096 (CN=Ruiz, OU=RSDeck Official)',
    sha256: '9c2298ac92bb9536711785553da240ab5cb89959484611b3a39e270f741115ff',
    url: 'https://github.com/Ruiz-RS/RSDeck/releases/download/v1.0.0/RSDeck-1.0.0.apk',
    primary: false,
  },
  {
    platform: 'Windows Portable (x64)',
    name: 'RSDeckAgent-1.0.0-win-x64.zip',
    size: '71.3 MB',
    detail: 'Archivo comprimido sin instalación con binario autocontenido y APK',
    sha256: '8f46ead4dfc987ab9335064a79849a2a3c57df22ff20c16e007e8208a6a04b43',
    url: 'https://github.com/Ruiz-RS/RSDeck/releases/download/v1.0.0/RSDeckAgent-1.0.0-win-x64.zip',
    primary: false,
  },
];

export function DownloadSection() {
  return (
    <section
      id="descargas"
      className="relative mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 lg:px-8"
    >
      <div className="rounded-3xl border border-purple-400/25 bg-gradient-to-b from-purple-950/20 via-[#07051A]/90 to-[#030014] p-6 shadow-[0_0_80px_-20px_rgba(147,51,234,0.3)] sm:p-10">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-white/[0.08] pb-7 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-purple-300">
              Distribución Oficial Verificada
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Descarga RSDeck v1.0.0
            </h2>
          </div>
          <a
            href="https://github.com/Ruiz-RS/RSDeck/releases/tag/v1.0.0"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-purple-300 transition-colors hover:text-purple-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            Ver notas de lanzamiento y SHA256SUMS en GitHub ↗
          </a>
        </div>

        <div className="mt-7 divide-y divide-white/[0.07]">
          {ARTIFACTS.map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between gap-4 py-5 first:pt-0 last:pb-0 lg:flex-row lg:items-center"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-sm font-semibold text-white">{item.platform}</span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-xs text-slate-300">
                    {item.size}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{item.detail}</p>
                <p className="truncate font-mono text-[11px] text-slate-500">
                  SHA-256: {item.sha256}
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href={item.url}
                  className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                    item.primary
                      ? 'bg-purple-600 text-white shadow-[0_0_22px_rgba(168,85,247,0.42)] hover:bg-purple-500'
                      : 'border border-white/20 bg-white/[0.04] text-slate-100 hover:border-white/35 hover:bg-white/[0.09]'
                  }`}
                >
                  Descargar {item.name}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-8 text-xs text-slate-400 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-200">RSDeck</span>
          <span>·</span>
          <span>Creado por Ruiz (Ruiz-RS)</span>
          <span>·</span>
          <span>Licencia MIT</span>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href="https://github.com/Ruiz-RS/RSDeck"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            GitHub
          </a>
          <a
            href="https://github.com/Ruiz-RS/RSDeck/blob/main/docs/SETUP.md"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Guía de instalación
          </a>
          <a
            href="https://github.com/Ruiz-RS/RSDeck/blob/main/SECURITY.md"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Seguridad
          </a>
          <a
            href="https://github.com/Ruiz-RS/RSDeck/blob/main/PRIVACY.md"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Privacidad
          </a>
        </div>
      </footer>
    </section>
  );
}
