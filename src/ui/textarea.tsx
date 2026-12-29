import * as React from "react";
import { cn, cx } from "../lib/cn";

export type TextareaProps = {
    label?: string;
    hint?: string;
    error?: string;
    variant?: "default" | "filled";
    showCount?: boolean;
    containerClassName?: string;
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
        variant = "default",
        showCount = false,
        className,
        containerClassName,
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
            className={cx(cn("flex w-full flex-col gap-1.5"), containerClassName)}
        >
            {label && (
                <label
                    htmlFor={textareaId}
                    className={cn(
                        "text-sm font-medium leading-none text-foreground",
                        disabled && "opacity-60"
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
                className={cx(
                    cn(
                        "flex w-full min-w-0 resize-y rounded-md border px-3 py-2 text-sm leading-relaxed text-foreground placeholder:text-foreground-muted transition-[border-color,background-color,box-shadow] duration-150 focus:border-control-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/40",
                        VARIANTS[variant]
                    ),
                    className
                )}
                {...props}
            />

            {(error || hint || (showCount && maxLength !== undefined)) && (
                <div className={cn("flex items-start justify-between gap-2")}>
                    <div className={cn("min-w-0")}>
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

                    {showCount && maxLength !== undefined && (
                        <span className={cn("shrink-0 text-xs tabular-nums text-foreground-muted")}>
                            {currentLength}/{maxLength}
                        </span>
                    )}
                </div>
            )}
        </div>
    );
});

export default Textarea;
