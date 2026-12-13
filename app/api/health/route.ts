import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  const configured = Boolean(process.env.OPENAI_API_KEY?.trim());
  const model = process.env.OPENAI_MODEL?.trim() || "gpt-6-luna";

  return NextResponse.json({
    ok: true,
    apiKeyConfigured: configured,
    model,
    note: configured
      ? "API-avain löytyy palvelimen asetuksista. Avaimen kelvollisuus varmistuu vasta chat-testissä."
      : "OPENAI_API_KEY puuttuu palvelimen asetuksista."
  });
}
