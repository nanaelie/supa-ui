import * as React from "react";
import { cn, cx } from "../lib/cn";

export type InputProps = {
    label?: string;
    hint?: string;
    error?: string;
    icon?: React.ReactNode;
    rightElement?: React.ReactNode;
    size?: "sm" | "md" | "lg";
    variant?: "default" | "filled";
    containerClassName?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">;

const SIZES: Record<NonNullable<InputProps["size"]>, string> = {
    sm: "h-8 px-2.5 text-xs",
    md: "h-9 px-3 text-sm",
    lg: "h-10 px-3.5 text-sm"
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
        size = "md",
        variant = "default",
        className,
        containerClassName,
        id,
        disabled,
        ...props
    },
    ref
) {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const errorId = `${inputId}-error`;

    return (
        <div
            data-supa-ui="input"
            className={cx(cn("flex w-full flex-col gap-1.5"), containerClassName)}
        >
            {label && (
                <label
                    htmlFor={inputId}
                    className={cn(
                        "text-sm font-medium leading-none text-foreground",
                        disabled && "opacity-60"
                    )}
                >
                    {label}
                </label>
            )}

            <div className={cn("relative flex w-full items-center")}>
                {icon && (
                    <span
                        aria-hidden="true"
                        className={cn("pointer-events-none absolute left-3 flex items-center text-foreground-muted [&_svg]:size-4")}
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
                    className={cx(
                        cn(
                            "flex w-full min-w-0 rounded-md border text-foreground placeholder:text-foreground-muted transition-[border-color,background-color,box-shadow] duration-150 file:border-0 file:bg-transparent file:text-sm file:font-medium read-only:border-border read-only:bg-muted/40 read-only:text-foreground-light focus:border-control-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/40",
                            VARIANTS[variant],
                            SIZES[size],
                            icon && "pl-9",
                            rightElement && "pr-9"
                        ),
                        className
                    )}
                    {...props}
                />

                {rightElement && (
                    <span className={cn("absolute right-2.5 flex items-center text-foreground-muted [&_svg]:size-4")}>
                        {rightElement}
                    </span>
                )}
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

export default Input;
