import { T } from "@/components/language/translate";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

interface TitledSectionProps {
    title: string;
    children: ReactNode;
}

// Same heading treatment as the home page sections.
export const TitledSection = ({ title, children }: TitledSectionProps) => {
    return (
        <Section className="py-8 md:py-10">
            <Container>
                <h2
                    className="animate-fade-in-up text-muted-foreground mb-8 text-sm font-medium uppercase tracking-wider opacity-0"
                    style={{ animationDelay: "100ms" }}
                >
                    <T>{title}</T>
                </h2>
                <div className="animate-fade-in-up opacity-0" style={{ animationDelay: "180ms" }}>
                    {children}
                </div>
            </Container>
        </Section>
    );
};
