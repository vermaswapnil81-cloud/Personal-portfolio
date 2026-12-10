"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ChatCircleDots, X } from "@phosphor-icons/react";
import { portfolioAnswer, starters } from "../lib/donna.mjs";
import s from "./AskDonna.module.css";

export default function AskDonna() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [turns, setTurns] = useState([]);
  const [pending, setPending] = useState(false);
  const launcher = useRef(null);
  const closeButton = useRef(null);
  const feed = useRef(null);
  const field = useRef(null);
  const active = useRef(false);

  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  useEffect(() => {
    if (feed.current) feed.current.scrollTop = feed.current.scrollHeight;
  }, [turns, pending, open]);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  async function ask(raw) {
    const text = raw.trim().slice(0, 400);
    if (!text || active.current) return;
    active.current = true;
    setQuestion("");
    setTurns(previous => [...previous, { question: text }]);
    setPending(true);
    field.current?.focus();
    let response = portfolioAnswer(text);
    try {
      const result = await fetch("/api/donna", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
        signal: AbortSignal.timeout(9000),
      });
      if (result.ok) response = await result.json();
    } catch {
      // Portfolio answers remain available if the server cannot be reached.
    } finally {
      active.current = false;
      setPending(false);
    }
    setTurns(previous => [...previous.slice(0, -1), { question: text, response }]);
  }

  return (
    <aside className={s.shell} aria-label="Portfolio assistant"
      onKeyDown={event => {
        if (open && event.key === "Escape") { event.stopPropagation(); close(); }
      }}>
      {open && (
        <section id="donna-panel" className={s.panel}
          aria-labelledby="donna-title">
          <header className={s.header}>
            <span className={s.avatar} aria-hidden="true"><ChatCircleDots size={23} weight="fill" /></span>
            <div className={s.heading}>
              <h2 id="donna-title">Ask Donna</h2>
              <p>SWAPNIL VERMA · PORTFOLIO GUIDE</p>
            </div>
            <button ref={closeButton} type="button" onClick={close} className={s.close} aria-label="Close Ask Donna">
              <X size={20} />
            </button>
          </header>
          <div ref={feed} className={s.feed} role="log" aria-label="Conversation with Donna" aria-live="polite" aria-relevant="additions text" tabIndex={0}>
            <div className={s.assistant}>
              <p>Hi, I’m Donna. Ask me about Swapnil, his projects, or his design experience.</p>
            </div>
            {turns.map((turn, i) => (
              <div key={i} className={s.turn}>
                <div className={s.visitor}><span className={s.sr}>You: </span>{turn.question}</div>
                {turn.response && <div className={s.assistant}>
                  <p><span className={s.sr}>Donna: </span>{turn.response.text}</p>
                  {!!turn.response.links?.length && <div className={s.links}>
                    {turn.response.links.map(link => (
                      <a key={link.href} href={link.href} onClick={() => {
                        if (link.href.startsWith("/#")) setOpen(false);
                      }}>{link.label} <span aria-hidden="true">↗</span></a>
                    ))}
                  </div>}
                </div>}
              </div>
            ))}
            {pending && <p className={s.pending}>Donna is replying…</p>}
          </div>
          <div className={s.footer}>
            <div className={s.starters} aria-label="Suggested questions">
              {starters.map(({ label, question }) =>
                <button key={label} type="button" disabled={pending} onClick={() => ask(question)}>{label}</button>
              )}
            </div>
            <form className={s.form} onSubmit={event => { event.preventDefault(); ask(question); }}>
              <label htmlFor="donna-question" className={s.sr}>Ask about Swapnil</label>
              <input ref={field} id="donna-question" placeholder="Ask about Swapnil…" autoComplete="off"
                maxLength={400} value={question} onChange={e => setQuestion(e.target.value)} aria-describedby="donna-note" />
              <button type="submit" disabled={pending || !question.trim()} aria-label="Send question"><ArrowUp size={19} weight="bold" /></button>
            </form>
            <p id="donna-note" className={s.note}>Public portfolio only. Please don’t enter private information.</p>
          </div>
        </section>
      )}
      <button ref={launcher} type="button" className={s.launcher} aria-expanded={open}
        aria-controls={open ? "donna-panel" : undefined} onClick={() => open ? close() : setOpen(true)}>
        <ChatCircleDots size={22} weight="fill" aria-hidden="true" />
        <span>Ask Donna</span>
      </button>
    </aside>
  );
}
