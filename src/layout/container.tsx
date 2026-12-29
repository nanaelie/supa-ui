"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles } from "../theme/types";

export type ContainerProps = {
    size?: "sm" | "md" | "lg" | "xl" | "full";
    classNames?: SlotClassNames<"root">;
    styles?: SlotStyles<"root">;
} & React.HTMLAttributes<HTMLDivElement>;

const SIZES: Record<NonNullable<ContainerProps["size"]>, string> = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-6xl",
    xl: "max-w-7xl",
    full: "max-w-none"
};

export default function Container({
    size: sizeProp,
    className,
    classNames,
    styles,
    style,
    ...props
}: ContainerProps) {
    const ctx = useComponentDefaults("container");
    const size = sizeProp ?? ctx.defaults.size ?? "xl";

    return (
        <div
            style={{ ...styles?.root, ...style }}
            className={cx(
                cn("mx-auto w-full px-4 sm:px-6 lg:px-8", SIZES[size]),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
            {...props}
            data-supa-ui="container"
        />
    );
}
