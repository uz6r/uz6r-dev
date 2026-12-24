import { z } from "zod";

/** Shown when sending fails for a reason the visitor cannot fix. */
export const SEND_FAILED = "Your message could not be sent. Please try again in a moment.";

export const contactFormSchema = z.object({
    name: z.string().trim().min(1, "Name is required").max(100, "Name is too long"),
    email: z.string().trim().min(1, "Email is required").email("Invalid email"),
    message: z.string().trim().min(1, "Message is required").max(5000, "Message is too long"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
