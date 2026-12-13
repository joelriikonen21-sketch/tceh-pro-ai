import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY puuttuu Vercelin Environment Variables -asetuksista. Lisää avain palvelimelle ja tee uusi deployment." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Pyyntö ei sisältänyt kelvollista JSON-tietoa." }, { status: 400 });
  }

  const rawMessages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0 || rawMessages.length > 20) {
    return NextResponse.json({ error: "Lähetä 1–20 keskusteluviestiä." }, { status: 400 });
  }

  const messages: ChatMessage[] = [];
  for (const item of rawMessages) {
    const message = item as { role?: unknown; content?: unknown };
    if (
      (message.role !== "user" && message.role !== "assistant") ||
      typeof message.content !== "string" ||
      !message.content.trim() ||
      message.content.length > 8000
    ) {
      return NextResponse.json({ error: "Viestin muoto ei kelpaa." }, { status: 400 });
    }
    messages.push({ role: message.role, content: message.content });
  }

  const model = process.env.OPENAI_MODEL?.trim() || "gpt-6-luna";

  try {
    const client = new OpenAI({ apiKey });
    const response = await client.responses.create({
      model,
      instructions: "Olet TCEH PRO AI, ystävällinen ja avulias suomenkielinen tekoälyavustaja. Vastaa selkeästi käyttäjän kielellä.",
      input: messages,
      max_output_tokens: 1000,
      store: false
    });

    const reply = response.output_text?.trim();
    if (!reply) {
      return NextResponse.json({ error: "OpenAI vastasi, mutta vastaustekstiä ei saatu." }, { status: 502 });
    }
    return NextResponse.json({ reply });
  } catch (error: unknown) {
    const apiError = error as { status?: number };
    if (apiError.status === 401) {
      return NextResponse.json({ error: "OpenAI hylkäsi API-avaimen (401). Tarkista, että OPENAI_API_KEY sisältää OpenAI Platformista luodun Secret API key -avaimen." }, { status: 401 });
    }
    if (apiError.status === 403) {
      return NextResponse.json({ error: "OpenAI esti pyynnön (403). Tarkista API-projektin käyttöoikeudet ja mallin saatavuus." }, { status: 403 });
    }
    if (apiError.status === 404) {
      return NextResponse.json({ error: `Mallia ${model} ei löytynyt tai tilillä ei ole siihen pääsyä. Tarkista OPENAI_MODEL.` }, { status: 404 });
    }
    if (apiError.status === 429) {
      return NextResponse.json({ error: "OpenAI API:n käyttöraja tai laskutusraja tuli vastaan. Tarkista API-tilin Billing ja Limits." }, { status: 429 });
    }
    return NextResponse.json({ error: "Tekoälypyyntö epäonnistui. Tarkista Vercelin Function Logs -lokit." }, { status: 502 });
  }
}
