import { z } from "zod";

/** Shown when sending fails for a reason the visitor cannot fix. */
export const SEND_FAILED = "Your message could not be sent. Please try again in a moment.";

const asIs = (text: string) => text;

/** Pass a translate function to get the messages in the visitor's language. */
export const createContactFormSchema = (t: (text: string) => string = asIs) =>
    z.object({
        name: z.string().trim().min(1, t("Name is required")).max(100, t("Name is too long")),
        email: z.string().trim().min(1, t("Email is required")).email(t("Invalid email")),
        message: z
            .string()
            .trim()
            .min(1, t("Message is required"))
            .max(5000, t("Message is too long")),
    });

export type ContactFormValues = z.infer<ReturnType<typeof createContactFormSchema>>;
