import { NextResponse } from "next/server";

/**
 * Optional Claude assist for post-round explanations.
 * The game never depends on this — local scenarios always work.
 */
export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      ok: false,
      fallback: true,
      message:
        "No ANTHROPIC_API_KEY configured. Using local scenario explanations.",
    });
  }

  try {
    const body = (await request.json()) as {
      claim?: string;
      evidence?: string;
    };

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 220,
        messages: [
          {
            role: "user",
            content: `In 2 short sentences for a live demo, explain the trust lesson here without saying "AI is wrong" bluntly.\nClaim: ${body.claim ?? ""}\nEvidence: ${body.evidence ?? ""}`,
          },
        ],
      }),
    });

    if (!res.ok) {
      return NextResponse.json({
        ok: false,
        fallback: true,
        message: "Claude API unavailable. Using local explanation.",
      });
    }

    const data = (await res.json()) as {
      content?: Array<{ type: string; text?: string }>;
    };
    const text =
      data.content?.find((c) => c.type === "text")?.text ??
      "Check the evidence before you sign off.";

    return NextResponse.json({ ok: true, fallback: false, text });
  } catch {
    return NextResponse.json({
      ok: false,
      fallback: true,
      message: "Claude API error. Using local explanation.",
    });
  }
}
