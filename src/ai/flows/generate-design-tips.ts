'use server';

/**
 * @fileOverview Provides AI-generated graphic design tips for users.
 *
 * - generateDesignTips - A function that generates graphic design tips.
 * - GenerateDesignTipsInput - The input type for the generateDesignTips function (currently empty).
 * - GenerateDesignTipsOutput - The return type for the generateDesignTips function, containing the tips.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDesignTipsInputSchema = z.object({});
export type GenerateDesignTipsInput = z.infer<typeof GenerateDesignTipsInputSchema>;

const GenerateDesignTipsOutputSchema = z.object({
  tips: z.string().describe('A list of AI-generated graphic design tips.'),
});
export type GenerateDesignTipsOutput = z.infer<typeof GenerateDesignTipsOutputSchema>;

export async function generateDesignTips(input: GenerateDesignTipsInput): Promise<GenerateDesignTipsOutput> {
  return generateDesignTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDesignTipsPrompt',
  input: {schema: GenerateDesignTipsInputSchema},
  output: {schema: GenerateDesignTipsOutputSchema},
  prompt: `You are an expert graphic designer providing tips to users.

  Generate a list of graphic design tips that users can use to improve their design skills. The tips should be actionable and easy to understand.
  Here are some tips:
  - Use a strong focal point to draw the viewer's eye.
  - Use typography to create visual hierarchy.
  - Use color to create mood and emotion.
  - Use negative space to create balance and clarity.
  - Use images to tell a story.
  `,
});

const generateDesignTipsFlow = ai.defineFlow(
  {
    name: 'generateDesignTipsFlow',
    inputSchema: GenerateDesignTipsInputSchema,
    outputSchema: GenerateDesignTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
