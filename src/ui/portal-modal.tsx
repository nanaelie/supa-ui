"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn, cx } from "../lib/cn";
import { RADIUS_CLASS_MAP, themeToCssVars, useComponentDefaults, useSupaUI } from "../theme/provider";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";

export type PortalModalSlot =
    | "overlay"
    | "panel"
    | "handle"
    | "header"
    | "title"
    | "description"
    | "closeButton"
    | "body"
    | "footer";

export type PortalModalProps = {
    open: boolean;
    onClose: () => void;
    title?: string;
    description?: string;
    footer?: React.ReactNode;
    size?: "sm" | "md" | "lg" | "xl" | "full";
    placement?: "bottom" | "center" | "responsive";
    radius?: SupaUIRadius;
    showCloseButton?: boolean;
    showHandle?: boolean;
    closeIcon?: React.ReactNode;
    closeOnOverlayClick?: boolean;
    transitionDuration?: number;
    container?: Element | null;
    overlayClassName?: string;
    children?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
    classNames?: SlotClassNames<PortalModalSlot>;
    styles?: SlotStyles<PortalModalSlot>;
};

const SIZES: Record<NonNullable<PortalModalProps["size"]>, string> = {
    sm: "max-w-md",
    md: "max-w-xl",
    lg: "max-w-3xl",
    xl: "max-w-5xl",
    full: "max-w-full"
};

const TOP_RADIUS_MAP: Record<SupaUIRadius, string> = {
    none: "rounded-t-none",
    sm: "rounded-t-sm",
    md: "rounded-t-md",
    lg: "rounded-t-lg",
    full: "rounded-t-[24px]"
};

const SM_RADIUS_MAP: Record<SupaUIRadius, string> = {
    none: "sm:rounded-none",
    sm: "sm:rounded-sm",
    md: "sm:rounded-md",
    lg: "sm:rounded-lg",
    full: "sm:rounded-[24px]"
};

const OVERLAY_PLACEMENT_MAP: Record<NonNullable<PortalModalProps["placement"]>, string> = {
    bottom: "items-end justify-center p-0",
    center: "items-center justify-center p-4",
    responsive: "items-end justify-center p-0 sm:items-center sm:p-4"
};

const FOCUSABLE_SELECTOR = [
    "a[href]",
    "button:not([disabled])",
    "textarea:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    '[tabindex]:not([tabindex="-1"])'
].join(", ");

export default function PortalModal({
    open,
    onClose,
    title,
    description,
    footer,
    size: sizeProp,
    placement: placementProp,
    radius: radiusProp,
    showCloseButton: showCloseProp,
    showHandle: showHandleProp,
    closeIcon,
    closeOnOverlayClick: closeOverlayProp,
    transitionDuration: durationProp,
    container,
    overlayClassName,
    children,
    className,
    style,
    classNames,
    styles
}: PortalModalProps) {
    const supa = useSupaUI();
    const ctx = useComponentDefaults("portalModal");
    const size = sizeProp ?? ctx.defaults.size ?? "lg";
    const placement = placementProp ?? ctx.defaults.placement ?? "responsive";
    const radius = radiusProp ?? ctx.defaults.radius;
    const showCloseButton = showCloseProp ?? ctx.defaults.showCloseButton ?? true;
    const showHandle = showHandleProp ?? ctx.defaults.showHandle ?? true;
    const closeOnOverlayClick = closeOverlayProp ?? ctx.defaults.closeOnOverlayClick ?? true;
    const transitionDuration = durationProp ?? ctx.defaults.transitionDuration ?? 280;

    const [mounted, setMounted] = React.useState(false);
    const [rendered, setRendered] = React.useState(false);
    const [visible, setVisible] = React.useState(false);

    const dialogRef = React.useRef<HTMLDivElement>(null);
    const titleId = React.useId();
    const descriptionId = React.useId();
    const onCloseRef = React.useRef(onClose);
    onCloseRef.current = onClose;

    React.useEffect(() => {
        setMounted(true);
    }, []);

    // Manage mount/unmount lifecycle so the slide-up & slide-down transitions always play.
    React.useEffect(() => {
        if (!mounted) return;

        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let frame1 = 0;
        let frame2 = 0;
        let timer: number | undefined;

        if (open) {
            setRendered(true);
            if (prefersReduced) {
                setVisible(true);
            } else {
                // Double rAF guarantees the browser paints the initial offscreen position before transitioning.
                frame1 = window.requestAnimationFrame(() => {
                    frame2 = window.requestAnimationFrame(() => {
                        setVisible(true);
                    });
                });
            }
        } else {
            setVisible(false);
            if (prefersReduced) {
                setRendered(false);
            } else {
                timer = window.setTimeout(() => {
                    setRendered(false);
                }, transitionDuration);
            }
        }

        return () => {
            if (frame1) window.cancelAnimationFrame(frame1);
            if (frame2) window.cancelAnimationFrame(frame2);
            if (timer !== undefined) window.clearTimeout(timer);
        };
    }, [open, mounted, transitionDuration]);

    // Scroll lock, focus management, Escape key, and focus trap while open.
    React.useEffect(() => {
        if (!open || !rendered) return;

        const previouslyFocused = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const focusFrame = window.requestAnimationFrame(() => {
            const panel = dialogRef.current;
            if (!panel) return;
            const firstFocusable = panel.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
            (firstFocusable ?? panel).focus({ preventScroll: true });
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
    }, [open, rendered]);

    if (!mounted || !rendered) return null;

    const portalTarget = container ?? document.body;
    const inheritedVars = themeToCssVars(supa.theme);
    const hasHeader = Boolean(title || description || showCloseButton);

    return createPortal(
        <div
            data-supa-ui="portal-modal"
            data-sui-theme={supa.resolvedMode}
            data-sui-motion="transition"
            data-state={visible ? "open" : "closed"}
            style={{
                ...inheritedVars,
                transitionDuration: `${transitionDuration}ms`,
                ...styles?.overlay
            }}
            className={cx(
                cn(
                    "fixed inset-0 z-50 flex bg-black/55 backdrop-blur-xs transition-opacity ease-out",
                    OVERLAY_PLACEMENT_MAP[placement],
                    visible ? "opacity-100" : "pointer-events-none opacity-0"
                ),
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
                data-supa-ui="portal-modal-panel"
                data-sui-motion="transition"
                data-placement={placement}
                data-state={visible ? "open" : "closed"}
                style={{
                    transitionDuration: `${transitionDuration}ms`,
                    ...styles?.panel,
                    ...style
                }}
                className={cx(
                    cn(
                        "flex max-h-[88vh] w-full flex-col overflow-hidden border-border bg-popover text-foreground shadow-[var(--sui-shadow-modal)] outline-none transition-[transform,scale,opacity] ease-out will-change-transform",
                        placement === "bottom" && "border-x border-t",
                        placement === "center" && "max-h-[90vh] border",
                        placement === "responsive" && "border-x border-t sm:max-h-[90vh] sm:border",
                        placement === "bottom" &&
                            (radius ? TOP_RADIUS_MAP[radius] : "rounded-t-[var(--sui-radius-xl)]"),
                        placement === "center" &&
                            (radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-xl)]"),
                        placement === "responsive" &&
                            (radius
                                ? `${TOP_RADIUS_MAP[radius]} ${SM_RADIUS_MAP[radius]}`
                                : "rounded-t-[var(--sui-radius-xl)] sm:rounded-[var(--sui-radius-xl)]"),
                        SIZES[size],
                        placement === "bottom" &&
                            (visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-100"),
                        placement === "center" &&
                            (visible
                                ? "translate-y-0 scale-100 opacity-100"
                                : "translate-y-8 scale-[0.98] opacity-0"),
                        placement === "responsive" &&
                            (visible
                                ? "translate-y-0 opacity-100 sm:scale-100"
                                : "translate-y-full opacity-100 sm:translate-y-8 sm:scale-[0.98] sm:opacity-0")
                    ),
                    cx(ctx.className ?? "", cx(classNames?.panel ?? "", className))
                )}
            >
                {showHandle && placement !== "center" && (
                    <div
                        aria-hidden="true"
                        className={cn(
                            "flex shrink-0 justify-center pb-1 pt-2.5",
                            placement === "responsive" && "sm:hidden"
                        )}
                    >
                        <span
                            style={styles?.handle}
                            className={cx(
                                cn("h-1 w-10 rounded-full bg-border-strong"),
                                classNames?.handle
                            )}
                        />
                    </div>
                )}

                {hasHeader && (
                    <div
                        style={styles?.header}
                        className={cx(
                            cn(
                                "flex items-start justify-between gap-4 px-5 pb-4",
                                !showHandle || placement === "center"
                                    ? "pt-4"
                                    : placement === "responsive"
                                      ? "pt-2 sm:pt-4"
                                      : "pt-2",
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
                                    className={cx(
                                        cn("text-base font-semibold tracking-tight text-foreground"),
                                        classNames?.title
                                    )}
                                >
                                    {title}
                                </h2>
                            )}
                            {description && (
                                <p
                                    id={descriptionId}
                                    style={styles?.description}
                                    className={cx(
                                        cn("text-sm leading-relaxed text-foreground-muted"),
                                        classNames?.description
                                    )}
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

                <div
                    style={styles?.body}
                    className={cx(cn("min-h-0 flex-1 overflow-y-auto px-5 py-4"), classNames?.body)}
                >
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
        </div>,
        portalTarget
    );
}
