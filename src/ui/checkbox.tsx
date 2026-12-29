"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { RADIUS_CLASS_MAP, useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";

export type CheckboxSlot = "root" | "label" | "box" | "indicator" | "textWrapper" | "title" | "description" | "error";

export type CheckboxProps = {
    label?: React.ReactNode;
    description?: string;
    error?: string;
    indeterminate?: boolean;
    radius?: SupaUIRadius;
    checkIcon?: React.ReactNode;
    indeterminateIcon?: React.ReactNode;
    containerClassName?: string;
    classNames?: SlotClassNames<CheckboxSlot>;
    styles?: SlotStyles<CheckboxSlot>;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
    {
        label,
        description,
        error,
        indeterminate = false,
        radius: radiusProp,
        checkIcon,
        indeterminateIcon,
        className,
        containerClassName,
        classNames,
        styles,
        style,
        id,
        disabled,
        ...props
    },
    forwardedRef
) {
    const ctx = useComponentDefaults("checkbox");
    const radius = radiusProp ?? ctx.defaults.radius;

    const generatedId = React.useId();
    const checkboxId = id ?? generatedId;
    const errorId = `${checkboxId}-error`;
    const localRef = React.useRef<HTMLInputElement>(null);

    React.useImperativeHandle(forwardedRef, () => localRef.current as HTMLInputElement);

    React.useEffect(() => {
        if (localRef.current) {
            localRef.current.indeterminate = indeterminate;
        }
    }, [indeterminate]);

    return (
        <div
            data-supa-ui="checkbox"
            style={styles?.root}
            className={cx(
                cn("flex flex-col gap-1"),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", containerClassName))
            )}
        >
            <label
                htmlFor={checkboxId}
                style={styles?.label}
                className={cx(
                    cn(
                        "group inline-flex w-fit items-start gap-2.5",
                        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
                    ),
                    classNames?.label
                )}
            >
                <span className={cn("relative mt-0.5 flex size-4 shrink-0 items-center justify-center")}>
                    <input
                        ref={localRef}
                        id={checkboxId}
                        type="checkbox"
                        disabled={disabled}
                        aria-invalid={error ? true : undefined}
                        aria-describedby={error ? errorId : undefined}
                        style={style}
                        className={cx(cn("peer sr-only"), className)}
                        {...props}
                    />
                    <span
                        aria-hidden="true"
                        style={styles?.box}
                        className={cx(
                            cn(
                                "flex size-4 items-center justify-center border border-control bg-field text-primary-foreground transition-[background-color,border-color,box-shadow] duration-150 group-hover:border-control-hover peer-checked:border-primary peer-checked:bg-primary peer-indeterminate:border-primary peer-indeterminate:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background peer-aria-invalid:border-destructive",
                                radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-control)]",
                                indeterminate && "border-primary bg-primary"
                            ),
                            classNames?.box
                        )}
                    >
                        {indeterminate && (
                            <span style={styles?.indicator} className={cx(cn("inline-flex items-center justify-center"), classNames?.indicator)}>
                                {indeterminateIcon ?? (
                                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className={cn("size-3")}>
                                        <path d="M3.5 8h9" />
                                    </svg>
                                )}
                            </span>
                        )}
                    </span>
                    <span
                        aria-hidden="true"
                        style={styles?.indicator}
                        className={cx(
                            cn(
                                "pointer-events-none absolute inset-0 flex items-center justify-center text-primary-foreground opacity-0 transition-opacity duration-100 peer-checked:opacity-100",
                                indeterminate && "hidden"
                            ),
                            classNames?.indicator
                        )}
                    >
                        {checkIcon ?? (
                            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={cn("size-3")}>
                                <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                            </svg>
                        )}
                    </span>
                </span>

                {(label || description) && (
                    <span style={styles?.textWrapper} className={cx(cn("flex flex-col gap-0.5"), classNames?.textWrapper)}>
                        {label && (
                            <span style={styles?.title} className={cx(cn("text-sm leading-5 text-foreground"), classNames?.title)}>
                                {label}
                            </span>
                        )}
                        {description && (
                            <span style={styles?.description} className={cx(cn("text-xs leading-relaxed text-foreground-muted"), classNames?.description)}>
                                {description}
                            </span>
                        )}
                    </span>
                )}
            </label>

            {error && (
                <span id={errorId} role="alert" style={styles?.error} className={cx(cn("pl-[26px] text-xs text-destructive"), classNames?.error)}>
                    {error}
                </span>
            )}
        </div>
    );
});

export default Checkbox;
