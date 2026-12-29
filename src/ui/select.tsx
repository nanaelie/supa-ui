"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { RADIUS_CLASS_MAP, useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";

export type SelectOption = {
    value: string;
    label: string;
    disabled?: boolean;
};

export type SelectSlot = "root" | "label" | "wrapper" | "select" | "chevron" | "error" | "hint";

export type SelectProps = {
    label?: string;
    hint?: string;
    error?: string;
    placeholder?: string;
    size?: "sm" | "md" | "lg";
    variant?: "default" | "filled";
    radius?: SupaUIRadius;
    chevronIcon?: React.ReactNode;
    options?: SelectOption[];
    containerClassName?: string;
    classNames?: SlotClassNames<SelectSlot>;
    styles?: SlotStyles<SelectSlot>;
} & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size">;

const SIZES: Record<NonNullable<SelectProps["size"]>, string> = {
    sm: "h-[var(--sui-control-h-sm)] pl-[var(--sui-control-px-sm)] pr-8 text-xs",
    md: "h-[var(--sui-control-h-md)] pl-[var(--sui-control-px-md)] pr-9 text-sm",
    lg: "h-[var(--sui-control-h-lg)] pl-[var(--sui-control-px-lg)] pr-10 text-sm"
};

const VARIANTS: Record<NonNullable<SelectProps["variant"]>, string> = {
    default: "border-control bg-field hover:border-control-hover",
    filled: "border-transparent bg-muted hover:bg-accent"
};

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(
    {
        label,
        hint,
        error,
        placeholder,
        size: sizeProp,
        variant: variantProp,
        radius: radiusProp,
        chevronIcon,
        options,
        className,
        containerClassName,
        classNames,
        styles,
        style,
        id,
        disabled,
        children,
        ...props
    },
    ref
) {
    const ctx = useComponentDefaults("select");
    const size = sizeProp ?? ctx.defaults.size ?? "md";
    const variant = variantProp ?? ctx.defaults.variant ?? "default";
    const radius = radiusProp ?? ctx.defaults.radius;

    const generatedId = React.useId();
    const selectId = id ?? generatedId;
    const descriptionId = `${selectId}-description`;
    const errorId = `${selectId}-error`;

    return (
        <div
            data-supa-ui="select"
            style={styles?.root}
            className={cx(
                cn("flex w-full flex-col gap-1.5"),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", containerClassName))
            )}
        >
            {label && (
                <label
                    htmlFor={selectId}
                    style={styles?.label}
                    className={cx(
                        cn("text-sm font-medium leading-none text-foreground", disabled && "opacity-60"),
                        classNames?.label
                    )}
                >
                    {label}
                </label>
            )}

            <div style={styles?.wrapper} className={cx(cn("relative flex w-full items-center"), classNames?.wrapper)}>
                <select
                    ref={ref}
                    id={selectId}
                    disabled={disabled}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : hint ? descriptionId : undefined}
                    style={{ ...styles?.select, ...style }}
                    className={cx(
                        cn(
                            "w-full min-w-0 cursor-pointer appearance-none border text-foreground transition-[border-color,background-color,box-shadow] duration-150 focus:border-control-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/40",
                            radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-md)]",
                            VARIANTS[variant],
                            SIZES[size]
                        ),
                        cx(classNames?.select ?? "", className)
                    )}
                    {...props}
                >
                    {placeholder !== undefined && (
                        <option value="" disabled>
                            {placeholder}
                        </option>
                    )}
                    {options
                        ? options.map((option) => (
                              <option key={option.value} value={option.value} disabled={option.disabled}>
                                  {option.label}
                              </option>
                          ))
                        : children}
                </select>

                <span
                    aria-hidden="true"
                    style={styles?.chevron}
                    className={cx(
                        cn("pointer-events-none absolute right-2.5 flex items-center text-foreground-muted [&_svg]:size-4", disabled && "opacity-50"),
                        classNames?.chevron
                    )}
                >
                    {chevronIcon ?? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m6 9 6 6 6-6" />
                        </svg>
                    )}
                </span>
            </div>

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
    );
});

export default Select;
