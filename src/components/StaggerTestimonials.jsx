"use client";

import { useState, useEffect, useRef } from "react";

const testimonials = [
  {
    id: 1,
    initials: "LS",
    text: "Swapnil has that rare mix of curiosity and taste. He questions ideas and makes the process feel effortless.",
    by: "Lakshay Saini — Batchmate @ DITU",
  },
  {
    id: 2,
    initials: "BM",
    text: "He exhibits dedication and commitment in his work. His thoughtful approach makes every collaboration meaningful.",
    by: "Bhishti Mondal — VP @ NRI FT",
  },
  {
    id: 3,
    initials: "PK",
    text: "Swapnil has a great eye for detail and a calm, thoughtful way of working that makes collaboration easy.",
    by: "Prajal Kashyap — Designing @ Samsung",
  },
  {
    id: 4,
    initials: "WM",
    text: "He is sincere and driven, always pushing his ideas to be more refined and meaningful.",
    by: "Wrircha Mishra — HOD UXD, MITID",
  },
  {
    id: 5,
    initials: "AR",
    text: "His visual thinking and attention to detail make every project feel polished and intentional.",
    by: "Anurag Rawat — Creative Collaborator",
  },
];

function Card({ item }) {
  const [name, role] = item.by.split(" — ");
  return (
    <figure className="voice-card">
      <blockquote>{item.text}</blockquote>
      <figcaption>
        <span className="voice-avatar" aria-hidden="true">
          {item.initials}
        </span>
        <div>
          <cite>{name}</cite>
          <small>{role}</small>
        </div>
      </figcaption>
    </figure>
  );
}

const columns = [
  { speed: 30, hover: 15, offset: 0 },
  { speed: 50, hover: 25, offset: 2 },
  { speed: 35, hover: 17, offset: 4 },
];

function Column({ speed, hover, offset, paused }) {
  const track = useRef(null);
  const playback = useRef(null);
  useEffect(() => {
    const element = track.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function update() {
      if (!playback.current) return;
      if (visible && !paused && !reduced.matches) playback.current.play();
      else playback.current.pause();
    }
    function measure() {
      const distance = element.offsetHeight / 2;
      const previous = playback.current;
      const progress =
        previous?.effect.getComputedTiming().progress ??
        (offset === 2 ? 0.085 : 0.014);
      previous?.cancel();
      playback.current = null;
      if (!distance || reduced.matches) return;
      const duration = (distance * 1000) / speed;
      const animation = element.animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-50%)" }],
        { duration, iterations: Infinity, easing: "linear" },
      );
      animation.currentTime = progress * duration;
      playback.current = animation;
      update();
    }
    const resize = new ResizeObserver(measure);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    resize.observe(element);
    observer.observe(element.parentElement);
    reduced.addEventListener("change", measure);
    return () => {
      reduced.removeEventListener("change", measure);
      resize.disconnect();
      observer.disconnect();
      playback.current?.cancel();
      playback.current = null;
    };
  }, [speed, offset, paused]);
  const items = testimonials
    .slice(offset)
    .concat(testimonials.slice(0, offset));
  return (
    <div
      className="voice-column"
      aria-hidden={offset !== 0}
      onMouseEnter={() => playback.current?.updatePlaybackRate(hover / speed)}
      onMouseLeave={() => playback.current?.updatePlaybackRate(1)}
    >
      <div className="voice-track" ref={track}>
        {[0, 1].map((copy) => (
          <div key={copy} className="voice-group" aria-hidden={copy === 1}>
            {items.map((item) => (
              <Card key={item.id} item={item} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="quotes" aria-labelledby="testimonials-title">
      <div className="quote-intro">
        <span>Testimonials</span>
        <h2 id="testimonials-title">What people say</h2>
        <p>Notes from people I’ve worked with.</p>
      </div>
      <div className="voice-window" id="voices" data-paused={paused}>
        {columns.map((column) => (
          <Column key={column.offset} {...column} paused={paused} />
        ))}
      </div>
      <button
        type="button"
        className="motion-toggle"
        aria-controls="voices"
        onClick={() => setPaused((value) => !value)}
      >
        <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
        {paused ? "Resume" : "Pause"}
      </button>
    </section>
  );
}
