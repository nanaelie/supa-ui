import * as React from "react";
import { cn, cx } from "../lib/cn";

export type LayoutProps = {
    header?: React.ReactNode;
    sidebar?: React.ReactNode;
    footer?: React.ReactNode;
    stickyHeader?: boolean;
    openSidebar?: boolean;
    children?: React.ReactNode;
    className?: string;
    mainClassName?: string;
};

export default function Layout({
    header,
    sidebar,
    footer,
    stickyHeader = true,
    openSidebar = true,
    children,
    className,
    mainClassName
}: LayoutProps) {
    return (
        <div
            data-supa-ui="layout"
            className={cx(
                cn("relative flex min-h-screen w-full flex-col bg-background text-foreground"),
                className
            )}
        >
            <a
                href="#main"
                className={cn(
                    "fixed left-3 top-0 z-[100] w-fit -translate-y-[calc(100%+8px)] rounded-md border border-border bg-popover px-3 py-1.5 text-xs font-medium text-foreground shadow-[var(--sui-shadow-popover)] transition-transform duration-150 ease-out focus:translate-y-3 focus:outline-none focus:ring-2 focus:ring-ring"
                )}
            >
                Skip to content
            </a>

            {header && (
                <div
                    className={cn(
                        "w-full shrink-0",
                        stickyHeader && "sticky top-0 z-30 bg-background/95 backdrop-blur-sm"
                    )}
                >
                    {header}
                </div>
            )}

            <div className={cn("flex min-h-0 flex-1 w-full")}>
                {sidebar && openSidebar && (
                    <div className={cn("hidden shrink-0 md:block")}>
                        <div className={cn(stickyHeader ? "sticky top-14 h-[calc(100vh-3.5rem)]" : "h-full")}>
                            {sidebar}
                        </div>
                    </div>
                )}

                <main
                    id="main"
                    tabIndex={-1}
                    data-supa-ui="main"
                    className={cx(cn("min-w-0 flex-1 bg-background outline-none"), mainClassName)}
                >
                    {children}
                </main>
            </div>

            {footer}
        </div>
    );
}
