import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { TitledSection } from "@/components/content/titled-section";
import { Body, ItemTitle } from "@/components/content/typography";
import { courtsite } from "@/data/courtsite";

export const CaseStudyLink = () => (
    <TitledSection title="Case study">
        <Link href="/projects/courtsite" className="group flex items-center justify-between gap-4">
            <div className="space-y-1">
                <ItemTitle>{courtsite.title}</ItemTitle>
                <Body>{courtsite.tagline}</Body>
            </div>
            <ChevronRight
                className="text-muted-foreground group-hover:text-foreground size-4 shrink-0 transition-colors"
                aria-hidden
            />
        </Link>
    </TitledSection>
);
