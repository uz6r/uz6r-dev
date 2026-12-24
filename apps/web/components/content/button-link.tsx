"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { buttonVariants } from "@repo/ui/button";

interface ButtonLinkProps extends ComponentProps<typeof Link> {
    variant?: "default" | "outline";
}

/** A link that looks like a button. */
export const ButtonLink = ({ variant = "default", className, ...props }: ButtonLinkProps) => (
    <Link {...props} className={buttonVariants({ variant, className })} />
);
