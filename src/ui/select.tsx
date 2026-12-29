import * as React from "react";
import { cn, cx } from "../lib/cn";

export type SelectOption = {
    value: string;
    label: string;
    disabled?: boolean;
};

export type SelectProps = {
    label?: string;
    hint?: string;
    error?: string;
    placeholder?: string;
    size?: "sm" | "md" | "lg";
    variant?: "default" | "filled";
    options?: SelectOption[];
    containerClassName?: string;
} & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size">;

const SIZES: Record<NonNullable<SelectProps["size"]>, string> = {
    sm: "h-8 pl-2.5 pr-8 text-xs",
    md: "h-9 pl-3 pr-9 text-sm",
    lg: "h-10 pl-3.5 pr-10 text-sm"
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
        size = "md",
        variant = "default",
        options,
        className,
        containerClassName,
        id,
        disabled,
        children,
        ...props
    },
    ref
) {
    const generatedId = React.useId();
    const selectId = id ?? generatedId;
    const descriptionId = `${selectId}-description`;
    const errorId = `${selectId}-error`;

    return (
        <div
            data-supa-ui="select"
            className={cx(cn("flex w-full flex-col gap-1.5"), containerClassName)}
        >
            {label && (
                <label
                    htmlFor={selectId}
                    className={cn(
                        "text-sm font-medium leading-none text-foreground",
                        disabled && "opacity-60"
                    )}
                >
                    {label}
                </label>
            )}

            <div className={cn("relative flex w-full items-center")}>
                <select
                    ref={ref}
                    id={selectId}
                    disabled={disabled}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : hint ? descriptionId : undefined}
                    className={cx(
                        cn(
                            "w-full min-w-0 cursor-pointer appearance-none rounded-md border text-foreground transition-[border-color,background-color,box-shadow] duration-150 focus:border-control-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/40",
                            VARIANTS[variant],
                            SIZES[size]
                        ),
                        className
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

                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={cn(
                        "pointer-events-none absolute right-2.5 size-4 text-foreground-muted",
                        disabled && "opacity-50"
                    )}
                >
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </div>

            {error && (
                <span id={errorId} role="alert" className={cn("text-xs text-destructive")}>
                    {error}
                </span>
            )}

            {!error && hint && (
                <span id={descriptionId} className={cn("text-xs text-foreground-muted")}>
                    {hint}
                </span>
            )}
        </div>
    );
});

export default Select;
