import { site } from "@/data/site";

// What the resume and CV add to data/experience.ts. The site page and both PDFs read from here.
export const resume = {
    title: "Software Engineer, Full Stack",
    summary:
        "Full-stack software engineer with 5 years of experience building production systems with Go, Python, TypeScript, Next.js, GraphQL and PostgreSQL. Now building internal platform features for GXBank. Before that, worked on the backend at Courtsite as it grew from 97,000 to 800,000+ users.",
    location: "Petaling Jaya, Malaysia",

    // The one-page resume leads with the current role. Older roles keep only the work that
    // supports it, as positions in data/experience.ts. Roles missing here are on the CV only.
    onePage: {
        summary:
            "Full-stack software engineer with 5 years of experience, now building Go and gRPC backend services and a web frontend for GXBank's internal operations platform. Work covers customer refunds, e-invoicing, application security and platform resilience. Previously built payments, refunds and e-invoicing at Courtsite as it grew from 97,000 to 800,000+ users.",
        highlights: {
            gxbank: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
            courtsite: [0, 3, 4, 5, 1, 9],
            dwebly: [0, 1],
            thc: [0],
        } as Record<string, number[]>,
        skills: [
            { group: "Languages", items: "Go, TypeScript, Python, JavaScript, Bash" },
            { group: "Backend", items: "gRPC, GraphQL, REST APIs, Temporal, Apache Kafka, Appian" },
            { group: "Frontend", items: "React, Next.js, Tailwind CSS" },
            { group: "Data", items: "PostgreSQL, Redis, Amazon S3" },
            {
                group: "Security & Testing",
                items: "Application Security, Role-Based Access Control (RBAC), OAuth, JWT, End-to-End Testing, Pytest",
            },
            { group: "Platform", items: "Datadog, Sentry, Docker, CI/CD (GitHub Actions), Git" },
        ],
    },

    // Extra detail for the CV only.
    fullCv: {
        highlights: {
            courtsite: ["Added logging and monitoring to help diagnose production issues"],
            dwebly: ["Kept the UI fast and stable during peak traffic"],
            thc: ["Took part in code reviews"],
        } as Record<string, string[]>,
        project: [
            "Built a Go service that reads .fit and .gpx files, with separate readers for COROS, Garmin and Amazfit",
            "Simplified routes with the Ramer-Douglas-Peucker algorithm, taking a marathon file from 17,894 records to 919 route points",
            "Calculated elevation gain from noisy altitude data when the watch has no saved total",
            "Looked up weather and time zone from the start of the run, with a fallback if one provider fails",
            "Exported posters as images in the browser, in 3:4, 1:1 and 9:16",
        ],
        running: [
            "Marathon 4:58:29, KL Standard Chartered Marathon, October 2025",
            "Half marathon 2:09:50, SCORE Marathon, 2025",
            "10K 52:53, XTEP 10K, May 2026",
        ],
    },

    // Contracting employer, shown before the client it placed me with. PDFs only.
    employers: { gxbank: "My Valiant" } as Record<string, string>,

    // Shown after the company name.
    locations: {
        courtsite: "Setia Alam, SGR",
        dwebly: "Puchong, SGR",
        thc: "Petaling Jaya, SGR (WFH)",
        tmrnd: "Cyberjaya, SGR",
    } as Record<string, string>,

    skills: [
        { group: "Programming Languages", items: "TypeScript, Python, Go, JavaScript, Bash, Zsh" },
        {
            group: "Frontend",
            items: "Next.js, React, Vue.js, Nuxt.js, Vite, Tailwind CSS, HTML, CSS",
        },
        {
            group: "Backend & APIs",
            items: "gRPC, GraphQL (Strawberry, Graphene), REST APIs, SQLAlchemy, Alembic, Appian",
        },
        { group: "Databases & Caching", items: "PostgreSQL, Redis, Amazon S3" },
        {
            group: "Workflows & Infrastructure",
            items: "Temporal, Apache Kafka, CI/CD (GitHub Actions), Cloudflare (Workers), Docker, Git",
        },
        { group: "Testing", items: "Pytest, Jest, End-to-End Testing" },
        { group: "Observability", items: "Datadog, Sentry" },
        { group: "Auth & Security", items: "JWT, OAuth, Role-Based Access Control (RBAC)" },
    ],

    project: {
        name: "TracePace",
        url: "https://uzairzahari.com/projects/tracepace",
        text: "Turns .fit and .gpx run files into race posters. Built solo with Go, Next.js, TypeScript and PostgreSQL.",
    },

    education: {
        school: "Universiti Teknologi MARA",
        campus: "Tapah, PRK",
        award: "Diploma, Computer Science",
        date: "Feb 2020",
        notes: [
            "Dean's List Award, Semester 4 & 5; 3.5/4.0 CGPA",
            "Executive Council Member of Non-Residence Representative 2019/2020",
        ],
    },

    spoken: "Bahasa Melayu (Native), English (Fluent)",
    interests: ["Marathon running and strength training", "Sim racing and Formula 1"],

    links: [
        { label: "uzairzahari.com", href: site.url },
        { label: "linkedin.com/in/uzairzahari", href: site.profiles.linkedin },
        { label: "github.com/uz6r", href: site.profiles.github },
    ],

    files: {
        resume: "/uzair-zahari-resume.pdf",
        cv: "/uzair-zahari-cv.pdf",
    },
};
