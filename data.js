// Edit this file to change the whole site. Items marked REPLACE are placeholders.
export const profile = {
  name: "Saimon Sakib ",
  role: "MIS Graduate",          // REPLACE with your preferred title
  location: "Dhaka, Bangladesh",
  intro: "I turn marketing and business data into dashboards and clear recommendations that help a team make a decision.", // REPLACE
  portrait: "",                                          // e.g. "/profile.png" (put file in /public)
  email: "saimonsakibshoishob@gmail.com",
  linkedin: "https://www.linkedin.com/in/saimon-sakib-b397a0449/",   // REPLACE
  github: "https://github.com/saimonsakibshoishob-blip",              // REPLACE or set to ""
  resume: "/resume.pdf",                                 // put your PDF in /public
};

export const education = [
  { period: "2022 to 2026", degree: "Bachelor of Business Administration, Management Information Systems (MIS)", school: "University of Dhaka" },
];

export const philosophy = {
  text: " I start by understanding the business problem and identifying what needs to be achieved. Then, I choose the right tools and approach to analyze information, olve the problem, and deliver practical, data-driven outcomes.  ", // REPLACE
  quote: "Start with the question, choose the right tool, and let the insights drive the decision.",                                                                    // REPLACE
};

export const toolkit = [
  { group: "Marketing", items: ["Digital Marketing", "Sprout Social", "Canva"] },
  { group: "Data", items: ["Python", "Microsoft Office 365", "Google Suite"] },
  { group: "Languages", items: ["English", "Bengali"] },
];


export const experience = [
  {
    role: "Marketing Intern (Full-Time)",
    org: "Cloudly Infotech Ltd.",
    period: "March 2026 – August 2026",
    meta: "Internship",
    note: "- Executed multi-channel brand visibility and content strategies across LinkedIn and Facebook, optimizing company pages and website SEO (meta titles, descriptions, and visual assets) to strengthen digital presence.\n- Built and maintained a structured database of 1,000+ leads in Excel across three product lines (Tradeforge, CloudlyCare, CloudlyNet) and led targeted outreach campaigns using Apollo and LinkedIn Sales Navigator.\n- Conducted competitor and market research across multiple industry segments to sharpen targeting strategy."
  },
  {
    role: "Market Research Intern (Part-Time)",
    org: "Monowara Hospital",
    period: "November 2024 – December 2024",
    meta: "Project-Based",
    note: "- Conducted social media market research to analyze trends and audience engagement.\n- Prepared and delivered a findings report to the marketing team to inform their digital strategy."
  },
  {
    role: "Student Advisor, Registration Department",
    org: "Student Promotion and Support Unit, TSC, University of Dhaka",
    period: "October 2023 – December 2023",
    meta: "Part-Time",
    note: "- Organized and coordinated career development seminars covering CV writing, interview preparation, and job readiness.\n- Designed attendee certificates, printed promotional posters, and handled event logistics.\n- Identified on-campus employment opportunities for students.\n- Prepared a report recommending product ranges and offerings for a proposed campus souvenir shop."
  }
];
<p className="whitespace-pre-line">{item.note}</p>

// Short cards for the "Analysis Work" grid.
export const analysis = [
  { tag: "Marketing", title: "Campaign performance analysis", analysed: "Developed a Python-based interactive dashboard to analyze 400 campaign records, compare platform and audience performance, and generate automated marketing insights. Enabled data exploration and Excel report exports for performance evaluation.", skills: ["Excel", "Python"] },
  { tag: "Social Media", title: "Engagement reporting", analysed: "Monitored LinkedIn and Facebook content performance using Sprout Social, reviewed engagement trends, and identified content patterns to inform social media scheduling and organic reach strategies", skills: ["Sprout Social", "Google Sheets"] },
];

// Featured projects. Each gets its own page at /work/<slug>.
// image: "/projects/file.png" in /public/projects. embed: public Looker Studio / Power BI / Tableau link.
export const projects = [
  {
    slug: "project-one",
    title: "Social media performance dashboard",
    type: "Dashboard",
    year: "20XX",
    tools: ["Looker Studio", "Google Sheets"],
    summary: "One sentence on what the dashboard shows and who uses it.",
    stats: ["Real stat 1", "Real stat 2", "Real stat 3"],
    problem: "What question or business problem did this answer?",
    approach: "Where the data came from, how you cleaned it, what you built.",
    findings: ["A real finding with a real number.", "A second finding.", "What changed or what you recommended."],
    image: "",
    embed: "",
    code: "",
  },
  {
    slug: "project-two",
    title: "Campaign data analysis",
    type: "Analysis",
    year: "20XX",
    tools: ["Python", "Excel"],
    summary: "One sentence on the dataset and the conclusion.",
    stats: ["Real stat 1", "Real stat 2"],
    problem: "What were you trying to find out?",
    approach: "Method in plain words: cleaning, analysis, charts.",
    findings: ["Finding one.", "Finding two."],
    image: "",
    embed: "",
    code: "",
  },
];

export const certificates = [
  { title: "Certificate name", issuer: "Issuer", issued: "Mon 20XX", image: "", href: "" },
];
