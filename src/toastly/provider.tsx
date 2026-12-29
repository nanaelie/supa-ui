"use client";

import * as React from "react";
import Modal from "../ui/modal";
import Button from "../ui/button";
import Spinner from "../ui/spinner";
import { cn, cx } from "../lib/cn";
import { RADIUS_CLASS_MAP, useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";
import { TOASTLY_EVENTS } from "./toastly";
import type {
    AlertEvent,
    ConfirmEvent,
    ToastEvent,
    ToastVariant,
    ToastlyProviderProps,
    ToastlySlot
} from "./types";

type StoredToast = ToastEvent & { id: string };

const ALIASES: Record<string, string> = {
    tl: "top-left", tc: "top-center", tr: "top-right",
    lc: "left-center", c: "center", rc: "right-center",
    bl: "bottom-left", bc: "bottom-center", br: "bottom-right"
};

const POSITION_CLASSES: Record<string, string> = {
    "top-left": "top-4 left-4 items-start",
    "top-center": "top-4 left-1/2 -translate-x-1/2 items-center",
    "top-right": "top-4 right-4 items-end",
    "left-center": "top-1/2 left-4 -translate-y-1/2 items-start",
    "center": "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 items-center",
    "right-center": "top-1/2 right-4 -translate-y-1/2 items-end",
    "bottom-left": "bottom-4 left-4 items-start",
    "bottom-center": "bottom-4 left-1/2 -translate-x-1/2 items-center",
    "bottom-right": "bottom-4 right-4 items-end"
};

const VARIANT_STYLES: Record<ToastVariant, { border: string; icon: string }> = {
    info: { border: "border-border", icon: "text-info-text" },
    success: { border: "border-primary/45", icon: "text-primary-text" },
    warning: { border: "border-warning/45", icon: "text-warning-text" },
    error: { border: "border-destructive/45", icon: "text-destructive" }
};

const ICON_PATHS: Record<ToastVariant, React.ReactNode> = {
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
    success: <><circle cx="12" cy="12" r="9" /><path d="m8.5 12.5 2.5 2.5 4.5-5" /></>,
    warning: <><path d="M10.3 4.2 2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z" /><path d="M12 9.5v4M12 17h.01" /></>,
    error: <><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6M15 9l-6 6" /></>
};

function ToastCard({
    toast,
    radius,
    icons,
    classNames,
    styles,
    onDismiss,
    onPause,
    onResume,
    className,
    style
}: {
    toast: StoredToast;
    radius?: SupaUIRadius;
    icons?: Partial<Record<ToastVariant, React.ReactNode>>;
    classNames?: SlotClassNames<ToastlySlot>;
    styles?: SlotStyles<ToastlySlot>;
    onDismiss: (id: string) => void;
    onPause: (id: string) => void;
    onResume: (id: string) => void;
    className?: string;
    style?: React.CSSProperties;
}) {
    const variant = toast.variant ?? "info";
    const variantStyle = VARIANT_STYLES[variant];

    return (
        <div
            data-supa-ui="toastly-toast"
            data-sui-motion="toast"
            role={variant === "error" ? "alert" : "status"}
            aria-live={variant === "error" ? "assertive" : "polite"}
            onMouseEnter={() => onPause(toast.id)}
            onMouseLeave={() => onResume(toast.id)}
            onFocusCapture={() => onPause(toast.id)}
            onBlurCapture={() => onResume(toast.id)}
            style={{ ...styles?.toast, ...style }}
            className={cx(
                cn(
                    "pointer-events-auto flex w-80 max-w-[calc(100vw-2rem)] items-start gap-3 border bg-popover p-3.5 text-sm text-foreground shadow-[var(--sui-shadow-popover)]",
                    radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-lg)]",
                    variantStyle.border
                ),
                cx(classNames?.toast ?? "", className)
            )}
        >
            <span
                aria-hidden="true"
                style={styles?.icon}
                className={cx(
                    cn("mt-0.5 flex size-5 shrink-0 items-center justify-center", variantStyle.icon),
                    classNames?.icon
                )}
            >
                {toast.loading ? (
                    <Spinner size="sm" variant="current" />
                ) : (
                    icons?.[variant] ?? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cn("size-4.5")}>
                            {ICON_PATHS[variant]}
                        </svg>
                    )
                )}
            </span>

            <div className={cn("min-w-0 flex-1 break-words")}>
                {toast.title && (
                    <p style={styles?.title} className={cx(cn("mb-0.5 font-semibold leading-5 text-foreground"), classNames?.title)}>
                        {toast.title}
                    </p>
                )}
                <div style={styles?.message} className={cx(cn("leading-5 text-foreground-light"), classNames?.message)}>
                    {toast.message}
                </div>
            </div>

            {toast.allowDismiss !== false && (
                <button
                    type="button"
                    aria-label="Dismiss notification"
                    onClick={() => onDismiss(toast.id)}
                    style={styles?.closeButton}
                    className={cx(
                        cn("-mr-1 -mt-0.5 inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[var(--sui-radius-sm)] text-foreground-muted transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"),
                        classNames?.closeButton
                    )}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className={cn("size-3.5")}>
                        <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                </button>
            )}
        </div>
    );
}

type TimerMeta = {
    handle?: number;
    remaining: number;
    startedAt: number;
};

export default function ToastlyProvider({
    children,
    position: positionProp,
    duration: durationProp,
    maxVisible: maxVisibleProp,
    radius: radiusProp,
    icons,
    classNames,
    styles
}: ToastlyProviderProps) {
    const ctx = useComponentDefaults("toastly");
    const position = positionProp ?? ctx.defaults.position ?? "bottom-right";
    const duration = durationProp ?? ctx.defaults.duration ?? 4000;
    const maxVisible = maxVisibleProp ?? ctx.defaults.maxVisible ?? 5;
    const radius = radiusProp ?? ctx.defaults.radius;

    const [toasts, setToasts] = React.useState<StoredToast[]>([]);
    const [alertState, setAlertState] = React.useState<AlertEvent | null>(null);
    const [confirmState, setConfirmState] = React.useState<ConfirmEvent | null>(null);

    const ids = React.useRef(new Set<string>());
    const timers = React.useRef(new Map<string, TimerMeta>());
    const durationRef = React.useRef(Number(duration) || 4000);
    durationRef.current = Number(duration) || 4000;

    const dismiss = React.useCallback((id: string) => {
        ids.current.delete(id);
        const meta = timers.current.get(id);
        if (meta?.handle !== undefined) {
            window.clearTimeout(meta.handle);
        }
        timers.current.delete(id);
        setToasts((current) => current.filter((toast) => toast.id !== id));
    }, []);

    const dismissAll = React.useCallback(() => {
        timers.current.forEach((meta) => {
            if (meta.handle !== undefined) window.clearTimeout(meta.handle);
        });
        timers.current.clear();
        ids.current.clear();
        setToasts([]);
    }, []);

    const pauseTimer = React.useCallback((id: string) => {
        const meta = timers.current.get(id);
        if (!meta || meta.handle === undefined) return;
        window.clearTimeout(meta.handle);
        meta.handle = undefined;
        meta.remaining = Math.max(0, meta.remaining - (Date.now() - meta.startedAt));
    }, []);

    const resumeTimer = React.useCallback(
        (id: string) => {
            const meta = timers.current.get(id);
            if (!meta || meta.handle !== undefined) return;
            meta.startedAt = Date.now();
            meta.handle = window.setTimeout(() => dismiss(id), meta.remaining);
        },
        [dismiss]
    );

    React.useEffect(() => {
        const onAdd = (event: Event) => {
            const detail = (event as CustomEvent<StoredToast>).detail;
            if (!detail?.id || ids.current.has(detail.id)) return;
            ids.current.add(detail.id);
            setToasts((current) => [detail, ...current]);

            const auto = detail.autoDismiss ?? !detail.loading;
            const delay = detail.autoDismissIn ?? (auto ? durationRef.current : undefined);
            if (delay !== undefined && Number.isFinite(delay) && delay >= 0) {
                const handle = window.setTimeout(() => dismiss(detail.id), delay);
                timers.current.set(detail.id, { handle, remaining: delay, startedAt: Date.now() });
            }
        };
        const onDismiss = (event: Event) => dismiss((event as CustomEvent<{ id: string }>).detail.id);
        const onDismissAll = () => dismissAll();
        const onAlert = (event: Event) => setAlertState((event as CustomEvent<AlertEvent>).detail);
        const onConfirm = (event: Event) => setConfirmState((event as CustomEvent<ConfirmEvent>).detail);

        window.addEventListener(TOASTLY_EVENTS.add, onAdd);
        window.addEventListener(TOASTLY_EVENTS.dismiss, onDismiss);
        window.addEventListener(TOASTLY_EVENTS.dismissAll, onDismissAll);
        window.addEventListener(TOASTLY_EVENTS.alert, onAlert);
        window.addEventListener(TOASTLY_EVENTS.confirm, onConfirm);

        const activeTimers = timers.current;
        const activeIds = ids.current;
        return () => {
            window.removeEventListener(TOASTLY_EVENTS.add, onAdd);
            window.removeEventListener(TOASTLY_EVENTS.dismiss, onDismiss);
            window.removeEventListener(TOASTLY_EVENTS.dismissAll, onDismissAll);
            window.removeEventListener(TOASTLY_EVENTS.alert, onAlert);
            window.removeEventListener(TOASTLY_EVENTS.confirm, onConfirm);
            activeTimers.forEach((meta) => {
                if (meta.handle !== undefined) window.clearTimeout(meta.handle);
            });
            activeTimers.clear();
            activeIds.clear();
        };
    }, [dismiss, dismissAll]);

    const closeAlert = () => {
        const current = alertState;
        setAlertState(null);
        current?.onClose?.();
    };

    const closeConfirm = (confirmed: boolean) => {
        const current = confirmState;
        setConfirmState(null);
        if (!current) return;
        if (confirmed) current.onConfirm?.();
        else current.onCancel?.();
        current.onClose?.();
    };

    const canonical = ALIASES[position as string] ?? (position as string);
    const stacked = toasts.filter((toast) => !toast.position).slice(0, maxVisible);
    const placed = toasts.filter((toast) => toast.position);

    return (
        <>
            {children}

            <div
                data-supa-ui="toastly-provider"
                role="region"
                aria-label="Notifications"
                aria-live="polite"
                style={styles?.region}
                className={cx(
                    cn(
                        "pointer-events-none fixed z-[80] flex flex-col gap-2",
                        POSITION_CLASSES[canonical] ?? POSITION_CLASSES["bottom-right"]
                    ),
                    cx(ctx.className ?? "", classNames?.region)
                )}
            >
                {stacked.map((toast) => (
                    <ToastCard
                        key={toast.id}
                        toast={toast}
                        radius={radius}
                        icons={icons}
                        classNames={classNames}
                        styles={styles}
                        onDismiss={dismiss}
                        onPause={pauseTimer}
                        onResume={resumeTimer}
                    />
                ))}
            </div>

            {placed.map((toast) => {
                const rawX = Number(toast.position?.[0] ?? 0);
                const rawY = Number(toast.position?.[1] ?? 0);
                const safeX = Number.isFinite(rawX) ? Math.max(8, rawX) : 8;
                const safeY = Number.isFinite(rawY) ? Math.max(8, rawY) : 8;
                return (
                    <ToastCard
                        key={toast.id}
                        toast={toast}
                        radius={radius}
                        icons={icons}
                        classNames={classNames}
                        styles={styles}
                        onDismiss={dismiss}
                        onPause={pauseTimer}
                        onResume={resumeTimer}
                        className={cn("fixed z-[80]")}
                        style={{
                            left: `min(${safeX}px, calc(100vw - 21rem))`,
                            top: `min(${safeY}px, calc(100vh - 5rem))`
                        }}
                    />
                );
            })}

            <Modal
                open={alertState !== null}
                onClose={closeAlert}
                title={alertState?.title}
                size="sm"
                footer={
                    <Button size="sm" onClick={closeAlert}>
                        {alertState?.okLabel ?? "OK"}
                    </Button>
                }
            >
                <div className={cn("text-sm leading-relaxed text-foreground-lighter")}>{alertState?.message}</div>
            </Modal>

            <Modal
                open={confirmState !== null}
                onClose={() => closeConfirm(false)}
                title={confirmState?.title ?? "Confirm"}
                size="sm"
                footer={
                    <>
                        <Button size="sm" variant="outline" onClick={() => closeConfirm(false)}>
                            {confirmState?.cancelLabel ?? "Cancel"}
                        </Button>
                        <Button
                            size="sm"
                            variant={confirmState?.danger ? "danger" : "primary"}
                            onClick={() => closeConfirm(true)}
                        >
                            {confirmState?.confirmLabel ?? "Confirm"}
                        </Button>
                    </>
                }
            >
                <div className={cn("text-sm leading-relaxed text-foreground-lighter")}>{confirmState?.message}</div>
            </Modal>
        </>
    );
}
