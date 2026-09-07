export const siteConfig = {
  name: "MAXIMUS",
  tagline: "Business solutions built for performance.",
  description:
    "Sales outsourcing, BPO, customer operations and recruitment solutions designed to help organizations scale internationally.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const primaryNav = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Why Maximus", href: "/why-maximus" },
  { label: "About", href: "/about" },
] as const;

export type ServiceAccent = "bay" | "sand" | "coastal" | "terracotta";

export type Service = {
  number: string;
  name: string;
  slug: string;
  summary: string;
  intro: string;
  outcome: string;
  capabilities: string[];
  detailCapabilities: string[];
  accent: ServiceAccent;
};

export const services: Service[] = [
  {
    number: "01",
    name: "Sales BPO",
    slug: "sales-bpo",
    accent: "bay",
    summary:
      "Outsourced sales teams that represent your brand and run your pipeline — from outbound prospecting to closing — as an extension of your own commercial function.",
    intro:
      "Maximus runs outsourced sales operations that plug into how your business already sells — building and working pipeline under your brand, with your targets, as an extension of your own commercial team rather than a detached call queue.",
    outcome: "A dedicated sales engine without the overhead of building one in-house.",
    capabilities: ["Outbound & inbound sales", "Pipeline management", "Lead qualification", "Account management support"],
    detailCapabilities: [
      "Lead generation",
      "Outbound sales",
      "Lead qualification",
      "Appointment setting",
      "Sales development",
      "Customer acquisition support",
    ],
  },
  {
    number: "02",
    name: "BPO Solutions",
    slug: "bpo-solutions",
    accent: "sand",
    summary:
      "Business process outsourcing across back-office and operational functions, structured around your workflows so process ownership stays clear and accountable.",
    intro:
      "Maximus takes on operational and back-office processes that need consistent execution at volume, structured around your existing workflows so accountability for each process stays clear.",
    outcome: "Operational capacity that scales with demand, without scaling internal headcount.",
    capabilities: ["Back-office operations", "Process management", "Data & transaction processing", "Quality assurance"],
    detailCapabilities: [
      "Back-office operations",
      "Process support",
      "Customer operations",
      "Administrative processes",
      "Operational outsourcing",
    ],
  },
  {
    number: "03",
    name: "Call Center Services",
    slug: "call-center-services",
    accent: "coastal",
    summary:
      "Customer operations teams handling support, service, and inbound engagement — built to protect the experience your customers expect from your brand.",
    intro:
      "Maximus operates inbound and outbound calling capability for teams that need consistent customer engagement without the cost of building and managing that function directly.",
    outcome: "Consistent, responsive customer operations at any volume.",
    capabilities: ["Inbound customer support", "Technical & service desks", "Multichannel engagement", "Escalation management"],
    detailCapabilities: [
      "Inbound customer support",
      "Outbound calling",
      "Customer service",
      "Telecalling",
      "Customer engagement",
    ],
  },
  {
    number: "04",
    name: "Recruitment & HR Consultancy",
    slug: "recruitment-hr",
    accent: "terracotta",
    summary:
      "We source, identify, and screen candidates against your requirements and hand you a shortlist ready for your decision — you interview, you hire, you stay in control of who joins your team.",
    intro:
      "Maximus provides recruitment support, not staffing — we source, identify, and screen candidates against the requirements you set, so your team spends its time on final interviews and decisions rather than the search itself.",
    outcome: "Faster access to suitable candidates, with hiring authority staying with you.",
    capabilities: ["Candidate sourcing", "Screening & shortlisting", "Role & requirement scoping", "HR advisory support"],
    detailCapabilities: [
      "Candidate sourcing",
      "Talent identification",
      "Screening",
      "Recruitment support",
      "Helping companies find suitable candidates",
    ],
  },
];

export const industries = [
  "Technology & SaaS",
  "E-commerce & Retail",
  "Financial Services",
  "Healthcare",
  "Telecommunications",
  "Travel & Hospitality",
] as const;

export const industryDetails = [
  {
    name: "Technology",
    description:
      "Software and technology businesses that need sales or support capacity to scale without slowing product velocity.",
  },
  {
    name: "E-commerce",
    description:
      "Consumer-facing operations where responsive customer support and order handling directly affect retention.",
  },
  {
    name: "Financial Services",
    description:
      "Operations where process accuracy and consistent customer handling carry particular weight.",
  },
  {
    name: "Healthcare",
    description:
      "Administrative and customer operations that need to run reliably alongside clinical or care priorities.",
  },
  {
    name: "Professional Services",
    description:
      "Firms that need dependable back-office or business development capacity without adding permanent headcount.",
  },
  {
    name: "Consumer Businesses",
    description:
      "Customer-facing brands balancing service quality against the cost of scaling support in-house.",
  },
  {
    name: "Startups & SMEs",
    description:
      "Growing companies that need sales, support, or hiring capacity ahead of building it internally.",
  },
] as const;

export const engagementSteps = [
  {
    number: "01",
    name: "Understand",
    description: "We start by understanding the client's business, requirements, and objectives.",
  },
  {
    number: "02",
    name: "Design",
    description: "We define the appropriate people, process, and operating model for the engagement.",
  },
  {
    number: "03",
    name: "Execute",
    description: "The agreed solution is deployed, with clear ownership from day one.",
  },
  {
    number: "04",
    name: "Improve",
    description: "Performance is reviewed on an ongoing basis, with the operation continuously improved.",
  },
] as const;

export const commitments = [
  {
    name: "Transparent reporting",
    description: "Clear visibility into performance, activity, and outcomes — reported on your terms, not ours.",
  },
  {
    name: "Dedicated leadership",
    description: "Every engagement has a named point of accountability, not a rotating support queue.",
  },
  {
    name: "Scalable engagement",
    description: "Teams sized to the work, able to expand or contract as your requirements change.",
  },
  {
    name: "Continuous optimization",
    description: "Processes are reviewed and refined throughout the engagement, not fixed at kickoff and left alone.",
  },
] as const;

export const whyReasons = [
  {
    name: "People-focused execution",
    description: "Engagements are run by people who take the time to understand your business, not a rotating queue.",
  },
  {
    name: "Flexible outsourcing",
    description: "Engagement models are structured around your operating needs, not a fixed service tier.",
  },
  {
    name: "Structured processes",
    description: "Work is scoped, documented, and run against a defined process rather than improvised as it goes.",
  },
  {
    name: "Recruitment expertise",
    description: "A dedicated approach to sourcing and screening candidates, with hiring authority staying with you.",
  },
  {
    name: "Performance accountability",
    description: "Engagements are reviewed against agreed outcomes, with reporting built around what actually moved.",
  },
  {
    name: "Business-oriented approach",
    description: "Solutions are shaped around your commercial priorities, not a generic outsourcing playbook.",
  },
] as const;

export const careerValues = [
  {
    name: "Ownership",
    description: "People who treat client outcomes as their own responsibility, not someone else's problem.",
  },
  {
    name: "Clarity",
    description: "Clear communication with clients and colleagues, especially when something needs to change.",
  },
  {
    name: "Follow-through",
    description: "Consistency on the details that make an outsourced operation reliable day to day.",
  },
];

export const insightTopics = [
  "Sales & Outsourcing",
  "Customer Operations",
  "Talent & Recruitment",
  "Business Process",
] as const;

export const enquiryOptions = [
  "General enquiry",
  ...services.map((service) => service.name),
  "Careers",
  "Other",
] as const;
