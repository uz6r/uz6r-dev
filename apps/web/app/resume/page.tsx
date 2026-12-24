import { Download } from "lucide-react";
import { RowList } from "@/components/content/row-list";
import { TitledSection } from "@/components/content/titled-section";
import { Body } from "@/components/content/typography";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Navbar } from "@/components/navbar";
import { Experience } from "@/components/sections/experience";
import { experience } from "@/data/experience";
import { resume } from "@/data/resume";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    path: "/resume",
    title: "Resume",
    description: `Resume and CV of ${site.name} (${site.fullName}), full-stack software engineer in Malaysia.`,
});

const DOWNLOADS = [
    { href: resume.files.resume, label: "Resume, one page (PDF)" },
    { href: resume.files.cv, label: "Full CV (PDF)" },
];

const ResumePage = () => {
    const { education } = resume;

    return (
        <>
            <Navbar />
            <main>
                <Section className="border-b">
                    <Container>
                        <h1 className="text-2xl font-semibold tracking-tight">Resume</h1>
                        <div className="mt-2 max-w-xl">
                            <Body>{resume.summary}</Body>
                        </div>
                        <div className="mt-6 flex flex-wrap gap-3">
                            {DOWNLOADS.map(({ href, label }) => (
                                <a
                                    key={href}
                                    href={href}
                                    download
                                    className="hover:bg-accent inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors"
                                >
                                    <Download className="size-4" aria-hidden />
                                    {label}
                                </a>
                            ))}
                        </div>
                    </Container>
                </Section>
                <Experience items={experience} />
                <TitledSection title="Skills">
                    <RowList
                        rows={resume.skills.map(({ group, items }) => ({
                            title: group,
                            detail: items,
                        }))}
                    />
                </TitledSection>
                <TitledSection title="Education">
                    <RowList
                        rows={[
                            {
                                title: education.award,
                                detail: `${education.school} · ${education.notes.join(" · ")}`,
                                value: education.date,
                            },
                        ]}
                    />
                </TitledSection>
            </main>
        </>
    );
};

export default ResumePage;
