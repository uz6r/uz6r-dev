import { T } from "@/components/language/translate";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/content/button-link";
import { MessagePage } from "@/components/content/message-page";
import { site } from "@/data/site";

export const metadata: Metadata = { title: `Page not found | ${site.name}` };

const NotFoundPage = () => (
    <MessagePage
        title="Page not found"
        text="This page may have moved, or the link may be wrong. Here are two good places to start."
    >
        <ButtonLink href="/">
            <T>Go to the home page</T>
        </ButtonLink>
        <ButtonLink href="/blog" variant="outline">
            <T>Read the blog</T>
        </ButtonLink>
    </MessagePage>
);

export default NotFoundPage;
