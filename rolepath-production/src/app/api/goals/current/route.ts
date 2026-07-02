import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const goalSchema = z.object({
  targetCount: z.number().int().min(1).max(100),
  weekStartDate: z.string().datetime()
});

export async function GET() {
  return NextResponse.json({
    goal: {
      targetCount: 5,
      weekStartDate: new Date().toISOString()
    }
  });
}

export async function PUT(request: NextRequest) {
  const json = await request.json();
  const parsed = goalSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid goal payload", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    goal: parsed.data
  });
}
