"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowCounterClockwise } from "@phosphor-icons/react/dist/csr/ArrowCounterClockwise";
import { ArrowDown } from "@phosphor-icons/react/dist/csr/ArrowDown";
import { ArrowUp } from "@phosphor-icons/react/dist/csr/ArrowUp";
import { ChatCircleDots } from "@phosphor-icons/react/dist/csr/ChatCircleDots";
import { X } from "@phosphor-icons/react/dist/csr/X";
import { portfolioAnswer, starters } from "../lib/donna.mjs";
import s from "./AskDonna.module.css";

export default function AskDonna() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [turns, setTurns] = useState([]);
  const [pending, setPending] = useState(false);
  const [awayFromEnd, setAwayFromEnd] = useState(false);
  const launcher = useRef(null);
  const closeButton = useRef(null);
  const feed = useRef(null);
  const field = useRef(null);
  const active = useRef(false);
  const topic = useRef(null);
  const followScroll = useRef(true);
  const next = turns.at(-1)?.response?.next ?? [];
  const shortcuts =
    turns.length && !pending && next.length
      ? next.map((question) => ({ label: question, question }))
      : turns.length
        ? []
        : starters;

  function goToLatest() {
    followScroll.current = true;
    setAwayFromEnd(false);
    feed.current?.scrollTo({
      top: feed.current.scrollHeight,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  function resetChat() {
    if (active.current) return;
    topic.current = null;
    followScroll.current = true;
    setAwayFromEnd(false);
    setQuestion("");
    setTurns([]);
    field.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (open) {
      closeButton.current?.focus({ preventScroll: true });
      followScroll.current = true;
      if (feed.current) feed.current.scrollTop = feed.current.scrollHeight;
    }
  }, [open]);

  useEffect(() => {
    if (followScroll.current && feed.current)
      feed.current.scrollTop = feed.current.scrollHeight;
  }, [turns, pending, open]);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  async function ask(raw) {
    const text = raw.trim().slice(0, 400);
    if (!text || active.current) return;
    active.current = true;
    followScroll.current = true;
    setAwayFromEnd(false);
    const previousTopic = topic.current;
    setQuestion("");
    setTurns((previous) => [...previous.slice(-39), { question: text }]);
    setPending(true);
    field.current?.focus({ preventScroll: true });
    let response = portfolioAnswer(text, previousTopic);
    try {
      const result = await fetch("/api/donna", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text, topic: previousTopic }),
        signal: AbortSignal.timeout(9000),
      });
      if (result.ok) {
        const payload = await result.json();
        if (typeof payload?.text === "string") response = payload;
      }
    } catch {
      // Portfolio answers remain available if the server cannot be reached.
    } finally {
      active.current = false;
      setPending(false);
    }
    topic.current = response.topic ?? (response.locked ? previousTopic : null);
    setTurns((previous) => [
      ...previous.slice(0, -1),
      { question: text, response },
    ]);
  }

  return (
    <aside
      className={s.shell}
      aria-label="Portfolio assistant"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.stopPropagation();
          close();
        }
      }}
    >
      {open && (
        <section
          id="donna-panel"
          className={s.panel}
          aria-labelledby="donna-title"
        >
          <header className={s.header}>
            <span className={s.avatar} aria-hidden="true">
              <ChatCircleDots size={23} weight="fill" />
            </span>
            <div className={s.heading}>
              <h2 id="donna-title">Ask Donna</h2>
              <p>PORTFOLIO ASSISTANT</p>
            </div>
            {turns.length > 0 && (
              <button
                type="button"
                onClick={resetChat}
                disabled={pending}
                className={s.close}
                aria-label="Clear conversation"
                title="Clear conversation"
              >
                <ArrowCounterClockwise size={18} />
              </button>
            )}
            <button
              ref={closeButton}
              type="button"
              onClick={close}
              className={s.close}
              aria-label="Close Ask Donna"
            >
              <X size={20} />
            </button>
          </header>
          <div className={s.feedWrap}>
            <div
              ref={feed}
              className={s.feed}
              onScroll={(event) => {
                const e = event.currentTarget;
                const near = e.scrollHeight - e.clientHeight - e.scrollTop < 45;
                followScroll.current = near;
                setAwayFromEnd(!near);
              }}
              role="log"
              aria-label="Conversation with Donna"
              aria-live="polite"
              aria-relevant="additions text"
              tabIndex={0}
            >
              <div className={s.assistant}>
                <p>
                  Hi, I’m Donna. I can help you get to know Swapnil’s work, from
                  his UX research to the interfaces he’s designed.
                </p>
              </div>
              {turns.map((turn, i) => (
                <div key={i} className={s.turn}>
                  <div className={s.visitor}>
                    <span className={s.sr}>You: </span>
                    {turn.question}
                  </div>
                  {turn.response && (
                    <div className={s.assistant}>
                      <p>
                        <span className={s.sr}>Donna: </span>
                        {turn.response.text}
                      </p>
                      {!!turn.response.links?.length && (
                        <div className={s.links}>
                          {turn.response.links.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              onClick={() => {
                                if (link.href.startsWith("/#")) setOpen(false);
                              }}
                            >
                              {link.label} <span aria-hidden="true">↗</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
              {pending && (
                <p className={s.typing}>
                  <span className={s.sr}>Donna is replying.</span>
                  <span aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </p>
              )}
            </div>
            {awayFromEnd && (
              <button className={s.latest} type="button" onClick={goToLatest}>
                <ArrowDown size={14} /> Latest reply
              </button>
            )}
          </div>
          <div className={s.footer}>
            {!!shortcuts.length && (
              <div className={s.starters} aria-label="Suggested questions">
                {shortcuts.map(({ label, question }) => (
                  <button
                    key={label}
                    type="button"
                    disabled={pending}
                    onClick={() => ask(question)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
            <form
              className={s.form}
              onSubmit={(event) => {
                event.preventDefault();
                ask(question);
              }}
            >
              <label htmlFor="donna-question" className={s.sr}>
                Ask about Swapnil
              </label>
              <input
                ref={field}
                id="donna-question"
                placeholder="Ask about Swapnil…"
                autoComplete="off"
                maxLength={400}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                aria-describedby="donna-note"
              />
              <button
                type="submit"
                disabled={pending || !question.trim()}
                aria-label="Send question"
              >
                <ArrowUp size={19} weight="bold" />
              </button>
            </form>
            <p id="donna-note" className={s.note}>
              Portfolio and résumé only. In live AI mode, questions are sent to
              OpenAI. Don’t share private details.
            </p>
          </div>
        </section>
      )}
      <button
        ref={launcher}
        type="button"
        className={s.launcher}
        aria-expanded={open}
        aria-controls={open ? "donna-panel" : undefined}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <span aria-hidden="true">✦</span>
        {open ? "Close chat" : "Search about Swapnil’s projects, resume....."}
      </button>
    </aside>
  );
}
