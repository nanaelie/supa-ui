import type * as React from "react";

export type SupaUIRadius = "none" | "sm" | "md" | "lg" | "full";
export type SupaUIDensity = "compact" | "comfortable" | "spacious";
export type SupaUIMode = "light" | "dark" | "system";

export type SlotClassNames<T extends string> = Partial<Record<T, string>>;
export type SlotStyles<T extends string> = Partial<Record<T, React.CSSProperties>>;

export type SupaUIColorTokens = {
    background?: string;
    foreground?: string;
    card?: string;
    cardForeground?: string;
    primary?: string;
    primaryHover?: string;
    primaryForeground?: string;
    primaryText?: string;
    secondary?: string;
    secondaryForeground?: string;
    muted?: string;
    mutedForeground?: string;
    accent?: string;
    accentForeground?: string;
    border?: string;
    borderStrong?: string;
    field?: string;
    control?: string;
    controlHover?: string;
    button?: string;
    foregroundMuted?: string;
    foregroundLight?: string;
    foregroundLighter?: string;
    input?: string;
    ring?: string;
    destructive?: string;
    destructiveHover?: string;
    destructiveForeground?: string;
    warning?: string;
    warningText?: string;
    warningForeground?: string;
    info?: string;
    infoText?: string;
    popover?: string;
};

export type SupaUIComponentDefaults = {
    button?: {
        variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
        size?: "tiny" | "sm" | "md" | "lg";
        radius?: SupaUIRadius;
    };
    badge?: {
        variant?: "default" | "primary" | "success" | "warning" | "outline" | "danger";
        size?: "sm" | "md";
        radius?: SupaUIRadius;
    };
    avatar?: {
        size?: "xs" | "sm" | "md" | "lg" | "xl";
        radius?: SupaUIRadius;
    };
    spinner?: {
        size?: "sm" | "md" | "lg";
        variant?: "default" | "primary" | "current";
    };
    icon?: {
        size?: number | string;
        color?: string;
        strokeWidth?: number | string;
    };
    card?: {
        variant?: "default" | "elevated" | "flat" | "outline";
        radius?: SupaUIRadius;
        headerBordered?: boolean;
    };
    input?: {
        size?: "sm" | "md" | "lg";
        variant?: "default" | "filled";
        radius?: SupaUIRadius;
    };
    select?: {
        size?: "sm" | "md" | "lg";
        variant?: "default" | "filled";
        radius?: SupaUIRadius;
    };
    textarea?: {
        variant?: "default" | "filled";
        radius?: SupaUIRadius;
    };
    checkbox?: {
        radius?: SupaUIRadius;
    };
    otpInput?: {
        size?: "sm" | "md" | "lg";
        variant?: "default" | "filled" | "underline";
        radius?: SupaUIRadius;
    };
    link?: {
        variant?: "default" | "primary" | "secondary" | "ghost";
        size?: "sm" | "md" | "lg";
        radius?: SupaUIRadius;
    };
    modal?: {
        size?: "sm" | "md" | "lg" | "xl";
        radius?: SupaUIRadius;
        showCloseButton?: boolean;
        closeOnOverlayClick?: boolean;
    };
    portalModal?: {
        size?: "sm" | "md" | "lg" | "xl" | "full";
        placement?: "bottom" | "center" | "responsive";
        radius?: SupaUIRadius;
        showCloseButton?: boolean;
        showHandle?: boolean;
        closeOnOverlayClick?: boolean;
        transitionDuration?: number;
    };
    dropdown?: {
        align?: "start" | "center" | "end";
        radius?: SupaUIRadius;
    };
    tabs?: {
        variant?: "underline" | "segmented";
        size?: "sm" | "md";
        radius?: SupaUIRadius;
    };
    toastly?: {
        position?:
            | "top-left" | "top-center" | "top-right"
            | "left-center" | "center" | "right-center"
            | "bottom-left" | "bottom-center" | "bottom-right"
            | "tl" | "tc" | "tr"
            | "lc" | "c" | "rc"
            | "bl" | "bc" | "br";
        duration?: number | `${number}`;
        maxVisible?: number;
        radius?: SupaUIRadius;
    };
    container?: {
        size?: "sm" | "md" | "lg" | "xl" | "full";
    };
    header?: {
        mobile?: boolean;
    };
    navbar?: {
        blur?: boolean;
        sticky?: boolean;
    };
    sidebar?: {
        width?: string;
    };
    layout?: {
        stickyHeader?: boolean;
        headerHeight?: string;
        sidebarWidth?: string;
        skipLabel?: string;
    };
    pageHeader?: {
        bordered?: boolean;
    };
    emptyState?: {
        variant?: "default" | "bordered" | "minimal";
        size?: "sm" | "md" | "lg";
        radius?: SupaUIRadius;
    };
    loadingState?: {
        size?: "sm" | "md" | "lg";
        label?: string;
    };
    auth?: {
        variant?: "card" | "bordered" | "plain";
        radius?: SupaUIRadius;
        showPasswordToggle?: boolean;
        credentials?: RequestCredentials;
        responseType?: "json" | "text" | "empty" | "raw";
    };
};

export type SupaUITheme = {
    mode?: SupaUIMode;
    colors?: SupaUIColorTokens;
    radius?: SupaUIRadius;
    density?: SupaUIDensity;
    fontFamily?: string;
    fontMono?: string;
    vars?: Record<`--sui-${string}`, string>;
    defaults?: SupaUIComponentDefaults;
    classNames?: Partial<Record<keyof SupaUIComponentDefaults, string>>;
};

export type SupaUIContextValue = {
    theme: SupaUITheme;
    resolvedMode?: "light" | "dark";
    defaults: SupaUIComponentDefaults;
    classNames: Partial<Record<keyof SupaUIComponentDefaults, string>>;
};
