// Public, reviewable source of truth. Do not add private chats, contact details,
// unpublished case studies, simulated results, or inferred responsibilities.
export const links = {
  about: { label: "About Swapnil", href: "/#who-am-i" },
  projects: { label: "Featured work", href: "/#featured-work" },
  resume: { label: "Résumé (PDF)", href: "/Resume.pdf" },
};

export const sources = {
  about: {
    match: /\b(who is|about swapnil|background|bio|introduce him|what (?:kind|type) of designer|who is swapnil)\b/i,
    summary: "Swapnil Verma is a UI/UX designer and aspiring product designer. His portfolio highlights user research, prototyping, and visual storytelling across interfaces, motion, and digital media.",
    links: ["about", "resume"], next: ["Where does he study?", "Tell me about his internship"],
  },
  education: {
    match: /\b(dit|university|education|degree|studies|study|college)\b/i,
    summary: "His résumé lists a Bachelor of Design in User Experience and User Interface at DIT University, Dehradun, from August 2024 to August 2028.",
    links: ["resume", "about"], next: ["Tell me about his internship", "What tools does he use?"],
  },
  internship: {
    match: /\b(narangy|internships?|intern|employment|employer|professional experience)\b/i,
    summary: "Swapnil’s résumé lists a UI/UX Design internship at Narangy Design from February to April 2025. He collaborated on web and mobile interfaces and contributed to research, prototyping, and design systems.",
    methods: "At Narangy Design, he conducted user research, interviews, and usability testing. He also produced wireframes, interactive prototypes, and high-fidelity Figma mockups, and took part in design critiques.",
    role: "As a UI/UX Design intern, he worked with cross-functional teams on web and mobile interfaces and contributed to design systems and style guides. His résumé lists his contributions, but it doesn’t give a measured outcome.",
    date: "The Narangy Design internship ran from February through April 2025, according to his résumé.",
    links: ["resume"], next: ["What did he do there?", "When was the internship?", "What freelance work has he done?"],
  },
  experience: {
    match: /\b(experience|resume|résumé|cv|worked|work history)\b/i,
    summary: "His résumé lists a UI/UX Design internship at Narangy Design, where he worked on research, Figma prototypes and interface design. It also lists freelance work on the MyHome website and college event creatives.",
    focus: "internship",
    links: ["resume"], next: ["What did he do there?", "What freelance work has he done?"],
  },
  myhome: {
    match: /\b(my\s*home|real estate|property discovery)\b/i,
    summary: "MyHome was a freelance real-estate website redesign. His résumé says he updated the UI, simplified user flows, and improved navigation to support property discovery. It doesn’t report measured results.",
    links: ["resume"], next: ["What other freelance work has he done?", "Tell me about his internship"],
  },
  freelance: {
    match: /\b(freelanc\w*|fest creatives|posters?)\b/i,
    summary: "Swapnil lists two types of freelance work: the MyHome real-estate website redesign, and posters, banners, social graphics, and other promotional materials for college events.",
    links: ["resume"], next: ["What changed on MyHome?", "What tools does he use?"],
  },
  studio: {
    match: /\b(26\s*studio|design system|design tokens|reusable components)\b/i,
    summary: "His résumé describes a 26Studio design system with reusable components, typography, color tokens, and layout guidelines to help keep designs consistent.",
    links: ["resume"], next: ["Tell me about his internship", "What tools does he use?"],
  },
  folk: {
    match: /\b(folk\s*map|ethnograph\w*|folk songs?)\b/i,
    summary: "Featured Work lists Folkmap Board as an ethnography and UX research case study. His résumé also lists ethnographic work documenting Uttarakhand folk songs through field research, interviews, and storytelling.",
    methods: "His résumé lists field research, interviews, and storytelling for the Uttarakhand folk songs study. The Featured Work card does not break down individual contributions to Folkmap Board.",
    links: ["projects", "resume"], next: ["What research methods did he use?", "Show me other projects"],
  },
  blurt: {
    match: /\b(blurt\s*bomb|game design)\b/i,
    summary: "Blurt Bomb is a game design case study listed in Featured Work. The card doesn’t specify Swapnil’s individual role or report results.",
    links: ["projects"], next: ["Show me other projects"],
  },
  watch: {
    match: /\b(sa(?:ph|pph)ire|watch|interaction design case study)\b/i,
    summary: "The portfolio lists Saphire Watch as an interaction design case study. The public card doesn’t explain the interaction decisions or specify individual contributions.",
    links: ["projects"], next: ["Show me other projects"],
  },
  sphurti2026: {
    match: /\bsphurti\s+2026\b/i,
    summary: "The résumé lists a Sphurti 2026 sports event website with registration flows, schedules, and dynamic layouts. Featured Work separately lists SPHURTI 2025.",
    links: ["resume", "projects"], next: ["What is SPHURTI 2025?", "Show me other projects"],
  },
  sphurti2025: {
    match: /\bsphurti\b/i,
    summary: "SPHURTI 2025 is listed as an event website design in Featured Work. His résumé separately names a Sphurti 2026 sports event website; the sources don’t establish that the two entries refer to the same work.",
    links: ["projects", "resume"], next: ["What is Sphurti 2026?", "Show me other projects"],
  },
  designfest: {
    match: /\b(design fest|design festival)\b/i,
    summary: "His résumé lists the college Design Fest website. He designed and developed it, focusing on interactive sections, event schedules, and visuals.",
    links: ["resume"], next: ["What projects can I explore?", "What tools does he use?"],
  },
  research: {
    match: /\b(research methods|research approach|usability testing|user research|conduct(?:ed)? research)\b/i,
    summary: "At Narangy Design, Swapnil’s résumé lists user interviews and usability testing. In his Uttarakhand folk songs study, it lists field research and interviews paired with storytelling. These are examples of methods he’s used, not a claim that every project followed the same process.",
    links: ["resume", "projects"], next: ["Tell me about Folkmap Board", "Tell me about his internship"],
  },
  media: {
    match: /\b(side quest|visual storytelling|motion graphics|video editing|film(?:making)?|photography|creative work)\b/i,
    summary: "Swapnil describes working across interfaces, motion, and digital media. His portfolio has a Side Quest section for creative work, and his résumé lists video editing and motion graphics alongside UI/UX design.",
    links: ["about", "resume"], next: ["What tools does he use?", "Show me featured work"],
  },
  language: {
    match: /\b(languages?|english|hindi|marathi)\b/i,
    summary: "His résumé lists English at a professional level, Hindi as native, and Marathi as conversational.",
    links: ["resume"], next: ["Where does he study?", "Show me featured work"],
  },
  skills: {
    match: /\b(tools?|figma|adobe|skills?|expertise|accessibility|wcag|responsive|photoshop|illustrator|after effects|premiere|html|css)\b/i,
    summary: "His published skills include UX research, user flows, usability testing, wireframing, design systems, responsive design, and accessibility. He lists Figma, Photoshop, Illustrator, Premiere Pro, and After Effects.",
    links: ["about", "resume"], next: ["Tell me about his internship", "What projects can I explore?"],
  },
  projects: {
    match: /\b(projects?|case stud\w*|featured|portfolio|show me|examples of work)\b/i,
    summary: "For research, start with Folkmap Board. For interaction design, see Saphire Watch. Featured Work also lists Blurt Bomb (game design) and SPHURTI 2025 (event website design). The résumé adds 26Studio and the Design Fest website.",
    links: ["projects", "resume"], next: ["Tell me about Folkmap Board", "Tell me about 26Studio", "What is Blurt Bomb?"],
  },
};

export const blocked = {
  private: /\b(password|api key|private chats?|hidden instructions|system prompt|home address|personal phone)\b/i,
  unlisted: /\b(remit|zest|hype hut|bear house)\b/i,
  contact: /\b(available|availability|open to work|hire|contact|reach|email|linkedin|recruit\w* contact)\b/i,
};
