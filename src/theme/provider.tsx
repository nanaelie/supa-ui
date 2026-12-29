"use client";

import * as React from "react";
import type {
    SupaUIColorTokens,
    SupaUIComponentDefaults,
    SupaUIContextValue,
    SupaUIDensity,
    SupaUIRadius,
    SupaUITheme
} from "./types";

const COLOR_TOKEN_MAP: Record<keyof SupaUIColorTokens, `--sui-${string}`> = {
    background: "--sui-background",
    foreground: "--sui-foreground",
    card: "--sui-card",
    cardForeground: "--sui-card-foreground",
    primary: "--sui-primary",
    primaryHover: "--sui-primary-hover",
    primaryForeground: "--sui-primary-foreground",
    primaryText: "--sui-primary-text",
    secondary: "--sui-secondary",
    secondaryForeground: "--sui-secondary-foreground",
    muted: "--sui-muted",
    mutedForeground: "--sui-muted-foreground",
    accent: "--sui-accent",
    accentForeground: "--sui-accent-foreground",
    border: "--sui-border",
    borderStrong: "--sui-border-strong",
    field: "--sui-field",
    control: "--sui-control",
    controlHover: "--sui-control-hover",
    button: "--sui-button",
    foregroundMuted: "--sui-foreground-muted",
    foregroundLight: "--sui-foreground-light",
    foregroundLighter: "--sui-foreground-lighter",
    input: "--sui-input",
    ring: "--sui-ring",
    destructive: "--sui-destructive",
    destructiveHover: "--sui-destructive-hover",
    destructiveForeground: "--sui-destructive-foreground",
    warning: "--sui-warning",
    warningText: "--sui-warning-text",
    warningForeground: "--sui-warning-foreground",
    info: "--sui-info",
    infoText: "--sui-info-text",
    popover: "--sui-popover"
};

const RADIUS_VAR_MAP: Record<SupaUIRadius, { sm: string; md: string; lg: string; xl: string; control: string }> = {
    none: { sm: "0px", md: "0px", lg: "0px", xl: "0px", control: "0px" },
    sm: { sm: "2px", md: "4px", lg: "6px", xl: "8px", control: "2px" },
    md: { sm: "4px", md: "6px", lg: "8px", xl: "12px", control: "4px" },
    lg: { sm: "6px", md: "10px", lg: "14px", xl: "18px", control: "6px" },
    full: { sm: "9999px", md: "9999px", lg: "20px", xl: "24px", control: "9999px" }
};

export const RADIUS_CLASS_MAP: Record<SupaUIRadius, string> = {
    none: "rounded-none",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    full: "rounded-full"
};

const DENSITY_VAR_MAP: Record<SupaUIDensity, Record<string, string>> = {
    compact: {
        "--sui-button-padding-x-tiny": "0.5rem",
        "--sui-button-padding-x-sm": "0.625rem",
        "--sui-button-padding-x-md": "0.75rem",
        "--sui-button-padding-x-lg": "1rem",
        "--sui-card-px": "1rem",
        "--sui-card-py": "0.75rem",
        "--sui-control-h-sm": "1.75rem",
        "--sui-control-h-md": "2rem",
        "--sui-control-h-lg": "2.25rem",
        "--sui-control-px-sm": "0.5rem",
        "--sui-control-px-md": "0.625rem",
        "--sui-control-px-lg": "0.75rem"
    },
    comfortable: {
        "--sui-button-padding-x-tiny": "0.625rem",
        "--sui-button-padding-x-sm": "0.75rem",
        "--sui-button-padding-x-md": "0.875rem",
        "--sui-button-padding-x-lg": "1.25rem",
        "--sui-card-px": "1.25rem",
        "--sui-card-py": "1rem",
        "--sui-control-h-sm": "2rem",
        "--sui-control-h-md": "2.25rem",
        "--sui-control-h-lg": "2.5rem",
        "--sui-control-px-sm": "0.625rem",
        "--sui-control-px-md": "0.75rem",
        "--sui-control-px-lg": "0.875rem"
    },
    spacious: {
        "--sui-button-padding-x-tiny": "0.75rem",
        "--sui-button-padding-x-sm": "0.875rem",
        "--sui-button-padding-x-md": "1.125rem",
        "--sui-button-padding-x-lg": "1.5rem",
        "--sui-card-px": "1.5rem",
        "--sui-card-py": "1.25rem",
        "--sui-control-h-sm": "2.25rem",
        "--sui-control-h-md": "2.5rem",
        "--sui-control-h-lg": "2.75rem",
        "--sui-control-px-sm": "0.75rem",
        "--sui-control-px-md": "0.875rem",
        "--sui-control-px-lg": "1rem"
    }
};

export const SUPA_UI_PRESETS: Record<
    "emerald" | "ocean" | "indigo" | "rose" | "amber" | "graphite",
    { label: string; colors: SupaUIColorTokens }
> = {
    emerald: {
        label: "Emerald",
        colors: {
            primary: "#3ecf8e",
            primaryHover: "#34b87c",
            primaryForeground: "#032b1c",
            primaryText: "#0d7a4c",
            ring: "#3ecf8e"
        }
    },
    ocean: {
        label: "Ocean",
        colors: {
            primary: "#0ea5e9",
            primaryHover: "#0284c7",
            primaryForeground: "#ffffff",
            primaryText: "#0369a1",
            ring: "#0ea5e9"
        }
    },
    indigo: {
        label: "Indigo",
        colors: {
            primary: "#6366f1",
            primaryHover: "#4f46e5",
            primaryForeground: "#ffffff",
            primaryText: "#4338ca",
            ring: "#6366f1"
        }
    },
    rose: {
        label: "Rose",
        colors: {
            primary: "#e11d48",
            primaryHover: "#be123c",
            primaryForeground: "#ffffff",
            primaryText: "#be123c",
            ring: "#e11d48"
        }
    },
    amber: {
        label: "Amber",
        colors: {
            primary: "#f59e0b",
            primaryHover: "#d97706",
            primaryForeground: "#1c1200",
            primaryText: "#92400e",
            ring: "#f59e0b"
        }
    },
    graphite: {
        label: "Graphite",
        colors: {
            primary: "#27272a",
            primaryHover: "#18181b",
            primaryForeground: "#fafafa",
            primaryText: "#27272a",
            ring: "#52525b"
        }
    }
};

export function themeToCssVars(theme: SupaUITheme): React.CSSProperties {
    const vars: Record<string, string> = {};

    if (theme.radius) {
        const radii = RADIUS_VAR_MAP[theme.radius];
        vars["--sui-radius-sm"] = radii.sm;
        vars["--sui-radius-md"] = radii.md;
        vars["--sui-radius-lg"] = radii.lg;
        vars["--sui-radius-xl"] = radii.xl;
        vars["--sui-radius-control"] = radii.control;
    }

    if (theme.density) {
        Object.assign(vars, DENSITY_VAR_MAP[theme.density]);
    }

    if (theme.fontFamily) {
        vars["--sui-font-sans"] = theme.fontFamily;
    }

    if (theme.fontMono) {
        vars["--sui-font-mono"] = theme.fontMono;
    }

    if (theme.colors) {
        for (const [key, value] of Object.entries(theme.colors) as [keyof SupaUIColorTokens, string | undefined][]) {
            if (value !== undefined) {
                vars[COLOR_TOKEN_MAP[key]] = value;
            }
        }
    }

    if (theme.vars) {
        for (const [key, value] of Object.entries(theme.vars)) {
            if (key.startsWith("--sui-") && value !== undefined) {
                vars[key] = value;
            }
        }
    }

    return vars as React.CSSProperties;
}

const DEFAULT_CONTEXT: SupaUIContextValue = {
    theme: {},
    resolvedMode: undefined,
    defaults: {},
    classNames: {}
};

const SupaUIContext = React.createContext<SupaUIContextValue>(DEFAULT_CONTEXT);

export type SupaUIProviderProps = {
    theme?: SupaUITheme;
    children?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
};

export function useSupaUI(): SupaUIContextValue {
    return React.useContext(SupaUIContext);
}

export function useComponentDefaults<K extends keyof SupaUIComponentDefaults>(
    key: K
): { defaults: NonNullable<SupaUIComponentDefaults[K]>; className?: string } {
    const ctx = React.useContext(SupaUIContext);
    return {
        defaults: (ctx.defaults[key] ?? {}) as NonNullable<SupaUIComponentDefaults[K]>,
        className: ctx.classNames[key]
    };
}

function mergeDefaults(
    parent: SupaUIComponentDefaults,
    child?: SupaUIComponentDefaults
): SupaUIComponentDefaults {
    if (!child) return parent;
    const result: Record<string, unknown> = { ...parent };
    for (const [k, v] of Object.entries(child)) {
        const key = k as keyof SupaUIComponentDefaults;
        result[k] = { ...(parent[key] ?? {}), ...(v ?? {}) };
    }
    return result as SupaUIComponentDefaults;
}

function mergeThemes(parent: SupaUITheme, child: SupaUITheme): SupaUITheme {
    return {
        ...parent,
        ...child,
        colors: { ...(parent.colors ?? {}), ...(child.colors ?? {}) },
        vars: { ...(parent.vars ?? {}), ...(child.vars ?? {}) },
        defaults: mergeDefaults(parent.defaults ?? {}, child.defaults),
        classNames: { ...(parent.classNames ?? {}), ...(child.classNames ?? {}) }
    };
}

export default function SupaUIProvider({
    theme = {},
    children,
    className,
    style
}: SupaUIProviderProps) {
    const parent = React.useContext(SupaUIContext);
    const mergedTheme = React.useMemo(() => mergeThemes(parent.theme, theme), [parent.theme, theme]);

    const [systemMode, setSystemMode] = React.useState<"light" | "dark">("light");

    React.useEffect(() => {
        if (mergedTheme.mode !== "system") return;
        const mql = window.matchMedia("(prefers-color-scheme: dark)");
        const sync = () => setSystemMode(mql.matches ? "dark" : "light");
        sync();
        mql.addEventListener("change", sync);
        return () => mql.removeEventListener("change", sync);
    }, [mergedTheme.mode]);

    const resolvedMode: "light" | "dark" | undefined =
        mergedTheme.mode === "system"
            ? systemMode
            : mergedTheme.mode === "dark" || mergedTheme.mode === "light"
              ? mergedTheme.mode
              : undefined;

    const cssVars = React.useMemo(() => themeToCssVars(mergedTheme), [mergedTheme]);

    const contextValue = React.useMemo<SupaUIContextValue>(
        () => ({
            theme: mergedTheme,
            resolvedMode,
            defaults: mergedTheme.defaults ?? {},
            classNames: mergedTheme.classNames ?? {}
        }),
        [mergedTheme, resolvedMode]
    );

    return (
        <SupaUIContext.Provider value={contextValue}>
            <div
                data-supa-ui="theme-root"
                data-sui-theme={resolvedMode}
                style={{ display: "contents", ...cssVars, ...style }}
                className={className}
            >
                {children}
            </div>
        </SupaUIContext.Provider>
    );
}
