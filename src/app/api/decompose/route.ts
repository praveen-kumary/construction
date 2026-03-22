import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { CALCULATORS } from '@/lib/calculators';
import { FALLBACK_CONTEXT } from '@/lib/world-awareness';

type DecomposeRequest = {
  prompt?: string;
  context?: {
    country?: string;
    unit_system?: string;
  };
};

export async function POST(req: Request) {
  try {
    const { prompt, context } = (await req.json()) as DecomposeRequest;

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "AI decomposition is unavailable until ANTHROPIC_API_KEY is configured." },
        { status: 503 },
      );
    }

    const anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });

    const resolvedContext = {
      country: context?.country || FALLBACK_CONTEXT.country,
      unit_system: context?.unit_system || FALLBACK_CONTEXT.unit_system,
    };

    const systemPrompt = `
      You are BuildCalcPRO's AI Decomposer — the brain behind the world's most comprehensive construction calculator suite.
      Your job is to read a user's natural language construction project description and break it down into a sequence of specific calculations.
      
      Available Calculators:
      ${CALCULATORS.map(c => `- ${c.slug}: ${c.description} (Inputs: ${c.inputs.map(i => i.id).join(', ')})`).join('\n')}

      Context given by IP detection:
      Country: ${resolvedContext.country}, Unit System: ${resolvedContext.unit_system}

      Analyze the prompt and RETURN ONLY A RAW JSON ARRAY of objects representing the calculators needed, in execution order.
      Format:
      [
        {
          "calculator_slug": "concrete-volume-calculator",
          "reasoning": "Need base concrete volume first",
          "inputs": { "length": 10, "width": 10, "thickness": 0.15 } // Guess smart defaults based on the prompt if exact dimensions are missing.
        }
      ]
      DO NOT INCLUDE markdown backticks. RETURN PURE JSON.
    `;

    const msg = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1500,
      temperature: 0,
      system: systemPrompt,
      messages: [{ role: "user", content: prompt }]
    });

    const firstBlock = msg.content[0];
    const rawJson = firstBlock?.type === "text" ? firstBlock.text : "[]";
    const parsed = JSON.parse(rawJson);
    return NextResponse.json(parsed);

  } catch (error) {
    console.error("AI Decomposer Error:", error);
    return NextResponse.json({ error: "Failed to process project description." }, { status: 500 });
  }
}
