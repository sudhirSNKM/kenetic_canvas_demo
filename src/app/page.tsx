'use client';

import dynamic from 'next/dynamic';
import { Suspense, useState, useEffect } from 'react';
import { ScrollContent } from '@/components/scroll-content';
import { InteractionRefinement } from '@/components/interaction-refinement';
import { PerformanceMonitor } from '@/components/performance-monitor';
import { isWebGLAvailable } from '@/lib/three-utils';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const KineticCanvas = dynamic(
  () => import('@/components/kinetic-canvas').then(mod => mod.KineticCanvas),
  {
    ssr: false,
    loading: () => <div className="fixed inset-0 bg-background flex items-center justify-center text-foreground"><p>Loading 3D Experience...</p></div>,
  }
);

const Fallback2D = () => (
  <div className="w-full h-screen flex flex-col items-center justify-center text-center p-4">
    <h1 className="text-3xl font-headline mb-4">WebGL Not Supported</h1>
    <p className="max-w-md mb-8 text-muted-foreground">Your browser does not support WebGL, which is required for the 3D experience. A 2D fallback animation would be shown here.</p>
    <div className="w-64 h-64 bg-gradient-to-br from-primary to-accent rounded-full animate-pulse"></div>
  </div>
);

export default function Home() {
  const [intensities, setIntensities] = useState({
    mouseMovement: 0.2,
    proximityGlow: 1.5,
  });

  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setWebGLSupported(isWebGLAvailable());
  }, []);

  if (webGLSupported === null) {
    return <div className="fixed inset-0 bg-background flex items-center justify-center text-foreground"><p>Checking browser capabilities...</p></div>;
  }

  return (
    <main className="relative bg-background text-foreground">
      {webGLSupported ? (
        <>
          <Suspense fallback={
            <div className="fixed inset-0 bg-background flex items-center justify-center text-foreground">
              <p>Loading 3D Experience...</p>
            </div>
          }>
            <KineticCanvas 
              mouseMovementIntensity={intensities.mouseMovement} 
              proximityGlowIntensity={intensities.proximityGlow} 
            />
          </Suspense>
          <div className="relative z-10">
            <ScrollContent />
          </div>
          <div className="fixed bottom-4 right-4 z-20">
             <InteractionRefinement intensities={intensities} setIntensities={setIntensities} />
          </div>
          <div className="fixed bottom-4 left-4 z-20">
            <PerformanceMonitor />
          </div>
           <div className="fixed bottom-4 right-1/2 translate-x-1/2 z-20">
             <Button>
              Get Started <ArrowRight className="ml-2" />
             </Button>
           </div>
        </>
      ) : (
        <Fallback2D />
      )}
    </main>
  );
}
