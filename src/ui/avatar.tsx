"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";

export type AvatarProps = {
    src?: string;
    name?: string;
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    fallback?: React.ReactNode;
} & React.HTMLAttributes<HTMLSpanElement>;

const SIZES: Record<NonNullable<AvatarProps["size"]>, string> = {
    xs: "size-5 text-[10px]",
    sm: "size-6 text-[10px]",
    md: "size-8 text-xs",
    lg: "size-10 text-sm",
    xl: "size-12 text-base"
};

export default function Avatar({
    src,
    name = "",
    size = "md",
    fallback,
    className,
    ...props
}: AvatarProps) {
    const [failed, setFailed] = React.useState(false);

    React.useEffect(() => {
        setFailed(false);
    }, [src]);

    const initials = name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("");

    const showImage = Boolean(src) && !failed;

    return (
        <span
            className={cx(
                cn(
                    "inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full border border-border bg-muted font-medium text-foreground-light",
                    SIZES[size]
                ),
                className
            )}
            aria-label={props["aria-label"] ?? (!showImage && name ? name : undefined)}
            {...props}
            data-supa-ui="avatar"
        >
            {showImage ? (
                <img
                    src={src}
                    alt={name}
                    referrerPolicy="no-referrer"
                    onError={() => setFailed(true)}
                    className={cn("size-full object-cover")}
                />
            ) : (
                fallback ??
                (initials || (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className={cn("size-[55%] text-foreground-muted")}
                    >
                        <circle cx="12" cy="8.5" r="3.5" />
                        <path d="M5 19.5c1.5-3.2 4-4.5 7-4.5s5.5 1.3 7 4.5" />
                    </svg>
                ))
            )}
        </span>
    );
}
