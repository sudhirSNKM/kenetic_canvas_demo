'use client';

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

const GlassmorphismPanel = ({ title, content }: { title: string; content: string }) => (
  <div className="scroll-section p-6 max-w-sm rounded-lg border border-white/20 bg-white/10 backdrop-blur-md shadow-lg opacity-0">
    <h2 className="text-2xl font-headline text-accent mb-4">{title}</h2>
    <p className="text-foreground/80 font-body">{content}</p>
  </div>
);

export function ScrollContent() {
  return (
    <div className="scroll-container relative w-full" style={{ height: '500vh' }}>
      <div className="sticky top-0 left-0 flex h-screen w-full items-center justify-start">
        <div className="flex flex-col gap-8 ml-8 sm:ml-16 md:ml-24">
          {scrollSectionsData.map((section, index) => (
             <div key={index} style={{minHeight: '100vh', display: 'flex', alignItems: 'center'}}>
                <GlassmorphismPanel title={section.title} content={section.content} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
