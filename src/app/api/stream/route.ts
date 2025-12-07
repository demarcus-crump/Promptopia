import { NextRequest } from 'next/server';
import { streamGroqAgent } from '@/lib/groq';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const prompt = searchParams.get('prompt');
    const clarification = searchParams.get('clarification');
    const agent = searchParams.get('agent') as 'router' | 'critic' | 'refiner' | null;

    if (!prompt) {
        return new Response('Prompt is required', { status: 400 });
    }

    if (!agent || !['router', 'critic', 'refiner'].includes(agent)) {
        return new Response('Valid agent type is required (router, critic, refiner)', { status: 400 });
    }

    // Create a readable stream for SSE
    const encoder = new TextEncoder();

    const stream = new ReadableStream({
        async start(controller) {
            try {
                const generator = streamGroqAgent(
                    agent,
                    prompt,
                    clarification || undefined
                );

                for await (const chunk of generator) {
                    // Send chunk as SSE data
                    const data = `data: ${JSON.stringify({ content: chunk })}\n\n`;
                    controller.enqueue(encoder.encode(data));
                }

                // Send completion signal
                controller.enqueue(encoder.encode('data: [DONE]\n\n'));
                controller.close();
            } catch (error) {
                console.error('Streaming error:', error);
                const errorData = `data: ${JSON.stringify({ error: String(error) })}\n\n`;
                controller.enqueue(encoder.encode(errorData));
                controller.close();
            }
        },
    });

    return new Response(stream, {
        headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive',
        },
    });
}
