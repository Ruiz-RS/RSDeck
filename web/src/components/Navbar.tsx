'use client';

import React, { useState } from 'react';

const NAV_LINKS = [
  { label: 'Consola', href: '#consola' },
  { label: 'Arquitectura', href: '#arquitectura' },
  { label: 'Seguridad TLS', href: '#seguridad' },
  { label: 'Ecosistema', href: '#ecosistema' },
  { label: 'Descargas', href: '#descargas' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#030014]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Bespoke Network/Node Deck SVG + Clean Typographic Logo */}
        <a
          href="#"
          className="group inline-flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030014]"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/35 bg-gradient-to-br from-purple-600/25 via-indigo-600/15 to-blue-900/30 shadow-[0_0_20px_rgba(147,51,234,0.28)] transition-transform duration-300 group-hover:scale-105">
            <svg
              viewBox="0 0 28 28"
              fill="none"
              className="h-5 w-5 text-purple-200"
              aria-hidden="true"
            >
              {/* Minimalist connected control-node topology */}
              <rect
                x="3.5"
                y="4.5"
                width="8.5"
                height="8.5"
                rx="2.2"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <rect
                x="16"
                y="4.5"
                width="8.5"
                height="8.5"
                rx="2.2"
                stroke="#A855F7"
                strokeWidth="1.6"
              />
              <rect
                x="3.5"
                y="15.5"
                width="8.5"
                height="8.5"
                rx="2.2"
                stroke="#60A5FA"
                strokeWidth="1.6"
              />
              <circle cx="20.25" cy="19.75" r="3.6" fill="#A855F7" fillOpacity="0.28" stroke="#C084FC" strokeWidth="1.6" />
              <path
                d="M12 8.75H16M7.75 13V15.5M12 19.75H16.65"
                stroke="currentColor"
                strokeOpacity="0.65"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="flex items-baseline gap-2">
            <span className="text-lg font-semibold tracking-tight text-white">
              RSDeck
            </span>
            <span className="hidden rounded-full border border-purple-400/25 bg-purple-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-purple-300 sm:inline-block">
              v1.0
            </span>
          </span>
        </a>

        {/* Center: Balanced Primary Navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-1 py-1 text-sm font-medium text-slate-300/90 transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Highlighted Polished CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Ruiz-RS/RSDeck"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 sm:inline-flex"
          >
            GitHub
          </a>
          <a
            href="#descargas"
            className="inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-gradient-to-r from-purple-600/25 to-blue-600/25 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-[0_0_20px_rgba(168,85,247,0.25)] transition-all duration-200 hover:border-purple-300/70 hover:from-purple-600/40 hover:to-blue-600/35 hover:shadow-[0_0_26px_rgba(168,85,247,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 sm:text-sm"
          >
            <span>Descargar v1.0.0</span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="h-3.5 w-3.5 text-purple-200"
              aria-hidden="true"
            >
              <path
                d="M3.5 8H12.5M12.5 8L8.75 4.25M12.5 8L8.75 11.75"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 md:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              {mobileOpen ? (
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegación móvil"
          className="border-t border-white/10 bg-[#05050A]/95 px-4 py-4 backdrop-blur-2xl md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://github.com/Ruiz-RS/RSDeck"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-purple-300 transition-colors hover:bg-white/[0.06]"
            >
              Repositorio en GitHub ↗
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
