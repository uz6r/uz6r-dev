"use client";

import { useTranslate } from "@/lib/i18n";
import { useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@repo/ui/input";
import { Textarea } from "@repo/ui/textarea";
import { Button } from "@repo/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@repo/ui/form";
import { useToast } from "@repo/ui/toast";
import { createContactFormSchema, SEND_FAILED, type ContactFormValues } from "@/app/contact/schema";
import { cn } from "@repo/ui/utils";
import { submitContactForm } from "@/app/contact/actions";
import { captureError } from "@/lib/sentry";

export const ContactForm = () => {
    const { t } = useTranslate();
    const [loading, setLoading] = useState(false);
    // Changes at once, unlike state, so a quick double press cannot send twice.
    const sending = useRef(false);
    const { add } = useToast();

    const form = useForm<ContactFormValues>({
        resolver: zodResolver(createContactFormSchema(t)),
        defaultValues: { name: "", email: "", message: "" },
        // Errors appear once a field is left, not while it is still being typed.
        mode: "onTouched",
    });

    const canSubmit = form.formState.isValid;

    // Stays until it is closed, so nobody misses that their message did not go out.
    const showError = (title: string) =>
        add({ title: t(title), type: "error", priority: "high", timeout: 0 });

    async function onSubmit(data: ContactFormValues) {
        if (sending.current) return;
        sending.current = true;
        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("name", data.name);
            formData.append("email", data.email);
            formData.append("message", data.message);

            const result = await submitContactForm(null, formData);

            if (!result.ok) {
                showError(result.error);
                return;
            }

            add({ title: t("Message sent successfully."), type: "primary" });
            form.reset();
        } catch (e) {
            captureError(e instanceof Error ? e : new Error(String(e)));
            showError(SEND_FAILED);
        } finally {
            sending.current = false;
            setLoading(false);
        }
    }

    return (
        <Form {...form}>
            <form
                onSubmit={(event) => form.handleSubmit(onSubmit)(event)}
                className="space-y-4"
                noValidate
            >
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t("Name")}</FormLabel>
                            <FormControl>
                                <Input
                                    placeholder={t("Your name")}
                                    autoComplete="name"
                                    aria-required
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t("Email")}</FormLabel>
                            <FormControl>
                                <Input
                                    type="email"
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    aria-required
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t("Message")}</FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder={t("Your message")}
                                    rows={4}
                                    aria-required
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                {/* Looks inactive until the form is filled in, but pressing it early moves focus to the first field to fix. */}
                <span className="mt-4 block">
                    <Button
                        type="submit"
                        variant={canSubmit && !loading ? "default" : "disabled"}
                        className={cn(!canSubmit && "dark:text-foreground/75 cursor-pointer")}
                        aria-disabled={loading}
                        aria-busy={loading}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="size-4 animate-spin" aria-hidden />
                                <span className="sr-only">{t("Sending")}</span>
                            </>
                        ) : (
                            t("Send")
                        )}
                    </Button>
                </span>
            </form>
        </Form>
    );
};
