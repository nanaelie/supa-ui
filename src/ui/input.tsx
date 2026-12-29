"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { RADIUS_CLASS_MAP, useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";

export type InputSlot = "root" | "label" | "wrapper" | "icon" | "rightElement" | "input" | "error" | "hint";

export type InputProps = {
    label?: string;
    hint?: string;
    error?: string;
    icon?: React.ReactNode;
    rightElement?: React.ReactNode;
    size?: "sm" | "md" | "lg";
    variant?: "default" | "filled";
    radius?: SupaUIRadius;
    containerClassName?: string;
    classNames?: SlotClassNames<InputSlot>;
    styles?: SlotStyles<InputSlot>;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">;

const SIZES: Record<NonNullable<InputProps["size"]>, string> = {
    sm: "h-[var(--sui-control-h-sm)] px-[var(--sui-control-px-sm)] text-xs",
    md: "h-[var(--sui-control-h-md)] px-[var(--sui-control-px-md)] text-sm",
    lg: "h-[var(--sui-control-h-lg)] px-[var(--sui-control-px-lg)] text-sm"
};

const VARIANTS: Record<NonNullable<InputProps["variant"]>, string> = {
    default: "border-control bg-field hover:border-control-hover",
    filled: "border-transparent bg-muted hover:bg-accent"
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
    {
        label,
        hint,
        error,
        icon,
        rightElement,
        size: sizeProp,
        variant: variantProp,
        radius: radiusProp,
        className,
        containerClassName,
        classNames,
        styles,
        style,
        id,
        disabled,
        ...props
    },
    ref
) {
    const ctx = useComponentDefaults("input");
    const size = sizeProp ?? ctx.defaults.size ?? "md";
    const variant = variantProp ?? ctx.defaults.variant ?? "default";
    const radius = radiusProp ?? ctx.defaults.radius;

    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const errorId = `${inputId}-error`;

    return (
        <div
            data-supa-ui="input"
            style={styles?.root}
            className={cx(
                cn("flex w-full flex-col gap-1.5"),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", containerClassName))
            )}
        >
            {label && (
                <label
                    htmlFor={inputId}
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
                {icon && (
                    <span
                        aria-hidden="true"
                        style={styles?.icon}
                        className={cx(
                            cn("pointer-events-none absolute left-3 flex items-center text-foreground-muted [&_svg]:size-4"),
                            classNames?.icon
                        )}
                    >
                        {icon}
                    </span>
                )}

                <input
                    ref={ref}
                    id={inputId}
                    disabled={disabled}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : hint ? descriptionId : undefined}
                    style={{ ...styles?.input, ...style }}
                    className={cx(
                        cn(
                            "flex w-full min-w-0 border text-foreground placeholder:text-foreground-muted transition-[border-color,background-color,box-shadow] duration-150 file:border-0 file:bg-transparent file:text-sm file:font-medium read-only:border-border read-only:bg-muted/40 read-only:text-foreground-light focus:border-control-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/40",
                            radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-md)]",
                            VARIANTS[variant],
                            SIZES[size],
                            icon && "pl-9",
                            rightElement && "pr-9"
                        ),
                        cx(classNames?.input ?? "", className)
                    )}
                    {...props}
                />

                {rightElement && (
                    <span
                        style={styles?.rightElement}
                        className={cx(
                            cn("absolute right-2.5 flex items-center text-foreground-muted [&_svg]:size-4"),
                            classNames?.rightElement
                        )}
                    >
                        {rightElement}
                    </span>
                )}
            </div>

            {error && (
                <span
                    id={errorId}
                    role="alert"
                    style={styles?.error}
                    className={cx(cn("text-xs text-destructive"), classNames?.error)}
                >
                    {error}
                </span>
            )}

            {!error && hint && (
                <span
                    id={descriptionId}
                    style={styles?.hint}
                    className={cx(cn("text-xs text-foreground-muted"), classNames?.hint)}
                >
                    {hint}
                </span>
            )}
        </div>
    );
});

export default Input;
