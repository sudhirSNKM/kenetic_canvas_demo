'use server';

/**
 * @fileOverview An AI tool that reviews and proposes refinements for the intensity and mapping of mouse movement and proximity to glow effects or lighting changes, to ensure the 3D interaction feels natural and intuitive for the user.
 *
 * - interactionRefinement - A function that handles the interaction refinement process.
 * - InteractionRefinementInput - The input type for the interactionRefinement function.
 * - InteractionRefinementOutput - The return type for the interactionRefinement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InteractionRefinementInputSchema = z.object({
  mouseMovementIntensity: z
    .number()
    .describe('The current intensity of mouse movement affecting 3D object rotation.'),
  proximityGlowIntensity: z
    .number()
    .describe('The current intensity of mouse proximity affecting glow or lighting effects.'),
  mappingDescription: z
    .string()
    .describe(
      'A description of how mouse movement and proximity are currently mapped to 3D interaction effects.'
    ),
});
export type InteractionRefinementInput = z.infer<typeof InteractionRefinementInputSchema>;

const InteractionRefinementOutputSchema = z.object({
  refinedMouseMovementIntensity: z
    .number()
    .describe('The refined intensity of mouse movement for natural 3D object rotation.'),
  refinedProximityGlowIntensity: z
    .number()
    .describe('The refined intensity of mouse proximity for intuitive glow or lighting effects.'),
  refinementSuggestions: z
    .string()
    .describe(
      'Suggestions for refining the mapping between mouse interaction and 3D effects to enhance user experience.'
    ),
});
export type InteractionRefinementOutput = z.infer<typeof InteractionRefinementOutputSchema>;

export async function interactionRefinement(input: InteractionRefinementInput): Promise<InteractionRefinementOutput> {
  return interactionRefinementFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interactionRefinementPrompt',
  input: {schema: InteractionRefinementInputSchema},
  output: {schema: InteractionRefinementOutputSchema},
  prompt: `You are an expert in UX design for interactive 3D environments. Review the current settings for mouse interaction with a 3D scene and provide suggestions for refinement.

Current Mouse Movement Intensity: {{mouseMovementIntensity}}
Current Proximity Glow Intensity: {{proximityGlowIntensity}}
Mapping Description: {{mappingDescription}}

Based on these settings, suggest:
- A refined value for mouse movement intensity to make the 3D object rotation feel natural.
- A refined value for proximity glow intensity to create intuitive lighting effects.
- Specific suggestions for improving the mapping between mouse interaction and 3D effects to enhance the user experience.

Ensure that the refined intensity values and refinement suggestions are clear and actionable for a developer to implement.

Output in JSON format.
`,
});

const interactionRefinementFlow = ai.defineFlow(
  {
    name: 'interactionRefinementFlow',
    inputSchema: InteractionRefinementInputSchema,
    outputSchema: InteractionRefinementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
