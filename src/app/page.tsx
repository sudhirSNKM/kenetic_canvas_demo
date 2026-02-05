'use client';

import { useEffect, useState } from 'react';
import { Header } from '@/components/header';
import { KineticCanvas } from '@/components/kinetic-canvas';
import { ScrollContent } from '@/components/scroll-content';
import { isWebGLAvailable } from '@/lib/three-utils';

export default function Home() {
  const [webGLSupported, setWebGLSupported] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    setWebGLSupported(isWebGLAvailable());
  }, []);
  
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
            mouseMovementIntensity={0.2}
            proximityGlowIntensity={1.5}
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
