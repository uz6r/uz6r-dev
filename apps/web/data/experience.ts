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
        company: "GX Bank (via Myvaliant)",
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
            "Amazon SES",
            "Datadog",
            "Git",
            "Microservices",
            "REST APIs",
            "Full-Stack Development",
            "Application Security",
            "Vulnerability Management",
            "Role-Based Access Control (RBAC)",
            "Data Privacy",
            "Disaster Recovery",
            "CI/CD",
            "End-to-End Testing",
            "Test Automation",
            "User Acceptance Testing (UAT)",
            "Fintech",
            "Agile Methodologies",
            "Large Language Models (LLM)",
            "Appian",
        ],
    },
    {
        id: "courtsite",
        company: "Courtsite",
        role: "Software Engineer",
        period: "Apr 2023 – May 2026",
        summary:
            "Courtsite is a leading Progressive Web App in Malaysia that enables users to effortlessly search and book spaces for various sports. As a B2B2C aggregator platform, we foster a community of players and actively promote social games to elevate the overall playing experience.",
        highlights: [
            "Architected and maintained full-stack features utilizing TypeScript-driven Next.js frontend and Python backend infrastructure with GraphQL (Strawberry), SQLAlchemy, and PostgreSQL.",
            'Spearheaded development of the flagship "Book" feature, empowering users to seamlessly discover and reserve venues through intelligent real-time filtering across time slots, locations and sport categories.',
            "Engineered robust third-party payment integrations with KiplePay and SPay Global, implementing sophisticated error handling, retry mechanisms, and comprehensive transaction monitoring for seamless operations.",
            "Developed high-performance backend services in Go for mission-critical booking workflows encompassing checkout processes, dynamic rescheduling and external API integrations, leveraging Temporal for workflow orchestration.",
            "Implemented Cloudflare Turnstile security integration to combat automated booking exploitation, significantly reducing fraudulent bot activity and protecting platform integrity.",
            "Drove platform scalability initiatives supporting explosive user growth from 97,000 to 800,000+ users, delivering strategic backend optimizations and UX enhancements that accelerated performance by over 50%.",
            "Implemented MyLHDN e-Invois API integration to streamline automated generation of tax-compliant invoices for B2B2C operator partnerships.",
            "Led technical mentorship and developer onboarding programs through comprehensive code reviews, system architecture walkthroughs and documentation standardization.",
        ],
    },
    {
        id: "dwebly",
        company: "Dwebly",
        role: "Frontend Developer",
        period: "2022 – 2023",
        highlights: [
            "Vue.js and Nuxt.js headless ecommerce platform.",
            "REST API integrations.",
            "CMS performance refactors.",
        ],
    },
    {
        id: "thc",
        company: "The Hacker Collective",
        role: "Junior Software Developer",
        period: "2021 – 2022",
        highlights: [
            "Shipped UI components and production features.",
            "Code reviews and deployments.",
        ],
    },
];
