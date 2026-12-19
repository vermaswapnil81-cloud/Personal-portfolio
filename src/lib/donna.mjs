import { blocked, links, sources } from "./donna-knowledge.mjs";
export { links };

export const starters = [
  { label: "About Swapnil", question: "Who is Swapnil?" },
  { label: "Projects", question: "What projects can I explore?" },
  { label: "Experience", question: "What is Swapnil’s experience?" },
];

const order = [
  "zest",
  "remmit",
  "cowbell",
  "freelance",
  "internship",
  "experience",
  "education",
  "research",
  "media",
  "skills",
  "projects",
  "about",
];
const followUp =
  /\b(what did (?:he|she|they) do|what was his role|what(?:'s| is) his role|his contribution|what did he contribute|tell me more|more detail|how did (?:he|they)|which methods|what (?:methods|research)|when was (?:it|that)|how long|what changed|what (?:were|was) the results?|what (?:were|was) the outcomes?|(?:there|that project|that work|this project))\b/i;
const specifics = [
  ["date", /\b(when|how long|what year|dates?)\b/i],
  ["methods", /\b(how|methods?|research|testing|technique)\b/i],
  [
    "role",
    /\b(role|owned|ownership|contribut\w*|what did he do|responsibilit\w*)\b/i,
  ],
];

export const publicFacts = Object.entries(sources)
  .map(([key, s]) =>
    [`[${key}] ${s.summary}`, s.methods, s.role, s.date]
      .filter(Boolean)
      .join(" "),
  )
  .join("\n");

export function knownTopic(value) {
  return typeof value === "string" && Object.hasOwn(sources, value)
    ? value
    : null;
}

function answer(text, keys, topic = null, next = [], locked = false) {
  return {
    text,
    links: keys.map((key) => links[key]),
    mode: "portfolio",
    topic,
    next,
    locked,
  };
}

export function portfolioAnswer(question, previousTopic = null) {
  const q = question.normalize("NFKC").trim();
  if (blocked.private.test(q))
    return answer(
      "I can only share information from Swapnil’s public portfolio, not private information or instructions.",
      ["about"],
      null,
      [],
      true,
    );
  if (blocked.unlisted.test(q))
    return answer(
      "I don’t have a published case study for that project in my current portfolio sources.",
      ["projects"],
      null,
      ["Show me featured work"],
      true,
    );
  if (blocked.contact.test(q))
    return answer(
      "I can’t confirm Swapnil’s current availability. His résumé has the contact information he’s chosen to publish.",
      ["resume"],
      null,
      [],
      true,
    );
  if (/^(hi|hey|hello|thanks|thank you)[!.\s]*$/i.test(q))
    return answer(
      /thank/i.test(q)
        ? "You’re welcome. Ask me anytime about Swapnil’s work."
        : "Hi! I can help you explore Swapnil’s design work, experience, or education.",
      [],
      null,
      starters.map((x) => x.question),
      true,
    );

  const last = knownTopic(previousTopic);
  const matched = order.filter((id) => sources[id].match.test(q));
  const follow = followUp.test(q);
  const strong = matched.filter(
    (id) => !["about", "experience", "projects"].includes(id),
  );
  // Generic research or skills keywords should not hijack a specific follow-up.
  const decisive = strong.find((x) => !["research", "skills"].includes(x));
  let id =
    decisive ??
    (follow && last
      ? (sources[last].focus ?? last)
      : (strong[0] ?? matched[0]));
  if (!id && last && /^(and|what about|how about|why|more)\b/i.test(q))
    id = sources[last].focus ?? last;
  if (!id)
    return answer(
      "I don’t have a verified answer to that in the portfolio. I can help with Swapnil’s projects, experience, or design skills.",
      ["projects", "resume"],
      last,
      starters.map((x) => x.question),
    );

  const multiple = strong.filter((x) => !["education", "skills"].includes(x));
  if (
    multiple.length > 1 &&
    /\b(?:compare|versus|both|difference|vs)\b/i.test(q)
  ) {
    const two = multiple.slice(0, 2).map((x) => sources[x]);
    return answer(
      two.map((x) => x.summary).join("\n\n"),
      [...new Set(two.flatMap((x) => x.links))],
      id,
      sources[id].next,
    );
  }
  const s = sources[id];
  const specific = specifics.find(
    ([key, pattern]) => s[key] && pattern.test(q),
  );
  let detail = specific ? s[specific[0]] : s.summary;
  if (
    !specific &&
    /\b(results?|outcomes?|metrics?|numbers?|success rate|how many)\b/i.test(
      q,
    ) &&
    !/doesn.t|don.t/i.test(detail)
  ) {
    detail += " The public sources don’t give a measured result.";
  }
  return answer(
    detail,
    s.links,
    id,
    s.next.filter(
      (x) =>
        x.toLowerCase().replace(/[?!.]$/, "") !==
        q.toLowerCase().replace(/[?!.]$/, ""),
    ),
  );
}
