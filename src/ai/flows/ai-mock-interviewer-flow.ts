'use server';
/**
 * @fileOverview This file implements an AI-powered mock interviewer.
 *
 * - aiMockInterviewer - A function that handles both generating interview questions and evaluating student answers.
 * - AiMockInterviewerInput - The input type for the aiMockInterviewer function.
 * - AiMockInterviewerOutput - The return type for the aiMockInterviewer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const AiMockInterviewerInputSchema = z.object({
  resumeText: z.string().describe('The parsed text content of the student\'s resume.'),
  skills: z.array(z.string()).optional().describe('A list of skills the student possesses.'),
  role: z.string().describe('The target job role for the mock interview (e.g., "Frontend Developer").'),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']).describe('The difficulty level of the interview.'),
  interviewType: z.enum(['Technical', 'HR', 'Behavioral', 'Mixed']).describe('The type of interview.'),
  // Fields below are for answer evaluation mode
  currentQuestion: z.string().optional().describe('The question currently being answered by the student.'),
  studentAnswer: z.string().optional().describe('The student\'s answer to the current question.'),
  previousInteractions: z.array(z.object({
    question: z.string().describe('A previous question asked.'),
    answer: z.string().describe('The student\'s answer to the previous question.'),
    aiFeedback: z.string().describe('A summary of AI feedback for the previous answer.'),
  })).optional().describe('History of previous questions, student answers, and AI feedback for context.'),
});
export type AiMockInterviewerInput = z.infer<typeof AiMockInterviewerInputSchema>;

// Output Schemas for internal prompt use
const QuestionGenerationOutputSchema = z.object({
  questions: z.array(z.string()).describe('A list of generated interview questions.'),
});

const AnswerEvaluationOutputSchema = z.object({
  technicalAccuracy: z.string().describe('Detailed feedback on the technical accuracy of the answer.'),
  communication: z.string().describe('Detailed feedback on communication clarity, structure, and conciseness.'),
  completeness: z.string().describe('Detailed feedback on the completeness of the answer, covering all aspects of the question.'),
  confidence: z.string().describe('Feedback on the perceived confidence in the answer delivery.'),
  interviewScore: z.number().min(0).max(100).describe('A numerical score for the given answer (0-100).'),
  improvementSuggestions: z.array(z.string()).describe('Actionable suggestions for improving the answer.'),
  strengthAnalysis: z.string().describe('Analysis of the key strengths demonstrated in the answer.'),
  weaknessAnalysis: z.string().describe('Analysis of the key weaknesses or areas for improvement in the answer.'),
  nextQuestion: z.string().optional().describe('The next follow-up question to ask the student, if applicable.'),
});

// The main flow's output schema, encompassing both question generation and answer evaluation.
const AiMockInterviewerOutputSchema = z.object({
  questions: z.array(z.string()).optional().describe('A list of generated interview questions (only present in question generation mode).'),
  evaluation: AnswerEvaluationOutputSchema.optional().describe('Detailed evaluation of the student\'s answer (only present in answer evaluation mode).'),
});
export type AiMockInterviewerOutput = z.infer<typeof AiMockInterviewerOutputSchema>;


// Prompt for generating questions
const generateInterviewQuestionsPrompt = ai.definePrompt({
  name: 'generateInterviewQuestionsPrompt',
  input: {
    schema: AiMockInterviewerInputSchema.pick(['resumeText', 'skills', 'role', 'difficulty', 'interviewType']).extend({
      numQuestions: z.number().default(5).describe('The number of questions to generate.'),
    }),
  },
  output: {
    schema: QuestionGenerationOutputSchema,
  },
  prompt: `You are an AI mock interviewer. Your task is to generate a list of {{numQuestions}} concise, relevant, and challenging interview questions for a student based on their resume, skills, target role, and interview type and difficulty.

Student's Resume:
{{{resumeText}}}

Student's skills: {{#if skills}}{{#each skills}}- {{this}}
{{/each}}{{else}}No specific skills provided.{{/if}}
Target Role: {{{role}}}
Interview Type: {{{interviewType}}}
Difficulty: {{{difficulty}}}

Generate exactly {{numQuestions}} unique and distinct questions. Output only a JSON array of strings under the key "questions". Example: {"questions": ["Question 1", "Question 2"]}`
});

// Prompt for evaluating answers
const evaluateInterviewAnswerPrompt = ai.definePrompt({
  name: 'evaluateInterviewAnswerPrompt',
  input: {
    schema: AiMockInterviewerInputSchema.pick([
      'resumeText',
      'skills',
      'role',
      'difficulty',
      'interviewType',
      'currentQuestion',
      'studentAnswer',
      'previousInteractions'
    ]),
  },
  output: {
    schema: AnswerEvaluationOutputSchema,
  },
  prompt: `You are an AI mock interviewer providing detailed feedback on a student's answer.
Evaluate the provided student's answer to the current question, considering their resume, skills, target role, interview type, and difficulty level.
Provide detailed feedback on technical accuracy, communication, completeness, and confidence.
Assign a numerical interview score (0-100) for this specific answer.
Offer actionable improvement suggestions, a concise strength analysis, and a weakness analysis.
Based on the overall interview context (including previous interactions), determine if another question is appropriate. If so, generate one relevant follow-up question. If the interview segment should conclude, omit the 'nextQuestion' field.

Student's Resume:
{{{resumeText}}}

Student's Skills: {{#if skills}}{{#each skills}}- {{this}}
{{/each}}{{else}}No specific skills provided.{{/if}}
Target Role: {{{role}}}
Interview Type: {{{interviewType}}}
Difficulty: {{{difficulty}}}

Current Question: "{{{currentQuestion}}}"
Student's Answer: "{{{studentAnswer}}}"

Previous Interview Interactions (for context, if any):
{{#if previousInteractions}}
  {{#each previousInteractions}}
    Question: "{{{question}}}"
    Student Answer: "{{{answer}}}"
    AI Feedback Summary: "{{{aiFeedback}}}"
  {{/each}}
{{else}}
  No previous interactions available.
{{/if}}

Please output a JSON object strictly conforming to the provided schema for evaluation, including a 'nextQuestion' field if a follow-up is appropriate, otherwise omit it. Ensure the 'interviewScore' is a number between 0 and 100.`
});

// The main flow orchestrates question generation and answer evaluation
const aiMockInterviewerFlow = ai.defineFlow(
  {
    name: 'aiMockInterviewerFlow',
    inputSchema: AiMockInterviewerInputSchema,
    outputSchema: AiMockInterviewerOutputSchema,
  },
  async (input) => {
    if (input.currentQuestion && input.studentAnswer) {
      // Mode: Evaluate Answer
      const { output } = await evaluateInterviewAnswerPrompt(input);
      return { evaluation: output! };
    } else {
      // Mode: Generate Questions (initial call)
      const { output } = await generateInterviewQuestionsPrompt({
        resumeText: input.resumeText,
        skills: input.skills,
        role: input.role,
        difficulty: input.difficulty,
        interviewType: input.interviewType,
        numQuestions: 5, // Defaulting to 5 questions for initial generation
      });
      return { questions: output!.questions };
    }
  }
);

export async function aiMockInterviewer(input: AiMockInterviewerInput): Promise<AiMockInterviewerOutput> {
  return aiMockInterviewerFlow(input);
}
