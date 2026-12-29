"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { RADIUS_CLASS_MAP, useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";

export type TextareaSlot = "root" | "label" | "textarea" | "footer" | "error" | "hint" | "count";

export type TextareaProps = {
    label?: string;
    hint?: string;
    error?: string;
    variant?: "default" | "filled";
    radius?: SupaUIRadius;
    showCount?: boolean;
    containerClassName?: string;
    classNames?: SlotClassNames<TextareaSlot>;
    styles?: SlotStyles<TextareaSlot>;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const VARIANTS: Record<NonNullable<TextareaProps["variant"]>, string> = {
    default: "border-control bg-field hover:border-control-hover",
    filled: "border-transparent bg-muted hover:bg-accent"
};

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
    {
        label,
        hint,
        error,
        variant: variantProp,
        radius: radiusProp,
        showCount = false,
        className,
        containerClassName,
        classNames,
        styles,
        style,
        id,
        rows = 4,
        disabled,
        maxLength,
        value,
        defaultValue,
        onChange,
        ...props
    },
    ref
) {
    const ctx = useComponentDefaults("textarea");
    const variant = variantProp ?? ctx.defaults.variant ?? "default";
    const radius = radiusProp ?? ctx.defaults.radius;

    const generatedId = React.useId();
    const textareaId = id ?? generatedId;
    const descriptionId = `${textareaId}-description`;
    const errorId = `${textareaId}-error`;
    const [innerLength, setInnerLength] = React.useState(
        typeof defaultValue === "string" ? defaultValue.length : 0
    );

    const currentLength = typeof value === "string" ? value.length : innerLength;

    return (
        <div
            data-supa-ui="textarea"
            style={styles?.root}
            className={cx(
                cn("flex w-full flex-col gap-1.5"),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", containerClassName))
            )}
        >
            {label && (
                <label
                    htmlFor={textareaId}
                    style={styles?.label}
                    className={cx(
                        cn("text-sm font-medium leading-none text-foreground", disabled && "opacity-60"),
                        classNames?.label
                    )}
                >
                    {label}
                </label>
            )}

            <textarea
                ref={ref}
                id={textareaId}
                rows={rows}
                disabled={disabled}
                maxLength={maxLength}
                value={value}
                defaultValue={defaultValue}
                onChange={(event) => {
                    if (value === undefined) setInnerLength(event.target.value.length);
                    onChange?.(event);
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : hint ? descriptionId : undefined}
                style={{ ...styles?.textarea, ...style }}
                className={cx(
                    cn(
                        "flex w-full min-w-0 resize-y border px-[var(--sui-control-px-md)] py-2 text-sm leading-relaxed text-foreground placeholder:text-foreground-muted transition-[border-color,background-color,box-shadow] duration-150 focus:border-control-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/40",
                        radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-md)]",
                        VARIANTS[variant]
                    ),
                    cx(classNames?.textarea ?? "", className)
                )}
                {...props}
            />

            {(error || hint || (showCount && maxLength !== undefined)) && (
                <div style={styles?.footer} className={cx(cn("flex items-start justify-between gap-2"), classNames?.footer)}>
                    <div className={cn("min-w-0")}>
                        {error && (
                            <span id={errorId} role="alert" style={styles?.error} className={cx(cn("text-xs text-destructive"), classNames?.error)}>
                                {error}
                            </span>
                        )}

                        {!error && hint && (
                            <span id={descriptionId} style={styles?.hint} className={cx(cn("text-xs text-foreground-muted"), classNames?.hint)}>
                                {hint}
                            </span>
                        )}
                    </div>

                    {showCount && maxLength !== undefined && (
                        <span style={styles?.count} className={cx(cn("shrink-0 text-xs tabular-nums text-foreground-muted"), classNames?.count)}>
                            {currentLength}/{maxLength}
                        </span>
                    )}
                </div>
            )}
        </div>
    );
});

export default Textarea;
