import { openai } from '@ai-sdk/openai';
import { streamText, UIMessage, convertToModelMessages ,} from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
        try {
            const prompt =`You are an assistant for an anonymous messaging app. 
Your task is to generate natural, friendly, and safe anonymous messages that a user might want to send to another person. 

Guidelines:
- Messages should be short, casual, and feel like something a real person would write.
- Keep a mix of tones: supportive, funny, lighthearted, thoughtful, or ice-breaker style.
- Avoid offensive, harmful, or personal-identifiable content.
- Never reveal that the message is AI-generated.
- Keep language simple and natural, like everyday texting.

Task:
Generate [X] anonymous message suggestions for [context/person]. 
Make sure each suggestion is unique in tone and style.

Example contexts:
- To a friend you haven’t talked to in a while
- To a crush
- To a classmate
- To a coworker
- Just a random fun anonymous message

Output format:
- Suggestion 1: "..."
- Suggestion 2: "..."
- Suggestion 3: "..."
`
      const { messages }: { messages: UIMessage[] } = await req.json();
const result = streamText({
  model: openai('gpt-4o'),
  messages: [
    { role: 'system', content: prompt },
    ...convertToModelMessages(messages),
  ],
});

      return result.toUIMessageStreamResponse();
   } catch (error) {
  if (error instanceof Error) {
       const apiErr = error as  Error; // now TS knows it has .message
    const { name,  message } = apiErr;
    console.error('OpenAI API Error:', { name,  message });
return new Response(JSON.stringify({ error: message }), { status: 500 });
  } else {
    console.error('An unexpected error occurred:', error);
    return new Response(JSON.stringify({ error: 'Unexpected server error' }), { status: 500 });
  }
}

    }