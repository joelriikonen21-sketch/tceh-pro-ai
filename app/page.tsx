"use client";

import { FormEvent, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hei! Olen TCEH PRO AI. Mitä haluaisit tehdä tänään?" }
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;

    const updated: Message[] = [...messages, { role: "user", content: text }];
    setMessages(updated);
    setInput("");
    setError("");
    setBusy(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updated.slice(-20) })
      });

      const data: { reply?: string; error?: string } = await response.json();
      if (!response.ok) throw new Error(data.error || `Pyyntö epäonnistui (${response.status}).`);
      setMessages([...updated, { role: "assistant", content: data.reply || "En saanut vastausta." }]);
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Yhteys epäonnistui.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="page">
      <header className="header">
        <div className="logo">T</div>
        <div><div className="brand">TCEH PRO</div><div className="muted small">AI 2.0</div></div>
        <a className="status" href="/api/health">Tarkista API-yhteys</a>
      </header>

      <section className="hero">
        <p className="eyebrow">OMA TEKOÄLYALUSTA</p>
        <h1>Terve! Mitä voin auttaa tekemään?</h1>
        <p className="muted intro">Keskustele TCEH PRO AI:n kanssa suomeksi.</p>
      </section>

      <section className="chat">
        <div className="chatTitle">
          <div><strong>TCEH PRO AI</strong><div className="muted small">Tekstikeskustelu</div></div>
          <span className="online">●</span>
        </div>
        <div className="messages" aria-live="polite">
          {messages.map((message, index) => (
            <article key={index} className={`message ${message.role}`}>
              <div className="who">{message.role === "user" ? "Sinä" : "TCEH PRO AI"}</div>
              <p>{message.content}</p>
            </article>
          ))}
          {busy && <article className="message assistant"><div className="who">TCEH PRO AI</div><p>Vastaan…</p></article>}
        </div>
        {error && <div className="error" role="alert">{error}</div>}
        <form className="composer" onSubmit={sendMessage}>
          <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Kirjoita viestisi…" aria-label="Kirjoita viesti" maxLength={8000} />
          <button type="submit" disabled={busy || !input.trim()}>{busy ? "Hetki…" : "Lähetä"}</button>
        </form>
        <p className="hint">API-avain käsitellään palvelimella. Sitä ei lähetetä selaimelle.</p>
      </section>

      <footer>
        Tämä on TCEH PRO AI:n tekninen aloitusversio. Kirjautuminen, maksut,
        käyttörajat, tietokanta, tiedostotallennus ja äänitoiminnot eivät vielä sisälly tähän pakettiin.
      </footer>
    </main>
  );
}
