"use server";

import { Resend } from "resend";
import { createContactFormSchema, SEND_FAILED } from "@/app/contact/schema";
import { captureMessage } from "@/lib/sentry";

// Contact form intentionally lightweight.

export type SubmitState = { ok: true } | { ok: false; error: string };

// The reason goes to the logs. Visitors get a message they can act on.
const failed = (reason: string): SubmitState => {
    console.error(`Contact form: ${reason}`);
    captureMessage(`Contact form: ${reason}`, "error");
    return { ok: false, error: SEND_FAILED };
};

export const submitContactForm = async (
    _prevState: SubmitState | null,
    formData: FormData
): Promise<SubmitState> => {
    const parsed = createContactFormSchema().safeParse(Object.fromEntries(formData));
    if (!parsed.success) {
        return { ok: false, error: parsed.error.issues[0]?.message ?? "Please check the form." };
    }

    const { name, email, message } = parsed.data;
    const { RESEND_API_KEY: key, RESEND_FROM: from, CONTACT_TO_EMAIL: to } = process.env;
    if (!key || !from || !to) return failed("email settings are missing");

    try {
        const { data, error } = await new Resend(key).emails.send({
            from,
            to,
            replyTo: email,
            subject: `Portfolio message from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        });

        if (error) return failed(error.message);
        if (!data?.id) return failed("Resend returned no message id");
        return { ok: true };
    } catch (e) {
        return failed(e instanceof Error ? e.message : "unknown error");
    }
};
