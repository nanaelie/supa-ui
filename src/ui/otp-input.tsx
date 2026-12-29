"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { RADIUS_CLASS_MAP, useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";

export type OtpInputSlot = "root" | "label" | "group" | "cell" | "separator" | "error" | "hint";

export type OtpInputProps = {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    onComplete?: (value: string) => void;
    length?: number;
    mode?: "numeric" | "alphanumeric";
    mask?: boolean;
    groupSize?: number;
    separator?: React.ReactNode;
    label?: string;
    hint?: string;
    error?: string;
    name?: string;
    size?: "sm" | "md" | "lg";
    variant?: "default" | "filled" | "underline";
    radius?: SupaUIRadius;
    disabled?: boolean;
    autoFocus?: boolean;
    className?: string;
    style?: React.CSSProperties;
    classNames?: SlotClassNames<OtpInputSlot>;
    styles?: SlotStyles<OtpInputSlot>;
    id?: string;
};

const CELL_SIZES: Record<NonNullable<OtpInputProps["size"]>, string> = {
    sm: "h-10 w-9 text-base",
    md: "h-12 w-11 text-lg",
    lg: "h-14 w-12 text-xl"
};

const CELL_VARIANTS: Record<NonNullable<OtpInputProps["variant"]>, string> = {
    default: "border border-control bg-field hover:border-control-hover focus:border-primary focus:ring-2 focus:ring-ring/40",
    filled: "border border-transparent bg-muted hover:bg-accent focus:border-primary focus:bg-field focus:ring-2 focus:ring-ring/40",
    underline: "rounded-none border-b-2 border-control bg-transparent hover:border-control-hover focus:border-primary focus:ring-0"
};

export default function OtpInput({
    value: valueProp,
    defaultValue = "",
    onChange,
    onComplete,
    length = 6,
    mode = "numeric",
    mask = false,
    groupSize,
    separator,
    label,
    hint,
    error,
    name,
    size: sizeProp,
    variant: variantProp,
    radius: radiusProp,
    disabled = false,
    autoFocus = false,
    className,
    style,
    classNames,
    styles,
    id
}: OtpInputProps) {
    const ctx = useComponentDefaults("otpInput");
    const size = sizeProp ?? ctx.defaults.size ?? "md";
    const variant = variantProp ?? ctx.defaults.variant ?? "default";
    const radius = radiusProp ?? ctx.defaults.radius;

    const safeLength = Math.max(1, Math.min(12, Math.floor(length)));
    const sanitize = React.useCallback(
        (raw: string) =>
            mode === "numeric" ? raw.replace(/\D/g, "") : raw.replace(/[^a-zA-Z0-9]/g, ""),
        [mode]
    );

    const isControlled = valueProp !== undefined;
    const [internalValue, setInternalValue] = React.useState(() => sanitize(defaultValue).slice(0, safeLength));
    const currentValue = sanitize(isControlled ? valueProp : internalValue).slice(0, safeLength);

    const inputRefs = React.useRef<Array<HTMLInputElement | null>>([]);
    const generatedId = React.useId();
    const rootId = id ?? generatedId;
    const descriptionId = `${rootId}-description`;
    const errorId = `${rootId}-error`;

    const chars = Array.from({ length: safeLength }, (_, index) => currentValue[index] ?? "");

    const focusCell = (index: number) => {
        const clamped = Math.max(0, Math.min(safeLength - 1, index));
        inputRefs.current[clamped]?.focus();
        inputRefs.current[clamped]?.select();
    };

    const commitValue = (nextRaw: string, shouldCheckComplete = true) => {
        const next = sanitize(nextRaw).slice(0, safeLength);
        if (!isControlled) {
            setInternalValue(next);
        }
        onChange?.(next);
        if (shouldCheckComplete && next.length === safeLength && next !== currentValue) {
            onComplete?.(next);
        }
    };

    const handleChange = (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
        const cleaned = sanitize(event.target.value);
        if (!cleaned) {
            const nextChars = [...chars];
            nextChars[index] = "";
            commitValue(nextChars.join(""), false);
            return;
        }

        const nextChars = [...chars];
        if (cleaned.length > 1) {
            // Handle autofill or multi-character input into a single cell
            const start = cleaned.length >= safeLength ? 0 : index;
            for (let i = 0; i < cleaned.length && start + i < safeLength; i++) {
                nextChars[start + i] = cleaned[i];
            }
            const joined = nextChars.join("");
            commitValue(joined);
            focusCell(Math.min(safeLength - 1, start + cleaned.length));
            return;
        }

        nextChars[index] = cleaned[0];
        commitValue(nextChars.join(""));
        if (index < safeLength - 1) {
            focusCell(index + 1);
        }
    };

    const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Backspace") {
            event.preventDefault();
            const nextChars = [...chars];
            if (nextChars[index]) {
                nextChars[index] = "";
                commitValue(nextChars.join(""), false);
            } else if (index > 0) {
                nextChars[index - 1] = "";
                commitValue(nextChars.join(""), false);
                focusCell(index - 1);
            }
            return;
        }

        if (event.key === "Delete") {
            event.preventDefault();
            const nextChars = [...chars];
            nextChars[index] = "";
            commitValue(nextChars.join(""), false);
            return;
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            focusCell(index - 1);
            return;
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            focusCell(index + 1);
            return;
        }

        if (event.key === "Home") {
            event.preventDefault();
            focusCell(0);
            return;
        }

        if (event.key === "End") {
            event.preventDefault();
            focusCell(safeLength - 1);
        }
    };

    const handlePaste = (index: number, event: React.ClipboardEvent<HTMLInputElement>) => {
        event.preventDefault();
        const pasted = sanitize(event.clipboardData.getData("text"));
        if (!pasted) return;

        const nextChars = [...chars];
        const start = pasted.length >= safeLength ? 0 : index;
        for (let i = 0; i < pasted.length && start + i < safeLength; i++) {
            nextChars[start + i] = pasted[i];
        }
        commitValue(nextChars.join(""));
        focusCell(Math.min(safeLength - 1, start + pasted.length));
    };

    const effectiveRadiusClass =
        variant === "underline"
            ? "rounded-none"
            : radius
              ? RADIUS_CLASS_MAP[radius]
              : "rounded-[var(--sui-radius-lg)]";

    return (
        <div
            data-supa-ui="otp-input"
            data-variant={variant}
            style={{ ...styles?.root, ...style }}
            className={cx(
                cn("flex w-full flex-col gap-2"),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
        >
            {name && <input type="hidden" name={name} value={currentValue} />}

            {label && (
                <label
                    htmlFor={`${rootId}-0`}
                    style={styles?.label}
                    className={cx(
                        cn("text-sm font-medium leading-none text-foreground", disabled && "opacity-60"),
                        classNames?.label
                    )}
                >
                    {label}
                </label>
            )}

            <div
                role="group"
                aria-label={label ?? "Verification code"}
                aria-describedby={error ? errorId : hint ? descriptionId : undefined}
                style={styles?.group}
                className={cx(cn("flex items-center justify-center gap-2 sm:gap-2.5"), classNames?.group)}
            >
                {chars.map((char, index) => {
                    const showSeparator =
                        groupSize !== undefined &&
                        groupSize > 0 &&
                        index > 0 &&
                        index % groupSize === 0;

                    return (
                        <React.Fragment key={index}>
                            {showSeparator && (
                                <span
                                    aria-hidden="true"
                                    style={styles?.separator}
                                    className={cx(
                                        cn("select-none px-0.5 text-lg font-medium text-foreground-muted"),
                                        classNames?.separator
                                    )}
                                >
                                    {separator ?? "–"}
                                </span>
                            )}
                            <input
                                ref={(el) => {
                                    inputRefs.current[index] = el;
                                }}
                                id={`${rootId}-${index}`}
                                type={mask ? "password" : "text"}
                                inputMode={mode === "numeric" ? "numeric" : "text"}
                                autoComplete={index === 0 ? "one-time-code" : "off"}
                                autoCapitalize={mode === "alphanumeric" ? "characters" : "none"}
                                spellCheck={false}
                                autoFocus={autoFocus && index === 0}
                                disabled={disabled}
                                maxLength={safeLength}
                                value={char}
                                aria-label={`Character ${index + 1} of ${safeLength}`}
                                aria-invalid={error ? true : undefined}
                                onFocus={(event) => event.currentTarget.select()}
                                onChange={(event) => handleChange(index, event)}
                                onKeyDown={(event) => handleKeyDown(index, event)}
                                onPaste={(event) => handlePaste(index, event)}
                                style={styles?.cell}
                                className={cx(
                                    cn(
                                        "shrink-0 text-center font-mono font-semibold tabular-nums text-foreground caret-primary outline-none transition-[border-color,background-color,box-shadow,transform] duration-150 focus:-translate-y-px disabled:cursor-not-allowed disabled:opacity-50",
                                        CELL_SIZES[size],
                                        CELL_VARIANTS[variant],
                                        effectiveRadiusClass,
                                        char && !error && variant !== "underline" && "border-border-strong",
                                        error && "border-destructive focus:border-destructive focus:ring-destructive/30"
                                    ),
                                    classNames?.cell
                                )}
                            />
                        </React.Fragment>
                    );
                })}
            </div>

            {error && (
                <span
                    id={errorId}
                    role="alert"
                    style={styles?.error}
                    className={cx(cn("text-center text-xs text-destructive"), classNames?.error)}
                >
                    {error}
                </span>
            )}

            {!error && hint && (
                <span
                    id={descriptionId}
                    style={styles?.hint}
                    className={cx(cn("text-center text-xs text-foreground-muted"), classNames?.hint)}
                >
                    {hint}
                </span>
            )}
        </div>
    );
}
