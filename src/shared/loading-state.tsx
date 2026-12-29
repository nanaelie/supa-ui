"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles } from "../theme/types";
import Spinner, { type SpinnerProps } from "../ui/spinner";

export type LoadingStateSlot = "root" | "spinner" | "label";

export type LoadingStateProps = {
    label?: string;
    size?: SpinnerProps["size"];
    inline?: boolean;
    spinner?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
    classNames?: SlotClassNames<LoadingStateSlot>;
    styles?: SlotStyles<LoadingStateSlot>;
};

export default function LoadingState({
    label: labelProp,
    size: sizeProp,
    inline = false,
    spinner,
    className,
    style,
    classNames,
    styles
}: LoadingStateProps) {
    const ctx = useComponentDefaults("loadingState");
    const label = labelProp ?? ctx.defaults.label ?? "Loading...";
    const size = sizeProp ?? ctx.defaults.size ?? "lg";

    return (
        <div
            data-supa-ui="loading-state"
            role="status"
            aria-live="polite"
            style={{ ...styles?.root, ...style }}
            className={cx(
                cn(
                    "flex items-center justify-center text-sm text-foreground-muted",
                    inline ? "inline-flex flex-row gap-2 py-0" : "w-full flex-col gap-3 py-14"
                ),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
        >
            <span style={styles?.spinner} className={classNames?.spinner}>
                {spinner ?? <Spinner size={size} variant="primary" label={label} />}
            </span>
            <span style={styles?.label} className={classNames?.label}>
                {label}
            </span>
        </div>
    );
}
