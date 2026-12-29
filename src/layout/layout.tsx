"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles } from "../theme/types";

export type LayoutSlot = "root" | "skipLink" | "header" | "body" | "sidebar" | "main" | "footer";

export type LayoutProps = {
    header?: React.ReactNode;
    sidebar?: React.ReactNode;
    footer?: React.ReactNode;
    stickyHeader?: boolean;
    openSidebar?: boolean;
    headerHeight?: string;
    sidebarWidth?: string;
    skipLabel?: string;
    children?: React.ReactNode;
    className?: string;
    mainClassName?: string;
    style?: React.CSSProperties;
    classNames?: SlotClassNames<LayoutSlot>;
    styles?: SlotStyles<LayoutSlot>;
};

export default function Layout({
    header,
    sidebar,
    footer,
    stickyHeader: stickyHeaderProp,
    openSidebar = true,
    headerHeight: headerHeightProp,
    sidebarWidth: sidebarWidthProp,
    skipLabel: skipLabelProp,
    children,
    className,
    mainClassName,
    style,
    classNames,
    styles
}: LayoutProps) {
    const ctx = useComponentDefaults("layout");
    const stickyHeader = stickyHeaderProp ?? ctx.defaults.stickyHeader ?? true;
    const headerHeight = headerHeightProp ?? ctx.defaults.headerHeight;
    const sidebarWidth = sidebarWidthProp ?? ctx.defaults.sidebarWidth;
    const skipLabel = skipLabelProp ?? ctx.defaults.skipLabel ?? "Skip to content";

    const rootVars: React.CSSProperties = {
        ...(headerHeight ? ({ "--sui-layout-header-height": headerHeight } as React.CSSProperties) : undefined),
        ...(sidebarWidth ? ({ "--sui-layout-sidebar-width": sidebarWidth } as React.CSSProperties) : undefined),
        ...styles?.root,
        ...style
    };

    return (
        <div
            data-supa-ui="layout"
            style={rootVars}
            className={cx(
                cn("relative flex min-h-screen w-full flex-col bg-background text-foreground"),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
        >
            <a
                href="#main"
                style={styles?.skipLink}
                className={cx(
                    cn(
                        "fixed left-3 top-0 z-[100] w-fit -translate-y-[calc(100%+8px)] rounded-[var(--sui-radius-md)] border border-border bg-popover px-3 py-1.5 text-xs font-medium text-foreground shadow-[var(--sui-shadow-popover)] transition-transform duration-150 ease-out focus:translate-y-3 focus:outline-none focus:ring-2 focus:ring-ring"
                    ),
                    classNames?.skipLink
                )}
            >
                {skipLabel}
            </a>

            {header && (
                <div
                    style={styles?.header}
                    className={cx(
                        cn("w-full shrink-0", stickyHeader && "sticky top-0 z-30 bg-background/95 backdrop-blur-sm"),
                        classNames?.header
                    )}
                >
                    {header}
                </div>
            )}

            <div style={styles?.body} className={cx(cn("flex min-h-0 flex-1 w-full"), classNames?.body)}>
                {sidebar && openSidebar && (
                    <div style={styles?.sidebar} className={cx(cn("hidden shrink-0 md:block"), classNames?.sidebar)}>
                        <div
                            className={cn(
                                stickyHeader
                                    ? "sticky top-[var(--sui-layout-header-height)] h-[calc(100vh-var(--sui-layout-header-height))]"
                                    : "h-full"
                            )}
                        >
                            {sidebar}
                        </div>
                    </div>
                )}

                <main
                    id="main"
                    tabIndex={-1}
                    data-supa-ui="main"
                    style={styles?.main}
                    className={cx(
                        cn("min-w-0 flex-1 bg-background outline-none"),
                        cx(classNames?.main ?? "", mainClassName)
                    )}
                >
                    {children}
                </main>
            </div>

            {footer && (
                <div style={styles?.footer} className={classNames?.footer}>
                    {footer}
                </div>
            )}
        </div>
    );
}
