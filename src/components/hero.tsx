'use client';

export function Hero() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center text-center -mt-20">
      <h1 className="text-7xl md:text-9xl font-bold font-headline tracking-tighter uppercase">
        <span className="block text-foreground/80">Beyond</span>
        <span className="block text-foreground/80">The</span>
        <span className="block text-accent">Ordinary</span>
      </h1>
    </div>
  );
}
