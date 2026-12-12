import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RSDeck — Centro de Control Táctil y Telemetría para PC | por Ruiz',
  description:
    'Convierte cualquier teléfono Android en un panel táctil de baja latencia para Windows, Linux y macOS: telemetría de hardware, sesiones de IA, mezclador de audio y macros por USB o Wi-Fi cifrado.',
  authors: [{ name: 'Ruiz', url: 'https://github.com/Ruiz-RS' }],
  creator: 'Ruiz',
  openGraph: {
    title: 'RSDeck — Centro de Control Táctil para PC',
    description:
      '162 widgets, 33 plantillas, aprobaciones de agentes de IA y control multimedia en tiempo real sobre TLS fijado SHA-256. 100% local, sin nube.',
    type: 'website',
    locale: 'es_MX',
  },
};

export const viewport: Viewport = {
  themeColor: '#030014',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className="min-h-screen bg-[#030014] font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
