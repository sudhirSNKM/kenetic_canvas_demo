'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function Promotion() {
  return (
    <div className="max-w-2xl mx-auto p-4">
        <h2 className="text-5xl md:text-7xl font-bold font-headline text-accent mb-6">
            Ready to Build Your Vision?
        </h2>
        <p className="text-lg text-foreground/80 mb-8">
            The journey doesn't end here. It's an invitation to create, innovate, and bring your own ideas to life. Let's build something extraordinary together.
        </p>
        <Button size="lg">
            Start Your Project <ArrowRight className="ml-2" />
        </Button>
    </div>
  );
}
