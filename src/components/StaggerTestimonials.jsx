"use client";

import { useState } from "react";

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

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  function shift(delta) {
    setIndex(
      (current) =>
        (current + delta + testimonials.length) % testimonials.length,
    );
  }
  return (
    <section className="quotes" aria-label="Testimonials">
      <h2>What people say!</h2>
      <div className="stack" aria-live="polite">
        {testimonials.map(({ id, text, by }, i) => (
          <figure key={id} aria-hidden={index !== i}>
            <blockquote>“{text}”</blockquote>
            <p className="quote-author">{by}</p>
            {[1, 2].map((offset) => {
              const next = testimonials[(i + offset) % testimonials.length];
              return (
                <div className="extra-quote" key={next.id}>
                  <blockquote>“{next.text}”</blockquote>
                  <p className="quote-author">{next.by}</p>
                </div>
              );
            })}
          </figure>
        ))}
      </div>
      <div className="controls">
        <button aria-label="Previous testimonial" onClick={() => shift(-1)}>
          ←
        </button>
        {index + 1} / {testimonials.length}
        <button aria-label="Next testimonial" onClick={() => shift(1)}>
          →
        </button>
      </div>
    </section>
  );
}
