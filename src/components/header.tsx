'use client';

import { Orbit } from 'lucide-react';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-10 flex items-center justify-between px-6 py-4 text-foreground">
      <div className="flex items-center gap-2">
        <Orbit className="h-8 w-8 text-accent" />
      </div>
    </header>
  );
}
