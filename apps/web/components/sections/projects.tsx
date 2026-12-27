import { T } from "@/components/language/translate";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NewTabHint } from "@/components/content/new-tab-hint";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/utils";
import type { Entry } from "@/types/entry";

const PROJECT_TYPE = "project";

interface ProjectsProps {
    entries: Entry[];
    title?: string | null;
}

const ProjectShowcase = ({ entry }: { entry: Entry }) => {
    const { tagline, stack = [] } = entry.metadata ?? {};
    const [light, dark] = entry.image_urls ?? [];
    const images = [
        { src: light, mode: dark && "dark:hidden" },
        { src: dark, mode: "hidden dark:block" },
    ];

    return (
        <article className="overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm">
            <div className="flex flex-col items-center px-6 pt-12 text-center sm:px-12 sm:pt-16">
                <h3 className="text-4xl font-semibold tracking-tight sm:text-6xl">{entry.title}</h3>
                {tagline && (
                    <p className="mt-3 text-lg sm:text-xl">
                        <T>{tagline}</T>
                    </p>
                )}
                {entry.description && (
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-balance text-muted-foreground">
                        <T>{entry.description}</T>
                    </p>
                )}
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                    {entry.slug && (
                        <Link
                            href={`/projects/${entry.slug}`}
                            className="inline-flex items-center rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
                        >
                            <T>Read the case study</T>
                        </Link>
                    )}
                    {entry.url && (
                        <a
                            href={entry.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
                        >
                            <T values={{ site: new URL(entry.url).hostname }}>{"Visit {{site}}"}</T>
                            <ArrowUpRight className="size-4" aria-hidden />
                            <NewTabHint />
                        </a>
                    )}
                </div>
                {stack.length > 0 && (
                    <p className="mt-6 text-xs text-muted-foreground">{stack.join(" · ")}</p>
                )}
            </div>
            {images.map(
                ({ src, mode }) =>
                    src && (
                        <Image
                            key={src}
                            src={src}
                            alt={`${entry.title} home page`}
                            width={746}
                            height={444}
                            sizes="(min-width: 768px) 624px, 90vw"
                            className={cn(
                                "mx-auto mt-10 h-auto w-[calc(100%-3rem)] rounded-t-xl shadow-2xl ring-1 ring-black/10 sm:w-[calc(100%-6rem)] dark:ring-white/15",
                                mode
                            )}
                        />
                    )
            )}
        </article>
    );
};

export const Projects = ({ entries, title = "Projects" }: ProjectsProps) => {
    const projects = entries.filter((e) => e.type === PROJECT_TYPE);

    return (
        <Section>
            <Container>
                {title && (
                    <h2
                        className="animate-fade-in-up text-muted-foreground mb-8 text-sm font-medium uppercase tracking-wider opacity-0"
                        style={{ animationDelay: "100ms" }}
                    >
                        <T>{title}</T>
                    </h2>
                )}
                <div className="space-y-8">
                    {projects.map((entry, i) => (
                        <div
                            key={entry.id}
                            className="animate-fade-in-up opacity-0"
                            style={{ animationDelay: `${200 + i * 80}ms` }}
                        >
                            <ProjectShowcase entry={entry} />
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
};
