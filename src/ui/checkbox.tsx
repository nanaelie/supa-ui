"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";

export type CheckboxProps = {
    label?: React.ReactNode;
    description?: string;
    error?: string;
    indeterminate?: boolean;
    containerClassName?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
    {
        label,
        description,
        error,
        indeterminate = false,
        className,
        containerClassName,
        id,
        disabled,
        ...props
    },
    forwardedRef
) {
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
            className={cx(cn("flex flex-col gap-1"), containerClassName)}
        >
            <label
                htmlFor={checkboxId}
                className={cn(
                    "group inline-flex w-fit items-start gap-2.5",
                    disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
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
                        className={cx(
                            cn(
                                "peer sr-only"
                            ),
                            className
                        )}
                        {...props}
                    />
                    <span
                        aria-hidden="true"
                        className={cn(
                            "flex size-4 items-center justify-center rounded-[4px] border border-control bg-field text-primary-foreground transition-[background-color,border-color,box-shadow] duration-150 group-hover:border-control-hover peer-checked:border-primary peer-checked:bg-primary peer-indeterminate:border-primary peer-indeterminate:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background peer-aria-invalid:border-destructive",
                            indeterminate && "border-primary bg-primary"
                        )}
                    >
                        {indeterminate && (
                            <svg
                                viewBox="0 0 16 16"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                className={cn("size-3")}
                            >
                                <path d="M3.5 8h9" />
                            </svg>
                        )}
                    </span>
                    <span
                        aria-hidden="true"
                        className={cn(
                            "pointer-events-none absolute inset-0 flex items-center justify-center text-primary-foreground opacity-0 transition-opacity duration-100 peer-checked:opacity-100",
                            indeterminate && "hidden"
                        )}
                    >
                        <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={cn("size-3")}
                        >
                            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                        </svg>
                    </span>
                </span>

                {(label || description) && (
                    <span className={cn("flex flex-col gap-0.5")}>
                        {label && <span className={cn("text-sm leading-5 text-foreground")}>{label}</span>}
                        {description && <span className={cn("text-xs leading-relaxed text-foreground-muted")}>{description}</span>}
                    </span>
                )}
            </label>

            {error && (
                <span id={errorId} role="alert" className={cn("pl-[26px] text-xs text-destructive")}>
                    {error}
                </span>
            )}
        </div>
    );
});

export default Checkbox;
