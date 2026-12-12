'use client';

import React, { useState } from 'react';

type TabId = 'telemetria' | 'ia' | 'audio' | 'seguridad';

const TABS: { id: TabId; label: string; badge: string }[] = [
  { id: 'telemetria', label: 'Telemetría & GPU', badge: '1 Hz' },
  { id: 'ia', label: 'Sesiones de IA', badge: '3 activas' },
  { id: 'audio', label: 'Control Deck & OBS', badge: 'CoreAudio' },
  { id: 'seguridad', label: 'Enlace TLS & Red', badge: 'SHA-256' },
];

export function InteractiveDeckPreview() {
  const [activeTab, setActiveTab] = useState<TabId>('telemetria');
  const [micMuted, setMicMuted] = useState(false);
  const [activeScene, setActiveScene] = useState<'Codigo' | 'Camara' | 'Pausa'>('Codigo');
  const [approvalState, setApprovalState] = useState<'pending' | 'approved' | 'denied'>('pending');

  return (
    <section
      id="consola"
      aria-label="Vista interactiva de la consola RSDeck"
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 lg:px-8"
    >
      {/* Mode Selector Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
        {TABS.map((tab) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 sm:text-sm ${
                selected
                  ? 'border-purple-400/50 bg-purple-600/20 text-white shadow-[0_0_20px_rgba(168,85,247,0.28)]'
                  : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                  selected ? 'bg-purple-400/25 text-purple-200' : 'bg-white/[0.05] text-slate-400'
                }`}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Hardware Bezel Mockup framing the 12x6 Android Panel */}
      <div className="relative mx-auto rounded-[28px] border border-purple-400/25 bg-gradient-to-b from-[#0C0A1D]/95 to-[#05050A]/95 p-3 shadow-[0_25px_90px_-15px_rgba(147,51,234,0.32),0_0_1px_1px_rgba(255,255,255,0.06)] backdrop-blur-xl sm:p-5">
        {/* Top Hardware Status Strip */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] px-2 pb-3 font-mono text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span className="font-semibold text-slate-200">RUIZ-PC</span>
            <span className="text-white/20">·</span>
            <span className="text-purple-300">Wi-Fi TLS :8766</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Cuadrícula 12 × 6</span>
            <span className="hidden sm:inline text-slate-500">com.ruiz.rsdeck</span>
          </div>
        </div>

        {/* Dynamic Panel Content */}
        {activeTab === 'telemetria' && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">CPU Paquete</span>
                <span className="font-mono text-xs text-purple-300">4.85 GHz</span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-3xl font-semibold tracking-tight text-white">34%</span>
                <span className="font-mono text-xs text-slate-400">58 °C · 62 W</span>
              </div>
              <div className="mt-4 flex h-9 items-end gap-1">
                {[28, 35, 31, 48, 42, 30, 26, 39, 44, 36, 32, 34].map((v, idx) => (
                  <span
                    key={idx}
                    style={{ height: `${v * 1.8}%` }}
                    className="flex-1 rounded-sm bg-gradient-to-t from-purple-600/40 to-purple-400"
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">GPU Dedicada</span>
                <span className="font-mono text-xs text-blue-300">VRAM 6.4 / 12 GB</span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-3xl font-semibold tracking-tight text-white">71%</span>
                <span className="font-mono text-xs text-slate-400">64 °C · 178 W</span>
              </div>
              <div className="mt-4 flex h-9 items-end gap-1">
                {[52, 58, 61, 65, 70, 68, 74, 72, 69, 75, 73, 71].map((v, idx) => (
                  <span
                    key={idx}
                    style={{ height: `${v}%` }}
                    className="flex-1 rounded-sm bg-gradient-to-t from-blue-700/40 to-blue-400"
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">Memoria & NVMe</span>
                <span className="font-mono text-xs text-slate-400">DDR5</span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-3xl font-semibold tracking-tight text-white">18.2 GB</span>
                <span className="font-mono text-xs text-slate-400">de 32 GB</span>
              </div>
              <div className="mt-5 space-y-2">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[57%] rounded-full bg-gradient-to-r from-purple-500 to-blue-400" />
                </div>
                <div className="flex justify-between font-mono text-[11px] text-slate-400">
                  <span>C:\ Sistema 61%</span>
                  <span>D:\ Datos 44%</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">Tráfico Ethernet</span>
                <span className="font-mono text-xs text-emerald-400">9 ms RTT</span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-3xl font-semibold tracking-tight text-white">412 Mbps</span>
                <span className="font-mono text-xs text-slate-400">↑ 38 Mbps</span>
              </div>
              <div className="mt-5 flex items-center justify-between rounded-xl border border-white/[0.06] bg-black/30 px-3 py-2 font-mono text-xs">
                <span className="text-slate-400">192.168.1.105</span>
                <span className="text-emerald-400">Firewall OK</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ia' && (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            <div className="rounded-2xl border border-purple-400/30 bg-purple-950/20 p-4 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-purple-200">
                    Solicitud de permiso en vivo · Claude Code
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-400">~/RSDeck/agent/RSDeck.Agent</span>
              </div>
              <pre className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-3 font-mono text-xs text-slate-200">
                dotnet test agent/RSDeck.Agent.Tests -c Release
              </pre>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-400">
                  {approvalState === 'pending' && 'Responde desde el teléfono sin tocar el teclado:'}
                  {approvalState === 'approved' && 'Ejecución autorizada desde RSDeck Android.'}
                  {approvalState === 'denied' && 'Ejecución denegada desde RSDeck Android.'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setApprovalState('denied')}
                    className="rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-red-500/20 hover:border-red-400/40"
                  >
                    Denegar
                  </button>
                  <button
                    type="button"
                    onClick={() => setApprovalState('approved')}
                    className="rounded-lg bg-purple-600 px-4 py-1.5 text-xs font-semibold text-white shadow-[0_0_16px_rgba(168,85,247,0.4)] transition hover:bg-purple-500"
                  >
                    Permitir ejecución
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Cuotas y Sesiones Activas
              </div>
              {[
                { name: 'Antigravity · Orchestrator', pct: '22%', state: 'En ejecución' },
                { name: 'Claude Code · ventana 5h', pct: '41%', state: 'Reinicia en 2h 14m' },
                { name: 'Codex CLI · WSL2', pct: '15%', state: 'En espera' },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-black/30 px-3 py-2"
                >
                  <div>
                    <div className="text-xs font-medium text-white">{item.name}</div>
                    <div className="text-[11px] text-slate-400">{item.state}</div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-purple-300">{item.pct}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'audio' && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Micrófono del Sistema
              </span>
              <button
                type="button"
                onClick={() => setMicMuted((m) => !m)}
                className={`mt-3 flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                  micMuted
                    ? 'border-red-400/40 bg-red-500/15 text-red-200'
                    : 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                }`}
              >
                <span className="text-sm font-semibold">
                  {micMuted ? 'Micrófono Silenciado' : 'Micrófono Activo'}
                </span>
                <span className="font-mono text-xs">{micMuted ? 'MUTE' : '-12 dB'}</span>
              </button>
              <p className="mt-2.5 text-xs text-slate-400">
                Toca para alternar el estado real de CoreAudio en Windows.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Escenas OBS Studio
              </span>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {(['Codigo', 'Camara', 'Pausa'] as const).map((scene) => (
                  <button
                    key={scene}
                    type="button"
                    onClick={() => setActiveScene(scene)}
                    className={`rounded-xl border py-3 text-xs font-semibold transition ${
                      activeScene === scene
                        ? 'border-purple-400/60 bg-purple-600/25 text-white shadow-[0_0_16px_rgba(168,85,247,0.3)]'
                        : 'border-white/10 bg-black/30 text-slate-400 hover:text-white'
                    }`}
                  >
                    {scene}
                  </button>
                ))}
              </div>
              <p className="mt-2.5 text-xs text-slate-400">
                Escena en aire: <span className="text-purple-300">{activeScene}</span> · 60 fps
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Mezclador por Aplicación
              </span>
              <div className="mt-3 space-y-2.5">
                {[
                  { app: 'Spotify', vol: '78%' },
                  { app: 'Discord', vol: '95%' },
                  { app: 'Navegador', vol: '50%' },
                ].map((ch) => (
                  <div key={ch.app} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-200">{ch.app}</span>
                      <span className="font-mono text-slate-400">{ch.vol}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10">
                      <div
                        style={{ width: ch.vol }}
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'seguridad' && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="font-mono text-xs uppercase tracking-wider text-purple-300">
                01 · Pinning SHA-256
              </div>
              <p className="mt-2 text-sm font-medium text-white">
                Certificado TLS fijado extremo a extremo
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                La app Android rechaza cualquier conexión cuya huella ECDSA P-256 no coincida bit a
                bit con tu ordenador emparejado.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="font-mono text-xs uppercase tracking-wider text-blue-300">
                02 · rsdeck://pair Offline
              </div>
              <p className="mt-2 text-sm font-medium text-white">
                Vinculación QR sin servidores externos
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Código efímero de un solo uso intercambiado directamente en tu red local, más
                redescubrimiento automático ante cambios de IP por DHCP.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                03 · Aislamiento de Secretos
              </div>
              <p className="mt-2 text-sm font-medium text-white">
                IDs en lugar de comandos arbitrarios
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Tus llaves, tokens y rutas locales jamás salen de tu PC; el teléfono envía solo el
                identificador de un widget activo.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
