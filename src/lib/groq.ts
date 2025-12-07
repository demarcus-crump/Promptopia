import Groq from 'groq-sdk';

// Initialize Groq client
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

// System prompts for each agent
export const AGENT_PROMPTS = {
    router: `You are a Router Agent for a prompt engineering system. Your job is to:
1. Analyze the user's prompt
2. Classify its intent (creative, technical, analytical, instructional, conversational)
3. Extract key metadata (topic, complexity, target audience)
4. Identify potential areas of ambiguity

Respond in JSON format:
{
  "intent": "creative|technical|analytical|instructional|conversational",
  "topic": "string",
  "complexity": "low|medium|high",
  "targetAudience": "string",
  "ambiguities": ["list of unclear aspects"],
  "confidence": 0-100
}`,

    critic: `You are a Critic Agent for a prompt engineering system. Your job is to:
1. Evaluate the prompt for clarity and completeness
2. Identify ambiguities that could lead to poor LLM responses
3. Rate your confidence in understanding the user's true intent
4. Suggest clarifying questions if confidence is below 60%

Respond in JSON format:
{
  "clarity_score": 0-100,
  "completeness_score": 0-100,
  "ambiguities": [
    { "aspect": "string", "question": "suggested clarifying question" }
  ],
  "confidence": 0-100,
  "needs_clarification": true|false,
  "clarification_type": "progressive|dialogue|branch|confidence|priority"
}`,

    refiner: `You are a Refiner Agent for a prompt engineering system. Your job is to:
1. Take the original prompt and any clarifications
2. Enhance it for optimal LLM performance
3. Add structure, context, and constraints
4. Make it work across different models (GPT-4, Claude, Gemini)

Respond with ONLY the enhanced prompt text, no explanations or metadata.
The enhanced prompt should be:
- Clear and unambiguous
- Well-structured with sections if needed
- Include relevant context
- Specify output format expectations
- Be 2-3x more detailed than the original`,
};

// Call Groq API with a specific agent
export async function callGroqAgent(
    agentType: 'router' | 'critic' | 'refiner',
    userPrompt: string,
    additionalContext?: string
): Promise<string> {
    const systemPrompt = AGENT_PROMPTS[agentType];

    const messages: Groq.Chat.ChatCompletionMessageParam[] = [
        { role: 'system', content: systemPrompt },
        {
            role: 'user',
            content: additionalContext
                ? `Original prompt: ${userPrompt}\n\nAdditional context: ${additionalContext}`
                : userPrompt
        },
    ];

    const completion = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages,
        temperature: agentType === 'refiner' ? 0.7 : 0.3,
        max_tokens: 1024,
    });

    return completion.choices[0]?.message?.content || '';
}

// Stream response from Groq
export async function* streamGroqAgent(
    agentType: 'router' | 'critic' | 'refiner',
    userPrompt: string,
    additionalContext?: string
): AsyncGenerator<string> {
    const systemPrompt = AGENT_PROMPTS[agentType];

    const messages: Groq.Chat.ChatCompletionMessageParam[] = [
        { role: 'system', content: systemPrompt },
        {
            role: 'user',
            content: additionalContext
                ? `Original prompt: ${userPrompt}\n\nAdditional context: ${additionalContext}`
                : userPrompt
        },
    ];

    const stream = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages,
        temperature: agentType === 'refiner' ? 0.7 : 0.3,
        max_tokens: 1024,
        stream: true,
    });

    for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content;
        if (content) {
            yield content;
        }
    }
}

// Parse JSON response safely
export function parseAgentResponse<T>(response: string): T | null {
    try {
        // Try to extract JSON from the response
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]) as T;
        }
        return null;
    } catch {
        return null;
    }
}

// Types for agent responses
export interface RouterResponse {
    intent: 'creative' | 'technical' | 'analytical' | 'instructional' | 'conversational';
    topic: string;
    complexity: 'low' | 'medium' | 'high';
    targetAudience: string;
    ambiguities: string[];
    confidence: number;
}

export interface CriticResponse {
    clarity_score: number;
    completeness_score: number;
    ambiguities: Array<{ aspect: string; question: string }>;
    confidence: number;
    needs_clarification: boolean;
    clarification_type: 'progressive' | 'dialogue' | 'branch' | 'confidence' | 'priority';
}
