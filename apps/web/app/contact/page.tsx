import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Navbar } from "@/components/navbar";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact-form";

export const metadata = pageMetadata({
    path: "/contact",
    title: "Contact",
    description: "Get in touch with Uzair Zahari, software engineer based in Malaysia.",
});

// Always read env at request time so CONTACT_TO_EMAIL is current (e.g. after GitHub Actions sync).
export const dynamic = "force-dynamic";

// Contact form intentionally lightweight.
// Designed to migrate later to backend or graphql without UI changes.
// Resend: first-class Next.js/Vercel support, recipient email stays server-side.

const ContactPage = () => {
    return (
        <>
            <Navbar />
            <main>
                <Section>
                    <Container className="space-y-6">
                        <div>
                            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                                Contact
                            </h1>
                            <p className="text-muted-foreground mt-1 text-sm">
                                Send a message and I&apos;ll get back to you.
                            </p>
                        </div>
                        <ContactForm />
                    </Container>
                </Section>
            </main>
        </>
    );
};

export default ContactPage;
