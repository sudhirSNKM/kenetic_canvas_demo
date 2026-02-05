'use client';

const scrollSectionsData = [
  {
    title: 'Chapter I: The Genesis',
    content:
      'From the silent depths of the digital cosmos, a form emerges. It is a whisper of potential, slowly taking shape as you begin your journey. This is the genesis of an idea, a complex structure born from a single point of interaction. Its surface glimmers, inviting you to come closer and uncover the story held within its geometry.',
  },
  {
    title: 'Chapter II: The Dialogue',
    content:
      'Your scroll becomes a language. With each turn, you converse with the object, guiding its rotation and exploring its hidden facets. Light bends to your will, revealing intricate patterns and textures that were previously unseen. This is a dance of discovery, a partnership between you and the digital form, where every movement brings new understanding.',
  },
  {
    title: 'Chapter III: The Metamorphosis',
    content:
      'The journey inward triggers a profound change. The object you knew begins to deconstruct, its solid form dissolving into a constellation of parts. It is a moment of controlled chaos, a beautiful breakdown that precedes a new creation. This transformation represents the power of perspective, showing how a single entity can become something entirely new when viewed from a different angle.',
  },
  {
    title: 'Chapter IV: The Unveiling',
    content:
      "As the camera pans, fragments of meaning appear, suspended in space. These are not just words, but anchors of context that illuminate the object's purpose. The abstract is made concrete. The pieces begin to reassemble, guided by an invisible logic, forming a structure that is both familiar and foreign, a puzzle solving itself before your eyes.",
  },
  {
    title: 'Chapter V: The Synthesis',
    content:
      'The final form is achieved. It is a synthesis of all that came before—chaos and order, simplicity and complexity, your interaction and its response. The camera pulls back, offering a moment of clarity and revealing the object in its full, majestic context. The journey is complete, but the impression remains, a testament to the power of interactive storytelling.',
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
