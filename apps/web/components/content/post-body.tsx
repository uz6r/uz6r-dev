import { T } from "@/components/language/translate";
import { TranslatedImage } from "@/components/language/translated-image";
import { NewTabHint } from "@/components/content/new-tab-hint";
import type { Post, PostBlock, TextSpan } from "@/types/post";

const Spans = ({ spans }: { spans: TextSpan[] }) =>
    spans.map(({ text, bold, italic, href }, i) => {
        let node: React.ReactNode = <T>{text}</T>;
        if (italic) node = <em>{node}</em>;
        if (bold) node = <strong className="text-foreground font-medium">{node}</strong>;
        if (href) {
            node = (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground underline underline-offset-2 transition-colors"
                >
                    {node}
                    <NewTabHint />
                </a>
            );
        }
        return <span key={i}>{node}</span>;
    });

const Block = ({ block }: { block: PostBlock }) => {
    switch (block.type) {
        case "heading":
            return (
                <h2 className="pt-4 text-lg font-semibold tracking-tight">
                    <Spans spans={block.content} />
                </h2>
            );
        case "quote":
            return (
                <blockquote className="border-foreground/30 border-l-2 pl-4 leading-relaxed italic">
                    <Spans spans={block.content} />
                </blockquote>
            );
        case "code":
            return (
                <pre
                    lang="en"
                    className="bg-muted overflow-x-auto rounded-md p-4 font-mono text-sm leading-relaxed"
                >
                    {/* Code is the same in every language. */}
                    {block.content.map(({ text }) => text).join("")}
                </pre>
            );
        case "list": {
            const List = block.ordered ? "ol" : "ul";
            return (
                <List
                    className={`text-muted-foreground space-y-2 pl-5 leading-relaxed ${block.ordered ? "list-decimal" : "list-disc"}`}
                >
                    {block.items.map((item, i) => (
                        <li key={i}>
                            <Spans spans={item} />
                        </li>
                    ))}
                </List>
            );
        }
        case "image":
            return (
                <figure className="space-y-2">
                    <TranslatedImage
                        src={block.src}
                        alt={block.alt ?? ""}
                        width={1024}
                        height={683}
                        sizes="(min-width: 768px) 720px, 92vw"
                        className="h-auto w-full rounded-lg"
                    />
                    {block.caption.length > 0 && (
                        <figcaption className="text-muted-foreground text-xs">
                            <Spans spans={block.caption} />
                        </figcaption>
                    )}
                </figure>
            );
        default:
            return (
                <p className="text-muted-foreground leading-relaxed">
                    <Spans spans={block.content} />
                </p>
            );
    }
};

export const PostBody = ({ blocks }: Pick<Post, "blocks">) => (
    <div className="space-y-5">
        {blocks.map((block, i) => (
            <Block key={i} block={block} />
        ))}
    </div>
);
