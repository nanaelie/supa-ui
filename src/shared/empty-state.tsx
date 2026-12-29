"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { RADIUS_CLASS_MAP, useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";

export type EmptyStateSlot = "root" | "icon" | "textWrapper" | "title" | "description" | "action";

export type EmptyStateProps = {
    title?: string;
    description?: string;
    icon?: React.ReactNode;
    action?: React.ReactNode;
    variant?: "default" | "bordered" | "minimal";
    size?: "sm" | "md" | "lg";
    radius?: SupaUIRadius;
    classNames?: SlotClassNames<EmptyStateSlot>;
    styles?: SlotStyles<EmptyStateSlot>;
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
    variant: variantProp,
    size: sizeProp,
    radius: radiusProp,
    className,
    style,
    classNames,
    styles,
    ...props
}: EmptyStateProps) {
    const ctx = useComponentDefaults("emptyState");
    const variant = variantProp ?? ctx.defaults.variant ?? "default";
    const size = sizeProp ?? ctx.defaults.size ?? "md";
    const radius = radiusProp ?? ctx.defaults.radius;

    return (
        <aside
            role="status"
            style={{ ...styles?.root, ...style }}
            className={cx(
                cn(
                    "flex w-full flex-col items-center justify-center text-center",
                    radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-xl)]",
                    VARIANTS[variant],
                    SIZES[size].root
                ),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
            {...props}
            data-supa-ui="empty-state"
        >
            {icon && (
                <div
                    aria-hidden="true"
                    style={styles?.icon}
                    className={cx(
                        cn(
                            "flex items-center justify-center rounded-[var(--sui-radius-lg)] border border-border bg-background text-foreground-muted [&_svg]:shrink-0",
                            SIZES[size].iconBox
                        ),
                        classNames?.icon
                    )}
                >
                    {icon}
                </div>
            )}

            {(title || description) && (
                <div style={styles?.textWrapper} className={cx(cn("flex max-w-md flex-col items-center gap-y-1 text-balance"), classNames?.textWrapper)}>
                    {title && (
                        <h3 style={styles?.title} className={cx(cn("text-sm font-semibold text-foreground"), classNames?.title)}>
                            {title}
                        </h3>
                    )}

                    {description && (
                        <p style={styles?.description} className={cx(cn("text-sm leading-relaxed text-foreground-muted"), classNames?.description)}>
                            {description}
                        </p>
                    )}
                </div>
            )}

            {action && (
                <div style={styles?.action} className={cx(cn("flex flex-wrap items-center justify-center gap-2 pt-1"), classNames?.action)}>
                    {action}
                </div>
            )}
        </aside>
    );
}