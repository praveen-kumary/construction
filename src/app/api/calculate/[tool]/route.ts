import { NextResponse } from 'next/server';
import { CALCULATORS, type CalcFormulaInputs } from '@/lib/calculators';
import { FALLBACK_CONTEXT } from '@/lib/world-awareness';

export async function POST(req: Request, context: { params: Promise<{ tool: string }> }) {
  try {
    const { tool } = await context.params;
    const body = await req.json() as CalcFormulaInputs;

    const calculator = CALCULATORS.find(c => c.slug === tool);
    if (!calculator) {
      return NextResponse.json({ error: "Calculator not found" }, { status: 404 });
    }

    // Validate required inputs
    for (const input of calculator.inputs) {
      if (input.required && body[input.id] === undefined) {
        return NextResponse.json({ error: `Missing required parameter: ${input.id}` }, { status: 400 });
      }
    }

    // Execute the core metric calculation
    const rawOutputs = calculator.formula_fn(body, FALLBACK_CONTEXT);

    const apiResponse = {
      calculator: calculator.name,
      standard_ref: calculator.standard_ref,
      confidence_pct: calculator.confidence_pct,
      timestamp: new Date().toISOString(),
      inputs_received: body,
      results: rawOutputs,
      meta: {
        disclaimer: "These metrics are algorithmic estimates. Verify with a licensed structural engineer."
      }
    };

    return NextResponse.json(apiResponse);

  } catch {
    return NextResponse.json({ error: "Calculation framework error" }, { status: 500 });
  }
}

export async function GET(req: Request, context: { params: Promise<{ tool: string }> }) {
  // GET endpoint returns schema definitions for developers to dynamically build UIs
  const { tool } = await context.params;
  const calculator = CALCULATORS.find(c => c.slug === tool);
  
  if (!calculator) {
    return NextResponse.json({ error: "Calculator not found" }, { status: 404 });
  }

  return NextResponse.json({
    id: calculator.id,
    name: calculator.name,
    description: calculator.description,
    schema: {
      inputs: calculator.inputs,
      outputs: calculator.outputs
    }
  });
}
