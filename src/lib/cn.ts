import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const suiMerge = extendTailwindMerge({
    prefix: "sui",
    extend: {
        classGroups: {
            "text-color": [
                "text-foreground",
                "text-foreground-muted",
                "text-foreground-light",
                "text-foreground-lighter",
                "text-primary-text",
                "text-warning-text",
                "text-info-text"
            ]
        }
    }
});

function prefixToken(token: string): string {
    if (!token) return "";
    if (token.startsWith("sui:")) return token;
    return `sui:${token}`;
}

/**
 * Prefixes Supa UI internal Tailwind classes with `sui:` and merges conflicts
 * using a prefix-aware `tailwind-merge` instance.
 */
export function cn(...inputs: ClassValue[]): string {
    const tokens = clsx(inputs)
        .split(/\s+/)
        .filter(Boolean)
        .map(prefixToken);

    if (tokens.length === 0) return "";
    return suiMerge(tokens.join(" "));
}

/**
 * Combines Supa UI's scoped `sui:` classes with a consumer-provided `className`
 * WITHOUT prefixing the consumer's classes, so host Tailwind utilities continue
 * to work without interference.
 */
export function cx(internal: string, userClassName?: string): string {
    const host = userClassName?.trim();
    if (!host) return internal;
    return internal ? `${internal} ${host}` : host;
}