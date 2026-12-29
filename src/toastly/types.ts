import type * as React from "react";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";

export type ToastVariant = "info" | "success" | "warning" | "error";

export type ToastlyPosition =
    | "top-left" | "top-center" | "top-right"
    | "left-center" | "center" | "right-center"
    | "bottom-left" | "bottom-center" | "bottom-right"
    | "tl" | "tc" | "tr"
    | "lc" | "c" | "rc"
    | "bl" | "bc" | "br";

export type ToastlySlot = "region" | "toast" | "icon" | "title" | "message" | "closeButton";

export type ToastEvent = {
    id?: string;
    title?: string;
    message: React.ReactNode;
    variant?: ToastVariant;
    allowDismiss?: boolean;
    autoDismiss?: boolean;
    autoDismissIn?: number;
    loading?: boolean;
    position?: [x?: number | `${number}`, y?: number | `${number}`];
};

export type AlertEvent = {
    title?: string;
    message?: React.ReactNode;
    okLabel?: string;
    onClose?: () => void;
};

export type ConfirmEvent = {
    title?: string;
    message?: React.ReactNode;
    confirmLabel?: string;
    cancelLabel?: string;
    danger?: boolean;
    onConfirm?: () => void;
    onCancel?: () => void;
    onClose?: () => void;
};

export type ToastlyProviderProps = {
    children?: React.ReactNode;
    position?: ToastlyPosition;
    duration?: number | `${number}`;
    maxVisible?: number;
    radius?: SupaUIRadius;
    icons?: Partial<Record<ToastVariant, React.ReactNode>>;
    classNames?: SlotClassNames<ToastlySlot>;
    styles?: SlotStyles<ToastlySlot>;
};

export type ToastInput = string | ToastEvent;
