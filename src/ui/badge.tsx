import * as React from "react";
import { cn, cx } from "../lib/cn";

export type BadgeProps = {
    variant?: "default" | "primary" | "success" | "warning" | "outline" | "danger";
    size?: "sm" | "md";
} & React.HTMLAttributes<HTMLSpanElement>;

const VARIANTS: Record<NonNullable<BadgeProps["variant"]>, string> = {
    default: "border-border bg-muted text-foreground-light",
    primary: "border-primary/35 bg-primary/12 text-primary-text",
    success: "border-primary/35 bg-primary/12 text-primary-text",
    warning: "border-warning/35 bg-warning/12 text-warning-text",
    outline: "border-border-strong bg-transparent text-foreground-light",
    danger: "border-destructive/35 bg-destructive/12 text-destructive"
};

const SIZES: Record<NonNullable<BadgeProps["size"]>, string> = {
    sm: "h-5 px-1.5 text-[11px] leading-none",
    md: "h-6 px-2 text-xs leading-none"
};

export default function Badge({
    variant = "default",
    size = "md",
    className,
    children,
    ...props
}: BadgeProps) {
    return (
        <span
            className={cx(
                cn(
                    "inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-md border font-medium tabular-nums [&_svg]:size-3 [&_svg]:shrink-0",
                    VARIANTS[variant],
                    SIZES[size]
                ),
                className
            )}
            {...props}
            data-supa-ui="badge"
        >
            {children}
        </span>
    );
}
