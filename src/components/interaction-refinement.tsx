'use client';

import { useState } from 'react';
import { interactionRefinement, InteractionRefinementOutput } from '@/ai/flows/interaction-refinement-tool';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2, Sparkles } from 'lucide-react';

interface InteractionRefinementProps {
  intensities: { mouseMovement: number; proximityGlow: number };
  setIntensities: (newIntensities: { mouseMovement: number; proximityGlow: number }) => void;
}

export function InteractionRefinement({ intensities, setIntensities }: InteractionRefinementProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<InteractionRefinementOutput | null>(null);
  const { toast } = useToast();

  const handleRefine = async () => {
    setIsLoading(true);
    setAiResponse(null);
    try {
      const response = await interactionRefinement({
        mouseMovementIntensity: intensities.mouseMovement,
        proximityGlowIntensity: intensities.proximityGlow,
        mappingDescription: "Mouse position (x, y) slightly rotates the 3D object on its y and x axes. Mouse proximity to the center of the screen increases the intensity of a point light near the object.",
      });
      setAiResponse(response);
    } catch (error) {
      console.error("AI refinement failed:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get AI refinement suggestions.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const applySuggestions = () => {
    if (aiResponse) {
      setIntensities({
        mouseMovement: aiResponse.refinedMouseMovementIntensity,
        proximityGlow: aiResponse.refinedProximityGlowIntensity,
      });
      toast({
        title: "Suggestions Applied",
        description: "Interaction intensities have been updated.",
      });
    }
  };

  return (
    <Card className="w-[350px] bg-background/80 backdrop-blur-sm border-primary/50">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Bot className="text-accent" />
          <CardTitle className="font-headline">Interaction Refinement</CardTitle>
        </div>
        <CardDescription>Tune the mouse interaction properties.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="mouse-intensity">Mouse Movement: {intensities.mouseMovement.toFixed(2)}</Label>
          <Slider
            id="mouse-intensity"
            min={0}
            max={2}
            step={0.05}
            value={[intensities.mouseMovement]}
            onValueChange={([value]) => setIntensities({ ...intensities, mouseMovement: value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="glow-intensity">Proximity Glow: {intensities.proximityGlow.toFixed(2)}</Label>
          <Slider
            id="glow-intensity"
            min={0}
            max={5}
            step={0.1}
            value={[intensities.proximityGlow]}
            onValueChange={([value]) => setIntensities({ ...intensities, proximityGlow: value })}
          />
        </div>
        {aiResponse && (
          <div className="p-3 bg-primary/10 rounded-md border border-primary/20 text-sm">
            <h4 className="font-semibold mb-2 flex items-center gap-2"><Sparkles className="w-4 h-4 text-accent" /> AI Suggestions:</h4>
            <p className="text-foreground/80">{aiResponse.refinementSuggestions}</p>
            <p className="text-foreground/80 mt-2">
              Mouse: <span className="font-bold text-accent">{aiResponse.refinedMouseMovementIntensity.toFixed(2)}</span>,
              Glow: <span className="font-bold text-accent">{aiResponse.refinedProximityGlowIntensity.toFixed(2)}</span>
            </p>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={handleRefine} disabled={isLoading}>
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
          Refine with AI
        </Button>
        {aiResponse && (
          <Button onClick={applySuggestions}>Apply</Button>
        )}
      </CardFooter>
    </Card>
  );
}
