'use server';
/**
 * @fileOverview An AI Career Mentor flow that provides personalized advice and maintains chat history.
 *
 * - aiCareerMentorChat - A function that handles interaction with the AI career mentor.
 * - AiCareerMentorChatInput - The input type for the aiCareerMentorChat function.
 * - AiCareerMentorChatOutput - The return type for the aiCareerMentorChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define a schema for a single chat message
const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model', 'tool', 'system']),
  content: z.string().describe('The content of the chat message.'),
  name: z.string().optional().describe('Optional name for the message sender.'),
});

const AiCareerMentorChatInputSchema = z.object({
  message: z.string().describe('The current message from the student.'),
  history: z.array(ChatMessageSchema).describe('The chat history for context.'),
});
export type AiCareerMentorChatInput = z.infer<typeof AiCareerMentorChatInputSchema>;

const AiCareerMentorChatOutputSchema = z.object({
  response: z.string().describe('The AI mentor\'s response.'),
  history: z.array(ChatMessageSchema).describe('The updated chat history.'),
});
export type AiCareerMentorChatOutput = z.infer<typeof AiCareerMentorChatOutputSchema>;

export async function aiCareerMentorChat(
  input: AiCareerMentorChatInput
): Promise<AiCareerMentorChatOutput> {
  return aiCareerMentorChatFlow(input);
}

const aiCareerMentorChatFlow = ai.defineFlow(
  {
    name: 'aiCareerMentorChatFlow',
    inputSchema: AiCareerMentorChatInputSchema,
    outputSchema: AiCareerMentorChatOutputSchema,
  },
  async (input) => {
    const chatMessages = [
      {
        role: 'system',
        content:
          'You are an AI career mentor named PlacementGPT. Your goal is to help students with their placement preparation by providing instant answers and personalized advice. You should be helpful, encouraging, and knowledgeable about topics like project selection, skill development, interview strategies, and general career guidance for placements. Your persona is professional yet friendly and supportive.',
      },
      ...input.history.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
      {role: 'user', content: input.message},
    ];

    const modelResponse = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      prompt: {
        messages: chatMessages,
      },
    });

    if (!modelResponse.text) {
      throw new Error('AI mentor did not provide a text response.');
    }

    const newHistory = [
      ...input.history,
      {role: 'user', content: input.message},
      {role: 'model', content: modelResponse.text()},
    ];

    return {
      response: modelResponse.text(),
      history: newHistory,
    };
  }
);
