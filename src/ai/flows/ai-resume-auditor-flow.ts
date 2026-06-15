'use server';
/**
 * @fileOverview A Genkit flow for analyzing resumes against a target job role.
 *
 * - aiResumeAuditor - A function that handles the resume analysis process.
 * - ResumeAuditorInput - The input type for the aiResumeAuditor function.
 * - ResumeAuditorOutput - The return type for the aiResumeAuditor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeAuditorInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "The resume content as a data URI (e.g., 'data:application/pdf;base64,<encoded_data>') that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  targetJobRole: z
    .string()
    .describe(
      "The specific job role the resume is being optimized for (e.g., 'Frontend Developer', 'Data Scientist')"
    ),
});
export type ResumeAuditorInput = z.infer<typeof ResumeAuditorInputSchema>;

const ResumeAuditorOutputSchema = z.object({
  atsScore: z.number().min(0).max(100).describe('An ATS compatibility score from 0 to 100.'),
  keywordSuggestions: z
    .array(z.string())
    .describe('List of keyword optimization suggestions based on the target job role.'),
  contentImprovements: z
    .array(z.string())
    .describe('List of general content improvement suggestions for the resume.'),
});
export type ResumeAuditorOutput = z.infer<typeof ResumeAuditorOutputSchema>;

export async function aiResumeAuditor(input: ResumeAuditorInput): Promise<ResumeAuditorOutput> {
  return aiResumeAuditorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiResumeAuditorPrompt',
  input: {schema: ResumeAuditorInputSchema},
  output: {schema: ResumeAuditorOutputSchema},
  prompt: `You are an expert Applicant Tracking System (ATS) resume analyzer. Your goal is to evaluate a given resume for a specific job role and provide an ATS compatibility score, keyword optimization suggestions, and general content improvement suggestions.

Analyze the following resume:
Resume: {{media url=resumeDataUri}}

And evaluate its compatibility for the target job role: "{{{targetJobRole}}}"

Based on your analysis, provide a score from 0 to 100 (where 100 is perfectly optimized) and specific, actionable suggestions. The output MUST be a JSON object conforming to the ResumeAuditorOutputSchema.`,
});

const aiResumeAuditorFlow = ai.defineFlow(
  {
    name: 'aiResumeAuditorFlow',
    inputSchema: ResumeAuditorInputSchema,
    outputSchema: ResumeAuditorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
