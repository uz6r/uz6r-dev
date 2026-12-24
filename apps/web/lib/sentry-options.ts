import type { init } from "@sentry/nextjs";

type SentryOptions = NonNullable<Parameters<typeof init>[0]>;

// Visitors type their name, email and message into the contact form, so nothing they send is recorded.
// Sentry collects request bodies and IP addresses unless told not to.
const dataCollection: SentryOptions["dataCollection"] = {
    userInfo: false,
    cookies: false,
    httpHeaders: { request: false, response: false },
    httpBodies: [],
    urlQueryParams: false,
    genAI: { inputs: false, outputs: false },
    databaseQueryData: false,
    queues: false,
    graphQL: { document: false, variables: false },
};

export const sentryOptions = (dsn: string | undefined): SentryOptions => ({
    dsn,
    environment: process.env.NEXT_PUBLIC_VERCEL_ENV || process.env.NODE_ENV,
    enabled: !!dsn,
    tracesSampleRate: 1.0,
    dataCollection,
});
