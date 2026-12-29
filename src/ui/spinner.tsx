"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles } from "../theme/types";

export type SpinnerProps = {
    size?: "sm" | "md" | "lg";
    variant?: "default" | "primary" | "current";
    label?: string;
    thickness?: string | number;
    speed?: string;
    className?: string;
    style?: React.CSSProperties;
    classNames?: SlotClassNames<"root">;
    styles?: SlotStyles<"root">;
};

const SIZES: Record<NonNullable<SpinnerProps["size"]>, string> = {
    sm: "size-3.5 border-[1.75px]",
    md: "size-5 border-2",
    lg: "size-8 border-[2.5px]"
};

const VARIANTS: Record<NonNullable<SpinnerProps["variant"]>, string> = {
    default: "border-foreground-muted",
    primary: "border-primary",
    current: "border-current"
};

export default function Spinner({
    size: sizeProp,
    variant: variantProp,
    label = "Loading",
    thickness,
    speed,
    className,
    style,
    classNames,
    styles
}: SpinnerProps) {
    const ctx = useComponentDefaults("spinner");
    const size = sizeProp ?? ctx.defaults.size ?? "md";
    const variant = variantProp ?? ctx.defaults.variant ?? "default";

    const customStyle: React.CSSProperties = {
        ...(thickness !== undefined ? { borderWidth: thickness } : undefined),
        ...(speed !== undefined ? { animationDuration: speed } : undefined),
        ...styles?.root,
        ...style
    };

    return (
        <span
            data-supa-ui="spinner"
            role="status"
            aria-label={label}
            style={customStyle}
            className={cx(
                cn(
                    "inline-block shrink-0 motion-safe:animate-spin rounded-full border-r-transparent",
                    SIZES[size],
                    VARIANTS[variant]
                ),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
        />
    );
}
