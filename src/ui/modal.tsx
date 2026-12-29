"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { RADIUS_CLASS_MAP, useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";

export type ModalSlot = "overlay" | "panel" | "header" | "title" | "description" | "closeButton" | "body" | "footer";

export type ModalProps = {
    open: boolean;
    onClose: () => void;
    title?: string;
    description?: string;
    footer?: React.ReactNode;
    size?: "sm" | "md" | "lg" | "xl";
    radius?: SupaUIRadius;
    showCloseButton?: boolean;
    closeIcon?: React.ReactNode;
    closeOnOverlayClick?: boolean;
    overlayClassName?: string;
    children?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
    classNames?: SlotClassNames<ModalSlot>;
    styles?: SlotStyles<ModalSlot>;
};

const SIZES: Record<NonNullable<ModalProps["size"]>, string> = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl"
};

const FOCUSABLE_SELECTOR = [
    "a[href]",
    "button:not([disabled])",
    "textarea:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    '[tabindex]:not([tabindex="-1"])'
].join(", ");

export default function Modal({
    open,
    onClose,
    title,
    description,
    footer,
    size: sizeProp,
    radius: radiusProp,
    showCloseButton: showCloseProp,
    closeIcon,
    closeOnOverlayClick: closeOverlayProp,
    overlayClassName,
    children,
    className,
    style,
    classNames,
    styles
}: ModalProps) {
    const ctx = useComponentDefaults("modal");
    const size = sizeProp ?? ctx.defaults.size ?? "md";
    const radius = radiusProp ?? ctx.defaults.radius;
    const showCloseButton = showCloseProp ?? ctx.defaults.showCloseButton ?? true;
    const closeOnOverlayClick = closeOverlayProp ?? ctx.defaults.closeOnOverlayClick ?? true;

    const dialogRef = React.useRef<HTMLDivElement>(null);
    const titleId = React.useId();
    const descriptionId = React.useId();
    const onCloseRef = React.useRef(onClose);
    onCloseRef.current = onClose;

    React.useEffect(() => {
        if (!open) return;

        const previouslyFocused = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const focusFrame = window.requestAnimationFrame(() => {
            const container = dialogRef.current;
            if (!container) return;
            const firstFocusable = container.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
            (firstFocusable ?? container).focus();
        });

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.stopPropagation();
                onCloseRef.current();
                return;
            }

            if (event.key === "Tab" && dialogRef.current) {
                const focusables = Array.from(
                    dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
                ).filter((el) => el.offsetParent !== null);

                if (focusables.length === 0) {
                    event.preventDefault();
                    dialogRef.current.focus();
                    return;
                }

                const first = focusables[0];
                const last = focusables[focusables.length - 1];

                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };

        document.addEventListener("keydown", onKeyDown);

        return () => {
            window.cancelAnimationFrame(focusFrame);
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
            previouslyFocused?.focus?.();
        };
    }, [open]);

    if (!open) return null;

    const hasHeader = Boolean(title || description || showCloseButton);

    return (
        <div
            data-supa-ui="modal"
            data-sui-motion="fade"
            style={styles?.overlay}
            className={cx(
                cn("fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"),
                cx(classNames?.overlay ?? "", overlayClassName)
            )}
            onMouseDown={(event) => {
                if (closeOnOverlayClick && event.target === event.currentTarget) onClose();
            }}
        >
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={title ? titleId : undefined}
                aria-describedby={description ? descriptionId : undefined}
                tabIndex={-1}
                data-supa-ui="modal-panel"
                data-sui-motion="pop"
                style={{ ...styles?.panel, ...style }}
                className={cx(
                    cn(
                        "flex max-h-[90vh] w-full flex-col overflow-hidden border border-border bg-popover text-foreground shadow-[var(--sui-shadow-modal)] outline-none",
                        radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-xl)]",
                        SIZES[size]
                    ),
                    cx(ctx.className ?? "", cx(classNames?.panel ?? "", className))
                )}
            >
                {hasHeader && (
                    <div
                        style={styles?.header}
                        className={cx(
                            cn(
                                "flex items-start justify-between gap-4 px-5 py-4",
                                (title || description) && "border-b border-border"
                            ),
                            classNames?.header
                        )}
                    >
                        <div className={cn("flex min-w-0 flex-col gap-1")}>
                            {title && (
                                <h2
                                    id={titleId}
                                    style={styles?.title}
                                    className={cx(cn("text-base font-semibold tracking-tight text-foreground"), classNames?.title)}
                                >
                                    {title}
                                </h2>
                            )}
                            {description && (
                                <p
                                    id={descriptionId}
                                    style={styles?.description}
                                    className={cx(cn("text-sm leading-relaxed text-foreground-muted"), classNames?.description)}
                                >
                                    {description}
                                </p>
                            )}
                        </div>

                        {showCloseButton && (
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close"
                                style={styles?.closeButton}
                                className={cx(
                                    cn(
                                        "-mr-1.5 -mt-0.5 ml-auto inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--sui-radius-md)] text-foreground-muted transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    ),
                                    classNames?.closeButton
                                )}
                            >
                                {closeIcon ?? (
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                        className={cn("size-4")}
                                    >
                                        <path d="M18 6 6 18M6 6l12 12" />
                                    </svg>
                                )}
                            </button>
                        )}
                    </div>
                )}

                <div style={styles?.body} className={cx(cn("min-h-0 flex-1 overflow-y-auto px-5 py-4"), classNames?.body)}>
                    {children}
                </div>

                {footer && (
                    <div
                        style={styles?.footer}
                        className={cx(
                            cn("flex flex-wrap items-center justify-end gap-2 border-t border-border bg-muted/30 px-5 py-3"),
                            classNames?.footer
                        )}
                    >
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
}
