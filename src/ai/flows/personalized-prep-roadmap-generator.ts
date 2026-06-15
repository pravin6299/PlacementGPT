'use server';
/**
 * @fileOverview A Genkit flow for generating a personalized, month-by-month learning roadmap.
 *
 * - generatePersonalizedPrepRoadmap - A function that handles the roadmap generation process.
 * - PersonalizedPrepRoadmapGeneratorInput - The input type for the generatePersonalizedPrepRoadmap function.
 * - PersonalizedPrepRoadmapGeneratorOutput - The return type for the generatePersonalizedPrepRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedPrepRoadmapGeneratorInputSchema = z.object({
  resumeText: z.string().describe('The extracted text content from the user\'s resume.'),
  targetRole: z.string().describe('The target job role the user is aiming for, e.g., "Frontend Developer", "Data Scientist".'),
  missingSkills: z.array(z.string()).optional().describe('An optional list of skills identified as missing for the target role. Each skill should be a string.'),
});
export type PersonalizedPrepRoadmapGeneratorInput = z.infer<typeof PersonalizedPrepRoadmapGeneratorInputSchema>;

const PersonalizedPrepRoadmapGeneratorOutputSchema = z.object({
  roadmap: z.array(
    z.object({
      month: z.string().describe('The name or number of the month, e.g., "Month 1", "Month 2", or "Week 1" if preferred.'),
      skills: z.array(z.string()).describe('A list of specific skills or topics to learn in this period.'),
    })
  ).describe('A month-by-month (or period-by-period) learning roadmap based on the user\'s profile and target role.'),
  durationMonths: z.number().describe('The total suggested duration of the roadmap in months.'),
});
export type PersonalizedPrepRoadmapGeneratorOutput = z.infer<typeof PersonalizedPrepRoadmapGeneratorOutputSchema>;

export async function generatePersonalizedPrepRoadmap(input: PersonalizedPrepRoadmapGeneratorInput): Promise<PersonalizedPrepRoadmapGeneratorOutput> {
  return personalizedPrepRoadmapGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedPrepRoadmapGeneratorPrompt',
  input: {schema: PersonalizedPrepRoadmapGeneratorInputSchema},
  output: {schema: PersonalizedPrepRoadmapGeneratorOutputSchema},
  prompt: `You are an expert career mentor and learning path generator. Your task is to create a personalized, month-by-month learning roadmap for a student.

Use the provided resume text, target job role, and any identified missing skills to tailor the roadmap. The roadmap should focus on practical skills and technologies relevant to the target role.

Instructions:
1. Analyze the student's current skills from their resume.
2. Consider the requirements of the '{{targetRole}}' job role.
3. Specifically address any 'missingSkills' if provided, ensuring they are incorporated into the roadmap.
4. Break down the learning into distinct monthly phases. For each month, list 2-5 key skills or topics.
5. The total duration of the roadmap should be between 3 to 6 months, aiming for a practical and achievable timeframe.
6. Provide a 'durationMonths' field indicating the total number of months for the entire roadmap.

Resume Text:
{{{resumeText}}}

Target Role: {{targetRole}}

{{#if missingSkills}}
Missing Skills:
{{#each missingSkills}}- {{{this}}}
{{/each}}
{{/if}}

Generate the roadmap in the following JSON format, strictly adhering to the output schema. Ensure skill names are concise and actionable.`,
});

const personalizedPrepRoadmapGeneratorFlow = ai.defineFlow(
  {
    name: 'personalizedPrepRoadmapGeneratorFlow',
    inputSchema: PersonalizedPrepRoadmapGeneratorInputSchema,
    outputSchema: PersonalizedPrepRoadmapGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate personalized prep roadmap.');
    }
    return output;
  }
);
