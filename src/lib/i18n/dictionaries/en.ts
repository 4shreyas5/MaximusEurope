import type { EnquiryValue, ServiceSlug } from "@/lib/site-config";

type ServiceCopy = {
  name: string;
  summary: string;
  intro: string;
  outcome: string;
  capabilities: string[];
  detailCapabilities: string[];
};

type TitleBody = { name: string; description: string };

type CtaCopy = { title: string; subtitle: string; ctaLabel?: string };

export const en = {
  meta: {
    tagline: "Business solutions built for performance.",
    description:
      "Sales outsourcing, BPO, customer operations and recruitment solutions designed to help organizations scale internationally.",
  },

  common: {
    skipToContent: "Skip to content",
    homeAria: "MAXIMUS — home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    siteNavigation: "Site navigation",
    primaryNavAria: "Primary",
    languageAria: "Language",
    switchTo: { nl: "Switch to Dutch", en: "Switch to English" },
    contact: "Contact",
    talkToMaximus: "Talk to Maximus",
    learnMore: "Learn more",
    viewService: "View service",
    allServices: "All services",
    servicePrefix: "Service",
  },

  nav: {
    services: "Services",
    industries: "Industries",
    "why-maximus": "Why Maximus",
    about: "About",
    "how-we-work": "How We Work",
    careers: "Careers",
    insights: "Insights",
    contact: "Contact",
  },

  footer: {
    motto: "People. Performance. Possibilities.",
    services: "Services",
    company: "Company",
    getInTouch: "Get in touch",
    rights: "All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },

  closingCta: {
    title: "Ready to talk about what performance could look like for you?",
    subtitle: "Tell us about your operations and where you need capacity, capability, or both.",
    ctaLabel: "Talk to Maximus",
  },

  home: {
    hero: {
      titleLines: ["Business solutions", "built for performance."],
      body: "Sales outsourcing, BPO, customer operations and recruitment solutions designed to help organizations scale internationally.",
      primaryCta: "Talk to Maximus",
      secondaryCta: "Explore Solutions",
    },
    services: {
      eyebrow: "What we do",
      title: "Four capabilities, one accountable partner.",
      subtitle: "Each engagement is scoped around a clear business outcome — not a generic service tier.",
    },
    statement: {
      lines: ["People.", "Performance.", "Possibilities."],
      subtitle: "The three commitments behind every Maximus engagement.",
    },
    why: {
      eyebrow: "Why Maximus",
      title: "A partner built around your outcomes.",
      subtitle:
        "Outsourcing works when the partner behaves like part of your team. That is the standard we hold every engagement to.",
      pillars: [
        {
          name: "People",
          description:
            "Every engagement is led by people who take the time to understand your business — not a rotating support queue.",
        },
        {
          name: "Performance",
          description:
            "We operate against clear, agreed outcomes. Reporting is built around what actually moved, not activity for its own sake.",
        },
        {
          name: "Possibilities",
          description:
            "As your needs change, the engagement adapts with you — new capacity or capability, without renegotiating from zero.",
        },
      ] as TitleBody[],
    },
    how: {
      eyebrow: "How we work",
      title: "A process built for accountability.",
      subtitle:
        "No engagement starts with a generic playbook. Each one is scoped, staffed, and reviewed against your business.",
    },
    industriesLabel: "Working across industries",
    performance: {
      eyebrow: "Performance, measured",
      title: "How we hold ourselves accountable.",
      subtitle: "Outsourcing only works if performance is visible. This is what every engagement is built on.",
    },
  },

  services: {
    list: {
      metaTitle: "Services",
      metaDescription:
        "Four capabilities — Sales BPO, BPO Solutions, Call Center Services, and Recruitment & HR Consultancy — each scoped around a clear business outcome.",
      eyebrow: "Services",
      title: "Four capabilities, one accountable partner.",
      subtitle:
        "Each engagement is scoped around a clear business outcome, drawing on whichever of these capabilities your operation needs — separately or together.",
      cta: {
        title: "Not sure which capability fits?",
        subtitle:
          "Tell us what your operation looks like today and we'll help you work out where a partner adds the most leverage.",
      } as CtaCopy,
    },
    detail: {
      included: "What’s included",
      recruitmentTitle: "You retain hiring authority",
      recruitmentBody:
        "Maximus sources, identifies, and screens candidates against the requirements you set. We hand you a shortlist ready for your decision — your team runs the final interviews, and your team makes the hire. This is recruitment support, not staffing: Maximus does not place candidates on its own payroll or supply workforce on your behalf.",
      exploreOthers: "Explore other capabilities",
      ctaTitle: (serviceName: string) => `Ready to talk about ${serviceName.toLowerCase()}?`,
      ctaSubtitle: "Tell us about your operations and where this capability would help.",
    },
    items: {
      "sales-bpo": {
        name: "Sales BPO",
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
      "bpo-solutions": {
        name: "BPO Solutions",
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
      "call-center-services": {
        name: "Call Center Services",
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
      "recruitment-hr": {
        name: "Recruitment & HR Consultancy",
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
    } satisfies Record<ServiceSlug, ServiceCopy>,
  },

  industries: {
    pills: [
      "Technology & SaaS",
      "E-commerce & Retail",
      "Financial Services",
      "Healthcare",
      "Telecommunications",
      "Travel & Hospitality",
    ],
    page: {
      metaTitle: "Industries",
      metaDescription:
        "The kinds of businesses Maximus is built to work with — sector by sector, without assuming a fixed template.",
      eyebrow: "Industries",
      title: "Built to work across sectors.",
      subtitle:
        "Every engagement is shaped by your operating model rather than a fixed industry template. These are the kinds of businesses that tend to be the best fit.",
      details: [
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
          description: "Operations where process accuracy and consistent customer handling carry particular weight.",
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
          description: "Growing companies that need sales, support, or hiring capacity ahead of building it internally.",
        },
      ] as TitleBody[],
      cta: {
        title: "Don't see your sector listed?",
        subtitle:
          "Our engagements are built around your operating model, not a fixed industry list — tell us about your business.",
      } as CtaCopy,
    },
  },

  whyPage: {
    metaTitle: "Why Maximus",
    metaDescription:
      "Qualitative reasons businesses choose Maximus as an outsourcing and recruitment partner — people, process, and accountability.",
    eyebrow: "Why Maximus",
    title: "A partner built around your outcomes.",
    subtitle:
      "Outsourcing only works when the partner behaves like part of your team. These are the standards every Maximus engagement is held to.",
    reasons: [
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
        description:
          "A dedicated approach to sourcing and screening candidates, with hiring authority staying with you.",
      },
      {
        name: "Performance accountability",
        description:
          "Engagements are reviewed against agreed outcomes, with reporting built around what actually moved.",
      },
      {
        name: "Business-oriented approach",
        description: "Solutions are shaped around your commercial priorities, not a generic outsourcing playbook.",
      },
    ] as TitleBody[],
    cta: {
      title: "Curious whether this fits how you work?",
      subtitle:
        "Tell us about your operation and we'll walk through what a Maximus engagement would look like.",
    } as CtaCopy,
  },

  howPage: {
    metaTitle: "How We Work",
    metaDescription:
      "The Maximus engagement process — from understanding your business to designing, executing, and improving the operation.",
    eyebrow: "How we work",
    title: "A clear path from first conversation to live operation.",
    subtitle:
      "No engagement starts from a generic playbook. Each one is scoped, staffed, and reviewed against your business specifically.",
    steps: [
      { name: "Understand", description: "We start by understanding the client's business, requirements, and objectives." },
      { name: "Design", description: "We define the appropriate people, process, and operating model for the engagement." },
      { name: "Execute", description: "The agreed solution is deployed, with clear ownership from day one." },
      {
        name: "Improve",
        description: "Performance is reviewed on an ongoing basis, with the operation continuously improved.",
      },
    ] as TitleBody[],
    cta: {
      title: "Ready to start with a conversation?",
      subtitle: "The first step is simply understanding your business. Tell us where you are today.",
    } as CtaCopy,
  },

  performance: {
    commitments: [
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
        description:
          "Processes are reviewed and refined throughout the engagement, not fixed at kickoff and left alone.",
      },
    ] as TitleBody[],
  },

  about: {
    metaTitle: "About",
    metaDescription:
      "MAXIMUS is an international business-services and consultancy company helping organizations run sales, operations, customer support, and hiring.",
    eyebrow: "About",
    title: "An international partner for business operations.",
    subtitle:
      "Maximus works alongside businesses that need serious operational capacity — in sales, business process, customer support, or hiring — without carrying the full cost of building it in-house.",
    whatWeDo: {
      title: "What we do",
      body: "Maximus operates across four capabilities — Sales BPO, BPO Solutions, Call Center Services, and Recruitment & HR Consultancy. Some clients engage one of these; others combine several as their operation grows. In every case, the work is structured around how the client’s business already runs, rather than fitted to a fixed service package.",
      link: "See all services",
    },
    problems: {
      title: "The problems we solve",
      body: "Growing organizations tend to hit the same operational limits: sales capacity that can’t keep pace with demand, back-office processes that consume time better spent elsewhere, customer support that struggles under volume, or open roles that stay open too long. Maximus exists to take on that operational load directly, so internal teams can stay focused on the parts of the business only they can run.",
    },
    statement: {
      lines: ["Operational load,", "carried directly."],
      subtitle: "That is the role Maximus is built to play.",
    },
    approach: {
      title: "Our approach",
      before:
        "Every engagement is built around people, performance, and possibilities: people who take ownership of the work, performance that is measured against agreed outcomes rather than activity, and an engagement structure that can change shape as the client’s needs do. That approach is explained in more detail on the",
      link: "Why Maximus",
      after: " page.",
    },
    recruitment: {
      title: "Recruitment, done correctly",
      body: "Where recruitment is involved, Maximus sources, identifies, and screens candidates — the client interviews and makes the final hiring decision. It is recruitment support, not a staffing or manpower-supply arrangement.",
    },
    cta: {
      title: "Ready to find out where we could help?",
      subtitle: (count: number) => `Tell us about your operations across any of our ${count} capabilities.`,
    },
  },

  careers: {
    metaTitle: "Careers",
    metaDescription: "What Maximus looks for in the people who run its engagements, and how to get in touch.",
    eyebrow: "Careers",
    title: "Build your career with Maximus.",
    subtitle:
      "Maximus runs client operations that carry real accountability. The people who do that work well tend to share a few qualities.",
    values: [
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
    ] as TitleBody[],
    cta: {
      title: "Interested in working with Maximus?",
      subtitle:
        "We don't currently have an open positions board — tell us about yourself and where you'd want to contribute, and we'll follow up directly.",
      ctaLabel: "Get in touch",
    } as CtaCopy,
  },

  insights: {
    metaTitle: "Insights",
    metaDescription: "Perspectives from Maximus on sales, outsourcing, customer operations, and talent.",
    eyebrow: "Insights",
    title: "Insights from Maximus.",
    subtitle: "Perspectives on sales, outsourcing, customer operations, and talent.",
    pendingTitle: "This section is still being built.",
    pendingBody:
      "We’re building out a library of perspectives across the topics below. Check back once it’s live.",
    plannedTopics: "Planned topics",
    topics: ["Sales & Outsourcing", "Customer Operations", "Talent & Recruitment", "Business Process"],
    cta: {
      title: "Have a topic you'd want covered?",
      subtitle: "Tell us what would be useful to read, or talk to us directly about your operation.",
    } as CtaCopy,
  },

  contact: {
    metaTitle: "Contact",
    metaDescription:
      "Start a conversation with Maximus about sales outsourcing, BPO, customer operations, or recruitment.",
    eyebrow: "Contact",
    title: "Start a conversation with Maximus.",
    body: "Tell us about your operations and where you need support. A member of the team will respond directly.",
    note: "There is no automated reply — a real message goes to a real person.",
    form: {
      requiredNote: "Fields marked * are required.",
      name: "Name *",
      company: "Company",
      email: "Email *",
      interest: "Service interest",
      message: "Message *",
      submit: "Send message",
      options: {
        general: "General enquiry",
        "sales-bpo": "Sales BPO",
        "bpo-solutions": "BPO Solutions",
        "call-center-services": "Call Center Services",
        "recruitment-hr": "Recruitment & HR Consultancy",
        careers: "Careers",
        other: "Other",
      } satisfies Record<EnquiryValue, string>,
      validation: {
        required: "Please fill out this field.",
        invalidEmail: "Please enter a valid email address.",
      },
      successTitle: "Thank you.",
      successBody:
        "This form isn’t yet connected to a mailbox, so nothing has been sent on to the Maximus team. Submission handling will be wired up before this page goes live — in the meantime, your details have not been recorded anywhere.",
    },
  },

  legal: {
    placeholderTitle: "This page is a placeholder.",
    placeholderBody:
      "The full text of this policy is pending legal review and will be published here before the site handles live client data or personal information. If you have a question in the meantime, please get in touch directly.",
    eyebrow: "Legal",
    privacy: {
      title: "Privacy Policy",
      description: "How Maximus handles information submitted through this website.",
      subtitle: "How Maximus collects, uses, and protects information submitted through this website.",
    },
    terms: {
      title: "Terms of Service",
      description: "The terms governing use of this website.",
      subtitle: "The terms governing use of this website.",
    },
  },

};

export type Dictionary = typeof en;
