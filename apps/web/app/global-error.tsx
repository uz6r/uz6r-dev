"use client";

import { useEffect } from "react";
import { captureError } from "@/lib/sentry";

// Replaces the whole page when the layout itself fails, so it cannot rely on the site's styles.
const GlobalError = ({ error }: { error: Error }) => {
    useEffect(() => captureError(error), [error]);

    return (
        <html lang="en">
            <head>
                <title>Something went wrong</title>
            </head>
            <body style={{ fontFamily: "system-ui, sans-serif", padding: "2rem", lineHeight: 1.6 }}>
                <main>
                    <h1>Something went wrong</h1>
                    <p>Sorry, the site did not load properly. Trying again usually fixes it.</p>
                    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                    <a href="/">Reload the home page</a>
                </main>
            </body>
        </html>
    );
};

export default GlobalError;
