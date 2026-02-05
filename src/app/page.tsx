'use client';

import { useEffect, useState } from 'react';
import { Header } from '@/components/header';
import { KineticCanvas } from '@/components/kinetic-canvas';
import { ScrollContent } from '@/components/scroll-content';
import { isWebGLAvailable } from '@/lib/three-utils';
import { useIsMobile } from '@/hooks/use-mobile';

export default function Home() {
  const [webGLSupported, setWebGLSupported] = useState<boolean | undefined>(undefined);
  const isMobile = useIsMobile();

  useEffect(() => {
    setWebGLSupported(isWebGLAvailable());
  }, []);
  
  const mouseMovementIntensity = isMobile ? 0.05 : 0.2;
  const proximityGlowIntensity = isMobile ? 0.8 : 1.5;

  return (
    <main>
      <Header />
      {webGLSupported === undefined && (
        <div className="fixed inset-0 bg-background flex items-center justify-center text-foreground">
            <p>Loading Interactive Experience...</p>
        </div>
      )}

      {webGLSupported === true && (
        <>
          <KineticCanvas 
            mouseMovementIntensity={mouseMovementIntensity}
            proximityGlowIntensity={proximityGlowIntensity}
          />
          <ScrollContent />
        </>
      )}

      {webGLSupported === false && (
        <div className="w-full h-screen flex flex-col items-center justify-center text-center p-4 bg-background text-foreground">
          <h1 className="text-4xl font-bold text-accent font-headline mb-4 mt-20">3D Experience Not Available</h1>
          <p className="max-w-md text-muted-foreground">
            Your browser does not support WebGL, which is required for this interactive 3D experience.
          </p>
        </div>
      )}
    </main>
  );
}
