import { NextRequest, NextResponse } from "next/server";
export async function POST(req: NextRequest) {
  try {
    const { genre, campaignLength, partySize, tone } = await req.json();
    const prompt = `You are a TTRPG game master. Create a complete TTRPG campaign outline:
- **Genre:** ${genre}
- **Campaign Length:** ${campaignLength}
- **Party Size:** ${partySize} players
- **Tone:** ${tone}

Include: 1) Campaign Pitch & Premise, 2) Major Factions & NPCs (with personality), 3) Arc-by-Arc Story Breakdown, 4) Key Locations, 5) Encounter Ideas, 6) Magic Items & Rewards, 7) Resolution & Endgame. Be immersive and creative.`;
    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "deepseek-chat", messages: [
        { role: "system", content: "You are a creative TTRPG game master with decades of experience." },
        { role: "user", content: prompt }
      ], temperature: 0.9, max_tokens: 2000 }),
    });
    if (!response.ok) return NextResponse.json({ error: await response.text() }, { status: response.status });
    const data = await response.json();
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || "No response." });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Unknown error" }, { status: 500 });
  }
}
