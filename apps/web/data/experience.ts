export interface ExperienceItem {
    id: string;
    company: string;
    role: string;
    period: string;
    summary?: string;
    highlights?: string[];
    skills?: string[];
}

export const experience: ExperienceItem[] = [
    {
        id: "gxbank",
        company: "GX Bank",
        role: "Software Engineer, Fullstack",
        period: "Jun 2026 – Present",
        summary:
            "GX Bank is Malaysia's first and leading digital bank, backed by Grab and Singtel.",
        highlights: [
            "Built and shipped full-stack features for the bank's internal operations platform, with Go and gRPC backend services and a web frontend that Operations and Treasury teams rely on to serve customers day to day",
            "Led end-to-end delivery of a customer refund workflow, from design diagrams and role-based approvals through QA and UAT",
            "Enhanced customer servicing tools with email verification, customer profile updates and improved account and deposit search",
            "Delivered LHDN e-Invoice support, providing tax-compliant e-invoice details for customers in line with Malaysia's national e-invoicing rollout",
            "Strengthened security across backend services and APIs by remediating vulnerabilities and CVEs, hardening endpoint authorization and improving how secrets are handled",
            "Implemented data masking to protect customers' personal information across services and data pipelines",
            "Drove Go version upgrades and dependency modernisation across multiple backend services, keeping the platform current and secure",
            "Reinforced platform resilience through disaster recovery planning and testing, automated backups, certificate renewals and deployment automation",
            "Built end-to-end and UI test coverage to raise release confidence on customer and payment features",
            "Piloted LLM agent orchestration and AI-assisted developer tooling within the engineering team",
            "Collaborated with engineers and business stakeholders through sprint planning, code reviews, clear specs and operational runbooks",
        ],
        skills: [
            "Go",
            "gRPC",
            "TypeScript",
            "React.js",
            "Redis",
            "Apache Kafka",
            "Amazon S3",
            "Datadog",
            "Appian",
            "Application Security",
            "Role-Based Access Control (RBAC)",
            "End-to-End Testing",
        ],
    },
    {
        id: "courtsite",
        company: "Courtsite",
        role: "Software Engineer",
        period: "Apr 2023 – May 2026",
        summary:
            "Courtsite is a Malaysian web app for finding and booking sports venues. It connects players with venue operators and runs social games.",
        highlights: [
            "Worked on the backend and UX improvements that helped the platform grow from 97,000 to 800,000+ users and made it over 50% faster",
            "Built features across the stack with Next.js and TypeScript on the frontend, and Python, GraphQL (Strawberry), SQLAlchemy and PostgreSQL on the backend",
            "Developed Book, the main feature for finding and reserving venues, with real-time filtering by time slot, location and sport",
            "Built Go services for checkout, rescheduling, cancellations and refunds, using Temporal to run the workflows",
            "Integrated KiplePay and SPay Global payments, with error handling, retries and transaction monitoring",
            "Integrated the MyLHDN e-Invoice API to generate tax-compliant invoices automatically for partners and operators",
            "Added pagination, caching and query optimisations to cut response times",
            "Integrated Cloudflare Turnstile to reduce automated booking abuse",
            "Designed and deployed Raspberry Pi controllers that switch venue lights on from the booking schedule",
            "Supported junior engineers through code reviews, pairing and architecture walkthroughs",
        ],
        skills: [
            "Next.js",
            "TypeScript",
            "Python",
            "Go",
            "GraphQL",
            "SQLAlchemy",
            "PostgreSQL",
            "Temporal",
            "Cloudflare",
        ],
    },
    {
        id: "dwebly",
        company: "Dwebly",
        role: "Frontend Developer",
        period: "Apr 2022 – Mar 2023",
        summary: "Dwebly is an all-in-one headless ecommerce platform.",
        highlights: [
            "Built and maintained storefront features with Vue.js and Nuxt.js",
            "Integrated REST APIs for production stores",
            "Refactored the CMS to improve performance and loading times",
        ],
        skills: ["Vue.js", "Nuxt.js", "REST APIs"],
    },
    {
        id: "thc",
        company: "The Hacker Collective",
        role: "Junior Software Developer",
        period: "Jul 2021 – Feb 2022",
        summary:
            "The Hacker Collective is a coding bootcamp startup with a peer-to-peer, project-based programme.",
        highlights: [
            "Built responsive UI components and shipped web applications for internal and client projects",
            "Fixed interface bugs and helped with deployments",
            "Reviewed interns' code and ran their mid-point evaluations",
        ],
        skills: ["JavaScript", "GraphQL"],
    },
    {
        id: "tmrnd",
        company: "TM Research & Development",
        role: "Junior Data Scientist, Internship",
        period: "Aug 2020 – Sep 2020",
        summary: "TM R&D is the research arm of Telekom Malaysia.",
        highlights: [
            "Improved predictive models and machine-learning algorithms",
            "Prepared structured and unstructured data for modelling",
        ],
    },
];
