import React from 'react';

const PILLARS = [
  {
    tag: 'RENDIMIENTO NATIVO',
    title: 'Agente .NET 10 + Arranque WebView Instantáneo',
    description:
      'Binario único autocontenido en la bandeja de Windows sin consumo ocioso de GPU. En Android, el motor de carga diferida de paquetes de idioma reduce más del 93% el parseo inicial de JavaScript, volando incluso en teléfonos antiguos desde Android 5.0.',
    metric: '< 215 KB JSON en arranque',
  },
  {
    tag: 'CONECTIVIDAD HÍBRIDA',
    title: 'Autorreparación de Firewall y Conmutación USB ↔ Wi-Fi',
    description:
      'Inspector integrado de políticas de Windows Defender Firewall con autorización UAC en un clic cuando las notificaciones silenciosas bloquean el puerto 8766. Al desconectar el cable USB, el panel conmuta a Wi-Fi o Tailscale sin perder un solo cuadro.',
    metric: 'Conmutación transparente 0-config',
  },
  {
    tag: 'SEGURIDAD CRIPTOGRÁFICA',
    title: 'TLS ECDSA P-256 Fijado y Supervivencia OEM',
    description:
      'Comparación de llaves en tiempo constante, proveedor USB protegido por permiso DUMP del sistema y bloqueo Wi-Fi de baja latencia con acceso directo a la gestión de energía de Huawei EMUI, Xiaomi MIUI, ColorOS y Samsung.',
    metric: '0 telemetría · 0 nube',
  },
];

export function ArchitectureSection() {
  return (
    <section
      id="arquitectura"
      className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
          Ingeniería de sistemas
        </span>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Diseñado para operar todo el día con latencia imperceptible
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
          Cada capa entre <code className="font-mono text-purple-300">RSDeckAgent.exe</code> y{' '}
          <code className="font-mono text-blue-300">com.ruiz.rsdeck</code> prioriza seguridad local
          verificable y consumo mínimo de memoria.
        </p>
      </div>

      <div id="seguridad" className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PILLARS.map((item) => (
          <article
            key={item.tag}
            className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.035] to-transparent p-7 transition-colors duration-300 hover:border-purple-400/35"
          >
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-purple-300">
                {item.tag}
              </span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
            <div className="mt-6 border-t border-white/[0.06] pt-4 font-mono text-xs text-slate-300">
              {item.metric}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
