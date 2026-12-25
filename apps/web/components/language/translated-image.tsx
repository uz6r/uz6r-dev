"use client";

import Image, { type ImageProps } from "next/image";
import { useTranslate } from "@/lib/i18n";

/** An image whose description is in the chosen language. */
export const TranslatedImage = ({ alt, ...props }: ImageProps) => {
    const { t } = useTranslate();
    return <Image {...props} alt={t(alt)} />;
};
