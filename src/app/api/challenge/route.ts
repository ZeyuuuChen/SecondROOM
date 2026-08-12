import { NextResponse } from "next/server";

/**
 * Optional Claude-powered challenger. Game never depends on this —
 * local scenario evidence is the primary path for demos.
 */
export async function POST(request: Request) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    return NextResponse.json(
      {
        ok: false,
        fallback: true,
        message:
          "Evidence appears incomplete for a confident sign-off. The claim may overreach what is documented.",
      },
      { status: 200 }
    );
  }

  try {
    const body = (await request.json()) as {
      claim?: string;
      source?: string;
      evidence?: string;
    };

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 220,
        messages: [
          {
            role: "user",
            content: `You are a careful workplace analyst. In 2 short sentences, challenge this AI claim without revealing a final verdict of "wrong" or "right". Claim: ${body.claim ?? ""}. Source: ${body.source ?? ""}. Known notes: ${body.evidence ?? ""}`,
          },
        ],
      }),
    });

    if (!res.ok) {
      return NextResponse.json({
        ok: false,
        fallback: true,
        message:
          "Evidence appears insufficient to support the claim without more context.",
      });
    }

    const data = (await res.json()) as {
      content?: Array<{ type: string; text?: string }>;
    };
    const text =
      data.content?.find((c) => c.type === "text")?.text ??
      "A second review finds the support thinner than the confidence score suggests.";

    return NextResponse.json({ ok: true, message: text });
  } catch {
    return NextResponse.json({
      ok: false,
      fallback: true,
      message:
        "Secondary review unavailable. Rely on source inspection and context checks.",
    });
  }
}
