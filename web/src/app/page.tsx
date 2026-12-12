import React from 'react';
import { SpaceBackdrop } from '@/components/SpaceBackdrop';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { EcosystemLogos } from '@/components/EcosystemLogos';
import { InteractiveDeckPreview } from '@/components/InteractiveDeckPreview';
import { ArchitectureSection } from '@/components/ArchitectureSection';
import { DownloadSection } from '@/components/DownloadSection';

export default function HomePage() {
  return (
    <div className="relative min-h-screen selection:bg-purple-500/30 selection:text-white">
      <SpaceBackdrop />
      <Navbar />
      <main>
        <HeroSection />
        <EcosystemLogos />
        <InteractiveDeckPreview />
        <ArchitectureSection />
        <DownloadSection />
      </main>
    </div>
  );
}
