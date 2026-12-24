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
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/blog" variant="outline">
            Read the blog
        </ButtonLink>
    </MessagePage>
);

export default NotFoundPage;
