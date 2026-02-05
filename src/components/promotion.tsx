'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CheckCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const services = [
  "Interactive 3D Web Experiences",
  "Product Configurators & Visualizers",
  "Scroll-Driven Storytelling",
  "WebGL & Three.js Development",
  "Performance Optimization for 3D on the Web",
  "UI/UX for Immersive Environments"
];

const testimonials = [
  {
    name: "Alex Johnson",
    title: "CEO, Innovate Inc.",
    quote: "Kinetic Canvas transformed our product launch. The interactive 3D demo was a showstopper and drove engagement through the roof. Truly next-level work.",
    avatarId: "testimonial1"
  },
  {
    name: "Samantha Lee",
    title: "Marketing Director, Future Forward",
    quote: "The scroll-driven story they built for our brand campaign was not only beautiful but incredibly effective. Our metrics have never been better. A fantastic team to work with.",
    avatarId: "testimonial2"
  }
];

export function Promotion() {
    const getAvatarUrl = (id: string) => {
        return PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';
    }
    const getAvatarHint = (id: string) => {
        return PlaceHolderImages.find(img => img.id === id)?.imageHint || '';
    }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-16">
      {/* About Section */}
      <section>
        <h2 className="text-5xl md:text-6xl font-bold font-headline text-accent mb-6 text-center">
          We Craft Digital Dimensions
        </h2>
        <p className="text-lg text-foreground/80 mb-8 text-center max-w-3xl mx-auto">
          At Kinetic Canvas, we believe the future of the web is immersive. We are a team of designers, developers, and artists dedicated to pushing the boundaries of digital interaction. We specialize in creating high-performance, scroll-controlled 3D experiences that captivate audiences and tell unforgettable stories.
        </p>
      </section>

      {/* Services Section */}
      <section>
        <h3 className="text-4xl font-headline text-center mb-8">Products & Services</h3>
        <Card className="bg-background/50 backdrop-blur-sm border-primary/30">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {services.map((service, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-1 shrink-0" />
                  <span className="text-foreground/90">{service}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Testimonials Section */}
      <section>
        <h3 className="text-4xl font-headline text-center mb-10">What Our Clients Say</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-background/50 backdrop-blur-sm border-primary/30 flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={getAvatarUrl(testimonial.avatarId)} alt={testimonial.name} data-ai-hint={getAvatarHint(testimonial.avatarId)} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg font-semibold">{testimonial.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <blockquote className="text-foreground/80 italic border-l-2 border-accent pl-4">
                  "{testimonial.quote}"
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
