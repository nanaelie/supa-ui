import { cn, cx } from "../lib/cn";

export type SpinnerProps = {
    size?: "sm" | "md" | "lg";
    variant?: "default" | "primary" | "current";
    label?: string;
    className?: string;
};

const SIZES: Record<NonNullable<SpinnerProps["size"]>, string> = {
    sm: "size-3.5 border-[1.75px]",
    md: "size-5 border-2",
    lg: "size-8 border-[2.5px]"
};

const VARIANTS: Record<NonNullable<SpinnerProps["variant"]>, string> = {
    default: "border-foreground-muted",
    primary: "border-primary",
    current: "border-current"
};

export default function Spinner({
    size = "md",
    variant = "default",
    label = "Loading",
    className
}: SpinnerProps) {
    return (
        <span
            data-supa-ui="spinner"
            role="status"
            aria-label={label}
            className={cx(
                cn(
                    "inline-block shrink-0 motion-safe:animate-spin rounded-full border-r-transparent",
                    SIZES[size],
                    VARIANTS[variant]
                ),
                className
            )}
        />
    );
}
