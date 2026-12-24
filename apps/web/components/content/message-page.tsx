import { T } from "@/components/language/translate";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Body } from "@/components/content/typography";

interface MessagePageProps {
    title: string;
    text: string;
    children: ReactNode;
}

/** A page with one short message and a way forward, for missing pages and errors. */
export const MessagePage = ({ title, text, children }: MessagePageProps) => (
    <main>
        <Section>
            <Container className="space-y-6">
                <div className="space-y-2">
                    <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                        <T>{title}</T>
                    </h1>
                    <Body>{text}</Body>
                </div>
                <div className="flex flex-wrap gap-3">{children}</div>
            </Container>
        </Section>
    </main>
);
