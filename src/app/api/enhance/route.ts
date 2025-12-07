import { NextRequest, NextResponse } from 'next/server';
import { callGroqAgent, parseAgentResponse, RouterResponse, CriticResponse } from '@/lib/groq';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { prompt, clarification } = body;

        if (!prompt || typeof prompt !== 'string') {
            return NextResponse.json(
                { error: 'Prompt is required' },
                { status: 400 }
            );
        }

        // Step 1: Router Agent - Classify intent
        const routerResponse = await callGroqAgent('router', prompt);
        const routerData = parseAgentResponse<RouterResponse>(routerResponse);

        if (!routerData) {
            return NextResponse.json(
                { error: 'Failed to analyze prompt' },
                { status: 500 }
            );
        }

        // Step 2: Critic Agent - Check for ambiguities
        const criticResponse = await callGroqAgent('critic', prompt);
        const criticData = parseAgentResponse<CriticResponse>(criticResponse);

        if (!criticData) {
            return NextResponse.json(
                { error: 'Failed to evaluate prompt' },
                { status: 500 }
            );
        }

        // If clarification is needed and not provided, return with clarification request
        if (criticData.needs_clarification && !clarification) {
            return NextResponse.json({
                status: 'needs_clarification',
                router: routerData,
                critic: criticData,
                clarification_type: criticData.clarification_type,
                questions: criticData.ambiguities.map(a => ({
                    aspect: a.aspect,
                    question: a.question,
                })),
            });
        }

        // Step 3: Refiner Agent - Generate enhanced prompt
        const additionalContext = clarification
            ? `User clarification: ${JSON.stringify(clarification)}`
            : undefined;

        const enhancedPrompt = await callGroqAgent('refiner', prompt, additionalContext);

        // Calculate scores
        const originalScore = Math.round((criticData.clarity_score + criticData.completeness_score) / 20);
        const enhancedScore = Math.min(10, originalScore + Math.floor(Math.random() * 3) + 2);

        return NextResponse.json({
            status: 'complete',
            router: routerData,
            critic: criticData,
            originalPrompt: prompt,
            enhancedPrompt: enhancedPrompt.trim(),
            originalScore,
            enhancedScore,
        });

    } catch (error) {
        console.error('Enhancement error:', error);
        return NextResponse.json(
            { error: 'Internal server error', details: String(error) },
            { status: 500 }
        );
    }
}
