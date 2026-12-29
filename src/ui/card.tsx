"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { RADIUS_CLASS_MAP, useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";

type DivProps = React.HTMLAttributes<HTMLDivElement>;

export type CardHeaderProps = {
    bordered?: boolean;
} & DivProps;

export function CardHeader({ bordered, className, ...props }: CardHeaderProps) {
    const ctx = useComponentDefaults("card");
    const showBorder = bordered ?? ctx.defaults.headerBordered ?? true;

    return (
        <div
            className={cx(
                cn(
                    "flex flex-col gap-1 px-[var(--sui-card-px)] py-[var(--sui-card-py)]",
                    showBorder && "border-b border-border"
                ),
                className
            )}
            {...props}
            data-supa-ui="card-header"
        />
    );
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h3
            className={cx(cn("text-sm font-semibold tracking-tight text-card-foreground"), className)}
            {...props}
            data-supa-ui="card-title"
        />
    );
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
    return (
        <p
            className={cx(cn("text-sm leading-relaxed text-foreground-muted"), className)}
            {...props}
            data-supa-ui="card-description"
        />
    );
}

export function CardContent({ className, ...props }: DivProps) {
    return (
        <div
            className={cx(cn("px-[var(--sui-card-px)] py-[var(--sui-card-py)]"), className)}
            {...props}
            data-supa-ui="card-content"
        />
    );
}

export function CardFooter({ className, ...props }: DivProps) {
    return (
        <div
            className={cx(
                cn("flex flex-wrap items-center gap-2 border-t border-border px-[var(--sui-card-px)] py-3"),
                className
            )}
            {...props}
            data-supa-ui="card-footer"
        />
    );
}

export type CardProps = {
    variant?: "default" | "elevated" | "flat" | "outline";
    radius?: SupaUIRadius;
    interactive?: boolean;
    classNames?: SlotClassNames<"root">;
    styles?: SlotStyles<"root">;
} & DivProps;

const VARIANTS: Record<NonNullable<CardProps["variant"]>, string> = {
    default: "border border-border bg-card",
    elevated: "border border-border bg-card shadow-[var(--sui-shadow-card)]",
    flat: "border border-transparent bg-muted/60",
    outline: "border border-border-strong bg-transparent"
};

const Card = React.forwardRef<HTMLDivElement, CardProps>(function Card(
    {
        variant: variantProp,
        radius: radiusProp,
        interactive = false,
        className,
        classNames,
        styles,
        style,
        ...props
    },
    ref
) {
    const ctx = useComponentDefaults("card");
    const variant = variantProp ?? ctx.defaults.variant ?? "default";
    const radius = radiusProp ?? ctx.defaults.radius;

    return (
        <div
            ref={ref}
            style={{ ...styles?.root, ...style }}
            className={cx(
                cn(
                    "overflow-hidden text-card-foreground",
                    radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-lg)]",
                    VARIANTS[variant],
                    interactive &&
                        "cursor-pointer transition-[border-color,background-color,box-shadow,transform] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                ),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
            {...props}
            data-supa-ui="card"
        />
    );
});

export default Card;
