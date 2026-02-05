'use client';

import { Hero } from './hero';
import { Promotion } from './promotion';
import { ContactForm } from './contact-form';

const scrollSectionsData = [
  {
    id: 'genesis',
    title: 'Chapter I: The Genesis',
    content:
      'From the silent depths of the digital cosmos, a form emerges. It is a whisper of potential, slowly taking shape as you begin your journey. This is the genesis of an idea, a complex structure born from a single point of interaction. Its surface glimmers, inviting you to come closer and uncover the story held within its geometry.',
  },
  {
    id: 'dialogue',
    title: 'Chapter II: The Dialogue',
    content:
      'Your scroll becomes a language. With each turn, you converse with the object, guiding its rotation and exploring its hidden facets. Light bends to your will, revealing intricate patterns and textures that were previously unseen. This is a dance of discovery, a partnership between you and the digital form, where every movement brings new understanding.',
  },
  {
    id: 'metamorphosis',
    title: 'Chapter III: The Metamorphosis',
    content:
      'The journey inward triggers a profound change. The object you knew begins to deconstruct, its solid form dissolving into a constellation of parts. It is a moment of controlled chaos, a beautiful breakdown that precedes a new creation. This transformation represents the power of perspective, showing how a single entity can become something entirely new when viewed from a different angle.',
  },
  {
    id: 'unveiling',
    title: 'Chapter IV: The Unveiling',
    content:
      "As the camera pans, fragments of meaning appear, suspended in space. These are not just words, but anchors of context that illuminate the object's purpose. The abstract is made concrete. The pieces begin to reassemble, guided by an invisible logic, forming a structure that is both familiar and foreign, a puzzle solving itself before your eyes.",
  },
  {
    id: 'synthesis',
    title: 'Chapter V: The Synthesis',
    content:
      'The final form is achieved. It is a synthesis of all that came before—chaos and order, simplicity and complexity, your interaction and its response. The camera pulls back, offering a moment of clarity and revealing the object in its full, majestic context. The journey is complete, but the impression remains, a testament to the power of interactive storytelling.',
  },
  {
    id: 'echo',
    title: 'Chapter VI: The Echo',
    content:
      'The form settles, but its journey leaves an echo. A subtle pulse of light emanates from its core, a memory of the energy that shaped it. Your influence is now part of its being, a permanent resonance within its digital soul.',
  },
  {
    id: 'connection',
    title: 'Chapter VII: The Connection',
    content:
      "Look closer. The surface now mirrors a faint constellation, connecting points of light that represent shared ideas. It's no longer just an object, a but a node in a larger network, a testament to the power of connection and shared experience.",
  },
  {
    id: 'expansion',
    title: 'Chapter VIII: The Expansion',
    content:
      'The object expands once more, not with chaotic energy, but with purpose. It becomes a gateway, a window into a larger universe of possibilities. The boundaries blur, inviting you to imagine what lies beyond this single interaction.',
  },
  {
    id: 'legacy',
    title: 'Chapter IX: The Legacy',
    content:
      'As you pull back, the object’s full complexity is revealed. It casts long, intricate shadows, a legacy of the path taken. It stands as a monument to the journey, a symbol of creation through interaction, leaving a lasting mark on the digital void.',
  },
  {
    id: 'horizon',
    title: 'Chapter X: The Horizon',
    content:
      'The final view. The object hangs in the quiet expanse, a beacon of creativity. A call to action appears, inviting you to start your own journey, to build, to explore, to create. The horizon is not an end, but an invitation.',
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
    <div className="scroll-container relative w-full">
        <Hero />
        {scrollSectionsData.map((section) => (
            <div
                key={section.id}
                id={section.id}
                className="h-screen w-full flex items-center justify-center sm:justify-start px-8 sm:pl-16 md:pl-24"
            >
                <GlassmorphismPanel title={section.title} content={section.content} />
            </div>
        ))}
        <div className="h-screen w-full flex items-center justify-center text-center">
            <div className="scroll-section opacity-0">
                <ContactForm />
            </div>
        </div>
        <div className="h-screen w-full flex items-center justify-center text-center">
            <div className="scroll-section opacity-0">
                <Promotion />
            </div>
        </div>
    </div>
  );
}
