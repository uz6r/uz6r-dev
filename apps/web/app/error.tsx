"use client";

import { T } from "@/components/language/translate";
import { useEffect } from "react";
import { Button, buttonVariants } from "@repo/ui/button";
import { MessagePage } from "@/components/content/message-page";
import { captureError } from "@/lib/sentry";

interface ErrorPageProps {
    error: Error;
    reset: () => void;
}

const ErrorPage = ({ error, reset }: ErrorPageProps) => {
    useEffect(() => captureError(error), [error]);

    return (
        <MessagePage
            title="Something went wrong"
            text="Sorry, this page did not load properly. Trying again usually fixes it."
        >
            <Button onClick={reset}>
                <T>Try again</T>
            </Button>
            {/* A full page load, in case the app itself is in a bad state. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className={buttonVariants({ variant: "outline" })}>
                <T>Go to the home page</T>
            </a>
        </MessagePage>
    );
};

export default ErrorPage;
