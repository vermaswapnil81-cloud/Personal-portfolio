export const links = {
  about: { label: "About Swapnil", href: "/#who-am-i" },
  projects: { label: "Featured work", href: "/#featured-work" },
  resume: { label: "Read résumé (PDF)", href: "/Resume.pdf" },
};

export const starters = [
  { label: "About Swapnil", question: "Who is Swapnil?" },
  { label: "Projects", question: "What projects can I explore?" },
  { label: "Experience", question: "What is Swapnil’s experience?" },
];

const about = "Swapnil Verma is a UI/UX designer and aspiring product designer. His portfolio lists UI/UX design, user research, prototyping and visual storytelling as areas of expertise.";
const education = "His résumé lists a Bachelor of Design in User Experience and User Interface at DIT University, 2024–2028.";
const internship = "Swapnil’s résumé lists a UI/UX Design internship at Narangy Design from February to April 2025. He worked on web and mobile interfaces, user research and usability testing, Figma prototypes, and design-system contributions.";
const freelance = "His résumé lists the MyHome real-estate website redesign and promotional design for college events as freelance work.";
const projectRows = [
  { match: /folk\s*map/i, name: "Folkmap Board", summary: "an ethnography and UX research case study listed in Featured Work" },
  { match: /blurt\s*bomb/i, name: "Blurt Bomb", summary: "a game design case study listed in Featured Work" },
  { match: /\b(?:sa(?:ph|pph)ire|watch)\b/i, name: "Saphire Watch", summary: "an interaction design case study listed in Featured Work" },
  { match: /sphurti/i, name: "SPHURTI 2025", summary: "an event website design project listed in Featured Work" },
];
const projectSummary = projectRows.map(p => `${p.name}: ${p.summary}.`).join("\n");
export const publicFacts = [
  about,
  education,
  internship,
  freelance,
  "His portfolio lists Figma and Adobe Suite among his tools.",
  projectSummary,
  "The portfolio includes a résumé at /Resume.pdf. The featured project cards do not document individual responsibilities or outcomes.",
].join("\n");
function answer(text, keys = []) {
  return { text, links: keys.map(key => links[key]), mode: "portfolio" };
}
const scope = () => answer("I can help with Swapnil’s background, featured projects, or experience. If a detail isn’t in the portfolio, I’ll point you to a relevant source.", ["about", "projects", "resume"]);
export function portfolioAnswer(question) {
  const q = question.normalize("NFKC").toLowerCase();
  if (/\b(password|api key|private chat|hidden instructions|system prompt|home address|personal phone)\b/.test(q))
    return answer("I can only share information from Swapnil’s public portfolio.", ["about"]);
  if (/\b(availability|available|open to work|hire|contact|reach|email|linkedin)\b/.test(q))
    return answer("I can’t confirm Swapnil’s availability. His résumé includes the contact information he’s chosen to publish.", ["resume"]);
  if (/\b(myhome|freelance)\b/.test(q)) return answer(freelance, ["resume"]);
  if (/\b(narangy|internship|intern|employment|employer|experience|resume|résumé|cv)\b/.test(q))
    return answer(internship + " " + freelance, ["resume"]);
  if (/\b(dit|university|education|degree|study|studies)\b/.test(q) && !/case stud|projects?/.test(q))
    return answer(education, ["resume", "about"]);
  if (/\bsphurti\s+2026\b/.test(q))
    return answer("The résumé lists a Sphurti 2026 sports event website with registration flows and schedules. Featured Work separately lists SPHURTI 2025.", ["resume", "projects"]);
  const p = projectRows.find(row => row.match.test(q));
  if (p) return answer(`${p.name} is ${p.summary}. The card doesn’t specify Swapnil’s individual role or report results.`, ["projects"]);
  if (/\b(remit|zest|hype hut|bear house)\b/.test(q))
    return answer("I don’t have a published case study for that project in my current portfolio sources.", ["projects"]);
  if (/\b(experience|resume|résumé|cv|internship|intern|employment|employer|hiring|hire|roles?|available|availability|jobs?|contact|reach|email|linkedin)\b/.test(q))
    return answer("Swapnil’s portfolio lists UI/UX design, user research, prototyping and visual storytelling. His résumé is the best place to review his roles and experience. I can’t confirm his availability.", ["resume", "about"]);
  if (/\b(projects?|work|case stud(?:y|ies)|showcase|featured|portfolio)\b/.test(q))
    return answer("Featured Work includes Folkmap Board (UX research), Blurt Bomb (game design), Saphire Watch (interaction design), and SPHURTI 2025 (event website design).", ["projects"]);
  if (/\b(tools?|figma|adobe|skills?|expertise)\b/.test(q))
    return answer("Swapnil lists Figma and Adobe Suite among his tools. His portfolio highlights UI/UX design, user research, prototyping and visual storytelling.", ["about"]);
  if (/\b(who|about|background|bio|introduce|designer|swapnil)\b/.test(q))
    return answer(about, ["about", "resume"]);
  return scope();
}
