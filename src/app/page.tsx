import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const scrollSectionsData = [
  {
    title: 'Section 1: The Reveal',
    content: 'A new dimension unfolds. The object slowly materializes from the void, a beacon of possibility in the digital expanse. Its form is nascent, its purpose yet unknown.',
  },
  {
    title: 'Section 2: Exploration',
    content: 'As you navigate deeper, the object responds. Every scroll is a conversation, revealing new facets and intricate details. Light and shadow dance across its surface, hinting at the complexity within.',
  },
  {
    title: 'Section 3: Transformation',
    content: 'The structure shifts. What was once solid becomes fluid, morphing into a new state of being. This is the heart of creation, where form follows not function, but imagination.',
  },
  {
    title: 'Section 4: Meaning',
    content: 'Observe from all angles as the camera orbits. The text overlays provide context, connecting the abstract form to concrete ideas. Each word is a key, unlocking a deeper understanding.',
  },
  {
    title: 'Section 5: Final Scene',
    content: 'The journey culminates. The object settles into its final, perfected form, a testament to the creative process. The camera pulls back, revealing the full picture in a moment of clarity and awe.',
  },
];

const ContentSection = ({ title, content }: { title: string; content: string }) => (
  <section className="p-8 max-w-3xl mx-auto my-8 rounded-lg border bg-card shadow-xl">
    <h2 className="text-3xl font-headline text-accent mb-4">{title}</h2>
    <p className="text-foreground/90 leading-relaxed">{content}</p>
  </section>
);

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="absolute inset-0 -z-10 h-full w-full bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
        <header className="text-center px-6 py-24 sm:py-32 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">Kinetic Canvas</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">A journey through the chapters of interactive creation.</p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button>
              Get Started <ArrowRight />
            </Button>
            <Button variant="outline">
              Learn more
            </Button>
          </div>
        </header>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col gap-8">
          {scrollSectionsData.map((section, index) => (
            <ContentSection key={index} title={section.title} content={section.content} />
          ))}
        </div>
      </div>

      <footer className="text-center py-10 mt-16 border-t">
        <p className="text-muted-foreground">© 2024 Kinetic Canvas. All rights reserved.</p>
      </footer>
    </main>
  );
}
