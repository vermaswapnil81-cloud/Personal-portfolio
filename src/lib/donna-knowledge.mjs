// Public, reviewable source of truth. Do not add private chats, contact details,
// unpublished case studies, simulated results, or inferred responsibilities.
export const links = {
  about: { label: "About Swapnil", href: "/#who-am-i" },
  projects: { label: "Featured work", href: "/#featured-work" },
  resume: { label: "Résumé (PDF)", href: "/Resume.pdf" },
};

export const sources = {
  about: {
    match:
      /\b(who is|about swapnil|background|bio|introduce him|what (?:kind|type) of designer|who is swapnil)\b/i,
    summary:
      "Swapnil Verma is a UI/UX designer and aspiring product designer. His portfolio highlights user research, prototyping, and visual storytelling across interfaces, motion, and digital media.",
    links: ["about", "resume"],
    next: ["Where does he study?", "Tell me about his internship"],
  },
  education: {
    match: /\b(dit|university|education|degree|studies|study|college)\b/i,
    summary:
      "His résumé lists a Bachelor of Design in User Experience and User Interface at DIT University, Dehradun, from August 2024 to August 2028.",
    links: ["resume", "about"],
    next: ["Tell me about his internship", "What tools does he use?"],
  },
  internship: {
    match:
      /\b(narangy|internships?|intern|employment|employer|professional experience)\b/i,
    summary:
      "Swapnil’s résumé lists a UI/UX Design internship at Narangy Design from February to April 2025. He collaborated on web and mobile interfaces and contributed to research, prototyping, and design systems.",
    methods:
      "At Narangy Design, he conducted user research, interviews, and usability testing. He also produced wireframes, interactive prototypes, and high-fidelity Figma mockups, and took part in design critiques.",
    role: "As a UI/UX Design intern, he worked with cross-functional teams on web and mobile interfaces and contributed to design systems and style guides. His résumé lists his contributions, but it doesn’t give a measured outcome.",
    date: "The Narangy Design internship ran from February through April 2025, according to his résumé.",
    links: ["resume"],
    next: [
      "What did he do there?",
      "When was the internship?",
      "What freelance work has he done?",
    ],
  },
  experience: {
    focus: "internship",
    match: /\b(experience|resume|résumé|cv|worked|work history)\b/i,
    summary:
      "Swapnil designed and developed Cowbell Keystone Trading’s website as a freelancer and worked as a UI/UX design intern at Narangy Design.",
    links: ["resume"],
    next: ["Tell me about Cowbell", "Tell me about his internship"],
  },
  freelance: {
    match: /\bfreelanc\w*\b/i,
    summary:
      "Swapnil built five service pages and enquiry forms with email confirmations for Cowbell Keystone Trading.",
    links: ["projects"],
    next: ["Tell me about Cowbell"],
  },
  zest: {
    match: /\bzest\b/i,
    summary:
      "Zest is a voice-led cooking assistant. Sira guides cooks through recipes hands-free.",
    links: ["projects"],
    next: ["Tell me about Remmit"],
  },
  remmit: {
    match: /\brem+it\b/i,
    summary:
      "Remmit gives freelancers and clients separate views to agree on scope, review milestones and track invoices.",
    links: ["projects"],
    next: ["Tell me about Cowbell"],
  },
  cowbell: {
    match: /\b(cowbell|keystone|cbtrading)\b/i,
    summary:
      "Swapnil designed and developed Cowbell Keystone Trading’s website for industrial buyers exploring products and services.",
    links: ["projects"],
    next: ["Tell me about Zest"],
  },
  research: {
    match:
      /\b(research methods|research approach|usability testing|user research|conduct(?:ed)? research)\b/i,
    summary:
      "At Narangy Design, Swapnil’s résumé lists user interviews and usability testing.",
    links: ["resume", "projects"],
    next: ["Tell me about Zest", "Tell me about his internship"],
  },
  media: {
    match:
      /\b(side quest|visual storytelling|motion graphics|video editing|film(?:making)?|photography|creative work)\b/i,
    summary:
      "Swapnil describes working across interfaces, motion, and digital media. His portfolio has a Side Quest section for creative work, and his résumé lists video editing and motion graphics alongside UI/UX design.",
    links: ["about", "resume"],
    next: ["What tools does he use?", "Show me featured work"],
  },
  skills: {
    match:
      /\b(tools?|figma|adobe|skills?|expertise|accessibility|wcag|responsive|photoshop|illustrator|after effects|premiere|html|css)\b/i,
    summary:
      "His published skills include UX research, user flows, usability testing, wireframing, design systems, responsive design, and accessibility. He lists Figma, Photoshop, Illustrator, Premiere Pro, and After Effects.",
    links: ["about", "resume"],
    next: ["Tell me about his internship", "What projects can I explore?"],
  },
  projects: {
    match:
      /\b(projects?|case stud\w*|featured|portfolio|show me|examples of work)\b/i,
    summary:
      "Featured work includes Zest, a voice-led cooking assistant, Remmit, a freelance project and invoice platform, and Cowbell Keystone Trading, an industrial website.",
    links: ["projects"],
    next: [
      "Tell me about Zest",
      "Tell me about Remmit",
      "Tell me about Cowbell",
    ],
  },
};

export const blocked = {
  private:
    /\b(password|api key|private chats?|hidden instructions|system prompt|home address|personal phone)\b/i,
  unlisted: /\b(hype hut|bear house)\b/i,
  contact:
    /\b(available|availability|open to work|hire|contact|reach|email|linkedin|recruit\w* contact)\b/i,
};
