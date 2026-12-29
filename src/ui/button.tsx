import * as React from "react";
import { cn, cx } from "../lib/cn";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
    size?: "tiny" | "sm" | "md" | "lg";
    loading?: boolean;
    fullWidth?: boolean;
    iconOnly?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
};

const VARIANTS: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary: "bg-primary text-primary-foreground shadow-[var(--sui-button-shadow-raised)] hover:bg-primary-hover",
    secondary: "border border-border bg-secondary text-secondary-foreground hover:border-border-strong hover:bg-accent",
    outline: "border border-border bg-transparent text-foreground hover:border-border-strong hover:bg-accent",
    ghost: "bg-transparent text-foreground-light hover:bg-accent hover:text-foreground",
    danger: "bg-destructive text-destructive-foreground shadow-[var(--sui-button-shadow-raised)] hover:bg-destructive-hover"
};

const SIZES: Record<NonNullable<ButtonProps["size"]>, string> = {
    tiny: "h-7 rounded-md px-[var(--sui-button-padding-x-tiny)] py-[var(--sui-button-padding-y-tiny)] text-xs [&_svg]:size-3.5",
    sm: "h-8 rounded-md px-[var(--sui-button-padding-x-sm)] py-[var(--sui-button-padding-y-sm)] text-xs [&_svg]:size-4",
    md: "h-9 rounded-md px-[var(--sui-button-padding-x-md)] py-[var(--sui-button-padding-y-md)] text-sm [&_svg]:size-4",
    lg: "h-10 rounded-lg px-[var(--sui-button-padding-x-lg)] py-[var(--sui-button-padding-y-lg)] text-sm [&_svg]:size-4"
};

const ICON_ONLY_SIZES: Record<NonNullable<ButtonProps["size"]>, string> = {
    tiny: "size-7 px-0",
    sm: "size-8 px-0",
    md: "size-9 px-0",
    lg: "size-10 px-0"
};

const SPINNER_SIZES: Record<NonNullable<ButtonProps["size"]>, string> = {
    tiny: "size-3",
    sm: "size-3.5",
    md: "size-4",
    lg: "size-4"
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
    {
        variant = "primary",
        size = "md",
        loading = false,
        fullWidth = false,
        iconOnly = false,
        disabled,
        leftIcon,
        rightIcon,
        className,
        children,
        type = "button",
        ...props
    },
    ref
) {
    return (
        <button
            ref={ref}
            type={type}
            disabled={disabled || loading}
            aria-busy={loading || undefined}
            className={cx(
                cn(
                    "relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap font-medium text-center transition-[background-color,border-color,color,transform,box-shadow] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
                    VARIANTS[variant],
                    SIZES[size],
                    iconOnly && ICON_ONLY_SIZES[size],
                    fullWidth && "w-full"
                ),
                className
            )}
            {...props}
            data-supa-ui="button"
        >
            {loading ? (
                <span
                    aria-hidden="true"
                    className={cn(
                        "shrink-0 motion-safe:animate-spin rounded-full border-2 border-current border-r-transparent",
                        SPINNER_SIZES[size]
                    )}
                />
            ) : (
                leftIcon
            )}

            {children}

            {!loading && rightIcon}
        </button>
    );
});

export default Button;
