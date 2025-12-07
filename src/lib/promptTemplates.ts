// Prompt Templates Library
// Real, useful templates for common prompt engineering use cases

export interface PromptTemplate {
    id: string;
    category: 'writing' | 'code' | 'creative' | 'analysis' | 'business';
    title: string;
    description: string;
    prompt: string;
    tags: string[];
    popularity: number; // 1-100 for sorting
}

export const promptTemplates: PromptTemplate[] = [
    // WRITING
    {
        id: 'blog-post',
        category: 'writing',
        title: 'Blog Post',
        description: 'Write an engaging blog post on any topic',
        prompt: 'Write a comprehensive blog post about [TOPIC]. Include an attention-grabbing introduction, 3-5 main sections with subheadings, practical examples, and a conclusion with a call-to-action. Target audience: [AUDIENCE]. Tone: [conversational/professional/casual].',
        tags: ['content', 'marketing', 'SEO'],
        popularity: 95,
    },
    {
        id: 'email-professional',
        category: 'writing',
        title: 'Professional Email',
        description: 'Craft a polished business email',
        prompt: 'Write a professional email to [RECIPIENT] regarding [SUBJECT]. The email should be [formal/semi-formal/friendly] and achieve the goal of [GOAL]. Include a clear subject line, greeting, body with key points, and professional sign-off.',
        tags: ['business', 'communication'],
        popularity: 90,
    },
    {
        id: 'resume-bullet',
        category: 'writing',
        title: 'Resume Bullet Points',
        description: 'Transform job duties into impactful achievements',
        prompt: 'Transform this job responsibility into 3-5 powerful resume bullet points using the STAR method (Situation, Task, Action, Result). Include quantifiable metrics where possible. Role: [JOB TITLE]. Responsibility: [DESCRIPTION].',
        tags: ['career', 'professional'],
        popularity: 85,
    },
    {
        id: 'product-description',
        category: 'writing',
        title: 'Product Description',
        description: 'Create compelling product copy that sells',
        prompt: 'Write a compelling product description for [PRODUCT NAME]. Highlight key features, benefits, and unique selling points. Target customer: [CUSTOMER PERSONA]. Include emotional triggers and a clear value proposition. Format: [short/medium/long].',
        tags: ['ecommerce', 'marketing', 'sales'],
        popularity: 80,
    },

    // CODE
    {
        id: 'code-debug',
        category: 'code',
        title: 'Debug Code',
        description: 'Find and fix bugs in your code',
        prompt: 'Debug the following code. Identify all bugs, explain why each is a problem, and provide the corrected code with comments explaining the fixes. Language: [LANGUAGE].\n\n```\n[YOUR CODE HERE]\n```\n\nError message (if any): [ERROR]',
        tags: ['debugging', 'development'],
        popularity: 95,
    },
    {
        id: 'code-refactor',
        category: 'code',
        title: 'Refactor Code',
        description: 'Improve code quality and maintainability',
        prompt: 'Refactor the following code to improve [readability/performance/maintainability]. Apply best practices, add appropriate comments, and explain the changes made. Maintain the same functionality.\n\n```[LANGUAGE]\n[YOUR CODE HERE]\n```',
        tags: ['refactoring', 'best-practices'],
        popularity: 88,
    },
    {
        id: 'code-explain',
        category: 'code',
        title: 'Explain Code',
        description: 'Get a clear explanation of complex code',
        prompt: 'Explain this code in detail. Break down what each section does, the overall purpose, any algorithms used, and potential edge cases. Explain it as if teaching a [beginner/intermediate/advanced] developer.\n\n```[LANGUAGE]\n[YOUR CODE HERE]\n```',
        tags: ['learning', 'documentation'],
        popularity: 85,
    },
    {
        id: 'api-design',
        category: 'code',
        title: 'Design API Endpoint',
        description: 'Create RESTful API specifications',
        prompt: 'Design a RESTful API endpoint for [FUNCTIONALITY]. Include: HTTP method, endpoint URL, request body schema, response schema (success and error), authentication requirements, and example curl command. Follow REST best practices.',
        tags: ['API', 'backend', 'REST'],
        popularity: 75,
    },

    // CREATIVE
    {
        id: 'brainstorm',
        category: 'creative',
        title: 'Brainstorm Ideas',
        description: 'Generate creative ideas for any project',
        prompt: 'Generate 10 creative and innovative ideas for [PROJECT/GOAL]. For each idea, provide: a catchy name, brief description (2-3 sentences), potential challenges, and why it could work. Think outside the box and include both conventional and unconventional approaches.',
        tags: ['ideation', 'creativity'],
        popularity: 90,
    },
    {
        id: 'social-post',
        category: 'creative',
        title: 'Social Media Post',
        description: 'Create engaging social content',
        prompt: 'Create a [Twitter/LinkedIn/Instagram] post about [TOPIC]. Make it engaging, include relevant hashtags, and optimize for the platform\'s algorithm. Tone: [professional/casual/humorous]. Goal: [engagement/awareness/conversion]. Include a strong hook in the first line.',
        tags: ['social-media', 'marketing'],
        popularity: 88,
    },
    {
        id: 'story-outline',
        category: 'creative',
        title: 'Story Outline',
        description: 'Create a compelling narrative structure',
        prompt: 'Create a detailed story outline for a [GENRE] story about [PREMISE]. Include: protagonist details, antagonist/conflict, 3-act structure breakdown, key plot points, character arcs, and suggested themes. Target length: [short story/novella/novel].',
        tags: ['fiction', 'storytelling'],
        popularity: 75,
    },
    {
        id: 'ad-copy',
        category: 'creative',
        title: 'Ad Copy',
        description: 'Write converting advertisement copy',
        prompt: 'Write compelling ad copy for [PRODUCT/SERVICE]. Create 3 variations: one focusing on features, one on benefits, and one on emotional appeal. Include headline, body copy, and CTA for each. Platform: [Facebook/Google/LinkedIn]. Character limit: [LIMIT].',
        tags: ['advertising', 'marketing', 'conversion'],
        popularity: 82,
    },

    // ANALYSIS
    {
        id: 'summarize',
        category: 'analysis',
        title: 'Summarize Text',
        description: 'Get concise summaries of long content',
        prompt: 'Summarize the following text in [NUMBER] bullet points, capturing the key ideas, main arguments, and conclusions. Highlight any data or statistics mentioned. Then provide a one-paragraph executive summary.\n\n[TEXT TO SUMMARIZE]',
        tags: ['summary', 'research'],
        popularity: 95,
    },
    {
        id: 'compare-analyze',
        category: 'analysis',
        title: 'Compare & Analyze',
        description: 'Get structured comparisons of options',
        prompt: 'Compare and analyze [OPTION A] vs [OPTION B] for [USE CASE]. Create a structured comparison covering: features, pros/cons, pricing (if applicable), best use cases, and recommendation. Present in a clear format with a final verdict.',
        tags: ['comparison', 'decision-making'],
        popularity: 85,
    },
    {
        id: 'research-topic',
        category: 'analysis',
        title: 'Research Topic',
        description: 'Get comprehensive research on any topic',
        prompt: 'Provide comprehensive research on [TOPIC]. Include: definition and background, current state/trends, key players/stakeholders, challenges and opportunities, future outlook, and 5 key takeaways. Cite specific examples and data where possible.',
        tags: ['research', 'learning'],
        popularity: 80,
    },
    {
        id: 'pros-cons',
        category: 'analysis',
        title: 'Pros & Cons List',
        description: 'Balanced analysis of any decision',
        prompt: 'Create a detailed pros and cons analysis for [DECISION/OPTION]. List at least 5 pros and 5 cons, with brief explanations for each. Consider short-term and long-term implications. Conclude with a balanced recommendation based on the trade-offs.',
        tags: ['decision-making', 'analysis'],
        popularity: 78,
    },

    // BUSINESS
    {
        id: 'meeting-agenda',
        category: 'business',
        title: 'Meeting Agenda',
        description: 'Create structured meeting agendas',
        prompt: 'Create a meeting agenda for a [MEETING TYPE] meeting. Duration: [TIME]. Attendees: [ROLES]. Topics to cover: [TOPICS]. Include time allocations, discussion points, desired outcomes, and action items template. Add an icebreaker if appropriate.',
        tags: ['meetings', 'productivity'],
        popularity: 75,
    },
    {
        id: 'project-brief',
        category: 'business',
        title: 'Project Brief',
        description: 'Create comprehensive project documentation',
        prompt: 'Create a project brief for [PROJECT NAME]. Include: project overview, objectives and success metrics, scope (in and out), stakeholders, timeline with milestones, budget considerations, risks and mitigation, and next steps. Format for easy scanning.',
        tags: ['project-management', 'documentation'],
        popularity: 72,
    },
    {
        id: 'feedback-request',
        category: 'business',
        title: 'Feedback Request',
        description: 'Ask for constructive feedback professionally',
        prompt: 'Write a professional request for feedback on [WORK/PROJECT]. Specify: what type of feedback you need (high-level/detailed), specific areas to focus on, context the reviewer needs, timeline for response, and how you plan to use the feedback.',
        tags: ['communication', 'professional'],
        popularity: 68,
    },
    {
        id: 'status-update',
        category: 'business',
        title: 'Status Update',
        description: 'Write clear project status reports',
        prompt: 'Write a status update for [PROJECT/TEAM]. Include: summary of progress since last update, completed items, items in progress, blockers or risks, help needed, and next steps. Keep it concise but comprehensive. Audience: [leadership/peers/stakeholders].',
        tags: ['reporting', 'communication'],
        popularity: 70,
    },
];

export const categories = [
    { id: 'all', label: 'All Templates', icon: '📚' },
    { id: 'writing', label: 'Writing', icon: '✍️' },
    { id: 'code', label: 'Code', icon: '💻' },
    { id: 'creative', label: 'Creative', icon: '🎨' },
    { id: 'analysis', label: 'Analysis', icon: '📊' },
    { id: 'business', label: 'Business', icon: '💼' },
];

export function getTemplatesByCategory(category: string): PromptTemplate[] {
    if (category === 'all') {
        return [...promptTemplates].sort((a, b) => b.popularity - a.popularity);
    }
    return promptTemplates
        .filter(t => t.category === category)
        .sort((a, b) => b.popularity - a.popularity);
}

export function searchTemplates(query: string): PromptTemplate[] {
    const lower = query.toLowerCase();
    return promptTemplates.filter(t =>
        t.title.toLowerCase().includes(lower) ||
        t.description.toLowerCase().includes(lower) ||
        t.tags.some(tag => tag.toLowerCase().includes(lower))
    );
}
