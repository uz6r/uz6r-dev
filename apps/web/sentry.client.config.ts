import * as Sentry from "@sentry/nextjs";

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

Sentry.init({
    dsn,
    environment: process.env.NEXT_PUBLIC_VERCEL_ENV || process.env.NODE_ENV,
    enabled: !!dsn,
    tracesSampleRate: 1.0,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
});

// Replay is the largest part of Sentry, so fetch it once the page has loaded.
const addReplay = async () => {
    const { replayIntegration } = await import("@/lib/sentry-replay");
    Sentry.addIntegration(replayIntegration({ maskAllText: true, blockAllMedia: true }));
};

if (dsn) {
    if (document.readyState === "complete") void addReplay();
    else window.addEventListener("load", () => void addReplay(), { once: true });
}
