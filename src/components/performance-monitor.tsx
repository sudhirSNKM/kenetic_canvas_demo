'use client';

import { useState, useEffect, useRef } from 'react';

export function PerformanceMonitor() {
  const [fps, setFps] = useState(0);
  const frameCountRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const animationFrameId = useRef<number>();

  useEffect(() => {
    const animate = (time: number) => {
      frameCountRef.current++;
      if (time - lastTimeRef.current >= 1000) {
        setFps(frameCountRef.current);
        frameCountRef.current = 0;
        lastTimeRef.current = time;
      }
      animationFrameId.current = requestAnimationFrame(animate);
    };

    animationFrameId.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return (
    <div className="bg-background/80 backdrop-blur-sm p-2 rounded-md text-sm text-foreground/80 font-mono">
      FPS: {fps}
    </div>
  );
}
