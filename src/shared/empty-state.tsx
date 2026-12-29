import * as React from "react";
import { cn, cx } from "../lib/cn";

export type EmptyStateProps = {
    title?: string;
    description?: string;
    icon?: React.ReactNode;
    action?: React.ReactNode;
    variant?: "default" | "bordered" | "minimal";
    size?: "sm" | "md" | "lg";
} & React.HTMLAttributes<HTMLElement>;

const VARIANTS: Record<NonNullable<EmptyStateProps["variant"]>, string> = {
    default: "border border-dashed border-border bg-muted/40",
    bordered: "border border-border bg-card",
    minimal: "border border-transparent bg-transparent"
};

const SIZES: Record<NonNullable<EmptyStateProps["size"]>, { root: string; iconBox: string }> = {
    sm: { root: "px-4 py-6 gap-y-2.5", iconBox: "size-9 [&_svg]:size-4" },
    md: { root: "px-5 py-10 gap-y-3", iconBox: "size-11 [&_svg]:size-5" },
    lg: { root: "px-6 py-14 gap-y-4", iconBox: "size-13 [&_svg]:size-6" }
};

export default function EmptyState({
    title,
    description,
    icon,
    action,
    variant = "default",
    size = "md",
    className,
    ...props
}: EmptyStateProps) {
    return (
        <aside
            role="status"
            className={cx(
                cn(
                    "flex w-full flex-col items-center justify-center rounded-xl text-center",
                    VARIANTS[variant],
                    SIZES[size].root
                ),
                className
            )}
            {...props}
            data-supa-ui="empty-state"
        >
            {icon && (
                <div
                    aria-hidden="true"
                    className={cn(
                        "flex items-center justify-center rounded-lg border border-border bg-background text-foreground-muted [&_svg]:shrink-0",
                        SIZES[size].iconBox
                    )}
                >
                    {icon}
                </div>
            )}

            {(title || description) && (
                <div className={cn("flex max-w-md flex-col items-center gap-y-1 text-balance")}>
                    {title && (
                        <h3 className={cn("text-sm font-semibold text-foreground")}>
                            {title}
                        </h3>
                    )}

                    {description && (
                        <p className={cn("text-sm leading-relaxed text-foreground-muted")}>
                            {description}
                        </p>
                    )}
                </div>
            )}

            {action && (
                <div className={cn("flex flex-wrap items-center justify-center gap-2 pt-1")}>
                    {action}
                </div>
            )}
        </aside>
    );
}