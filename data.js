
// Edit this file to change the whole site.
export const profile = {
  name: "Saimon Sakib ",
  role: "Data-Driven Marketing & Sales Professional",
  location: "Dhaka, Bangladesh",
  intro: "I turn marketing and business data into dashboards and clear recommendations that help a team make a decision.",
  portrait: "/images/profile.jpg",
  email: "saimonsakibshoishob@gmail.com",
  linkedin: "https://www.linkedin.com/in/saimon-sakib-b397a0449/",
  github: "https://github.com/saimonsakibshoishob-blip",
  resume: "/resume.pdf",
};

export const education = [
  {
    period: "2022 to 2026",
    degree: "Bachelor of Business Administration, Management Information Systems (MIS)",
    school: "University of Dhaka"
  },
];

export const philosophy = {
  text: " I start by understanding the business problem and identifying what needs to be achieved. Then, I choose the right tools and approach to analyze information, solve the problem, and deliver practical, data-driven outcomes. ",
  quote: "Start with the question, choose the right tool, and let the insights drive the decision.",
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

export const analysis = [
  {
    tag: "Marketing",
    title: "Campaign performance analysis",
    analysed: "Developed a Python-based interactive dashboard to analyze 400 campaign records, compare platform and audience performance, and generate automated marketing insights. Enabled data exploration and Excel report exports for performance evaluation.",
    skills: ["Excel", "Python"]
  },
  {
    tag: "Social Media",
    title: "Engagement reporting",
    analysed: "Monitored LinkedIn and Facebook content performance using Sprout Social, reviewed engagement trends, and identified content patterns to inform social media scheduling and organic reach strategies",
    skills: ["Sprout Social", "Google Sheets"]
  },
  {
  tag: "MIS & MANAGEMENT REPORTING",
  title: "Sales & Collection Reporting Analysis",
  analysed: "A simulated sales dataset to organize daily, weekly and monthly sales, track collection performance, compare factory prices, and prepare management-ready reports.",
  skills: [
    "Sales Reporting",
    "Collection Tracking",
    "Price Monitoring",
    "Power BI",
    "Data Accuracy"
  ]
},
];


export const projects = [
  {
    slug: "marketing-campaign-analyzer",
    title: "Marketing Campaign Performance Analyzer",
    type: "Marketing Analytics Dashboard",
    year: "2026",
    tools: ["Python", "Streamlit", "Pandas", "Excel"],
    summary: "Built an interactive dashboard to analyze 400 marketing campaign records, evaluate platform and audience performance, and generate insights to support data-driven marketing decisions.",
    stats: [
      "400 campaign records analyzed",
      "Platform and audience analysis",
      "3-sheet Excel report export"
    ],
    problem: "Marketing campaign data can be difficult to interpret when performance information is spread across multiple records. The project addresses this by providing a centralized dashboard for exploring campaign data and comparing performance across different dimensions.",
    approach: "Used Python and Pandas to process and analyze the campaign dataset, then developed an interactive Streamlit application. Organized the analysis into dedicated views for campaign data, platform performance, audience performance, and automated insights. Added an Excel export feature to make the analysis easier to review and share.",
    findings: [
      "Campaign data can be explored through an interactive dashboard rather than reviewing individual records manually.",
      "Platform-level analysis helps compare campaign performance across marketing channels.",
      "Audience-level analysis provides another perspective for evaluating campaign performance.",
      "Automated insights and Excel exports make the analysis more accessible for business reporting."
    ],
    image: "/projects/campaign-analyzer.png",
    embed: "",
    code: "https://github.com/saimonsakibshoishob-blip/marketing-campaign-performance-analyzer",
  },
  {
    slug: "cafe-sales-dashboard",
    title: "Cafe Sales Performance Dashboard",
    type: "Sales Analytics Dashboard",
    year: "2026",
    tools: ["Microsoft Excel", "Google Looker Studio"],
    summary: "Developed an interactive sales dashboard using a simulated cafe transaction dataset to monitor sales performance, evaluate product and category contributions, and explore monthly and location-based sales trends.",
    stats: [
      "962 transaction records across 2023–2024",
      "441 orders analyzed for 2024",
      "Sales analysis across products, categories and locations"
    ],
    problem: "Sales transaction data can be difficult to interpret without a consolidated view of business performance. This project addresses that challenge through an interactive dashboard that organizes key sales indicators and provides multiple perspectives on sales performance.",
    approach: "Used a simulated Excel transaction dataset as the data source and developed an interactive Looker Studio dashboard. Presented key performance indicators including total sales, orders, units sold, average order value and average order size. Added filters for date, product, category and state, alongside visualizations for product performance, category contribution, location-based sales and monthly trends.",
    findings: [
      "Tea contributed 52.6% of sales by category in the selected 2024 dashboard view.",
      "Mystic Oolong recorded the highest displayed product sales among the products shown.",
      "Texas recorded the highest displayed sales by location among the locations shown.",
      "Monthly sales trends showed variations in the contributions of tea and coffee throughout 2024."
    ],
    image: "/images/cafe-sales-dashboard.png",
embed: "https://datastudio.google.com/embed/reporting/fe0aa4de-55f7-4f75-953a-31e1895598ca/page/gQmOE",    code: "",
  },
];

export const certificates = [
  {
    title: "Project-Based Excel",
    issuer: "Grameenphone Academy",
    issued: "May 2026",
    image: "/certificates/project-based-excel-gp.jpg",
    href: "",
    description: "Completed a practical, project-based Excel programme covering data cleaning and formatting, Excel formulas and functions, PivotTables, data analysis, and charts and dashboards. Applied these skills through a hands-on project using a dataset to organize, analyse, and present data effectively."
  },
];
