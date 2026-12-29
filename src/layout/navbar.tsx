"use client";

import * as React from "react";
import Container from "./container";
import { cn, cx } from "../lib/cn";
import { useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles } from "../theme/types";

export type NavbarItem = {
    label: string;
    href?: string;
    active?: boolean;
    onClick?: () => void;
};

export type NavbarSlot = "root" | "inner" | "menuButton" | "logo" | "nav" | "item" | "actions" | "mobileNav";

export type NavbarProps = {
    logo: React.ReactNode;
    onLogoClick?: () => void;
    brandHref?: string;
    items?: NavbarItem[];
    actions?: React.ReactNode;
    blur?: boolean;
    sticky?: boolean;
    className?: string;
    style?: React.CSSProperties;
    classNames?: SlotClassNames<NavbarSlot>;
    styles?: SlotStyles<NavbarSlot>;
};

export default function Navbar({
    logo,
    onLogoClick,
    brandHref = "/",
    items = [],
    actions,
    blur: blurProp,
    sticky: stickyProp,
    className,
    style,
    classNames,
    styles
}: NavbarProps) {
    const ctx = useComponentDefaults("navbar");
    const blur = blurProp ?? ctx.defaults.blur ?? true;
    const sticky = stickyProp ?? ctx.defaults.sticky ?? false;

    const [open, setOpen] = React.useState(false);
    const rootRef = React.useRef<HTMLElement>(null);
    const mobileMenuId = React.useId();

    React.useEffect(() => {
        if (!open) return;

        const onPointerDown = (event: PointerEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };

        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);

        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    const itemClass = (active?: boolean, mobile?: boolean) =>
        cx(
            cn(
                "inline-flex shrink-0 cursor-pointer items-center whitespace-nowrap rounded-[var(--sui-radius-md)] text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                mobile ? "h-10 w-full px-3" : "h-8 px-2.5",
                active
                    ? "bg-accent font-medium text-foreground"
                    : "text-foreground-lighter hover:bg-accent hover:text-foreground"
            ),
            classNames?.item
        );

    const renderItem = (item: NavbarItem, mobile?: boolean) =>
        item.href ? (
            <a
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                onClick={() => setOpen(false)}
                style={styles?.item}
                className={itemClass(item.active, mobile)}
            >
                {item.label}
            </a>
        ) : (
            <button
                key={item.label}
                type="button"
                aria-current={item.active ? "page" : undefined}
                onClick={() => {
                    item.onClick?.();
                    setOpen(false);
                }}
                style={styles?.item}
                className={itemClass(item.active, mobile)}
            >
                {item.label}
            </button>
        );

    return (
        <header
            ref={rootRef}
            data-supa-ui="navbar"
            style={{ ...styles?.root, ...style }}
            className={cx(
                cn(
                    "z-30 w-full border-b border-border text-foreground",
                    sticky ? "sticky top-0" : "relative",
                    blur ? "bg-background/85 backdrop-blur-md" : "bg-background"
                ),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
        >
            <Container style={styles?.inner} className={cx(cn("flex h-14 items-center justify-between gap-4 sm:gap-6"), classNames?.inner)}>
                <div className={cn("flex min-w-0 items-center gap-2")}>
                    {items.length > 0 && (
                        <button
                            type="button"
                            aria-label={open ? "Close menu" : "Open menu"}
                            aria-expanded={open}
                            aria-controls={mobileMenuId}
                            onClick={() => setOpen((value) => !value)}
                            style={styles?.menuButton}
                            className={cx(
                                cn(
                                    "-ml-2 inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-[var(--sui-radius-md)] text-foreground-lighter transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
                                ),
                                classNames?.menuButton
                            )}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className={cn("size-5")}>
                                {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                            </svg>
                        </button>
                    )}

                    <a
                        href={brandHref}
                        onClick={(event) => {
                            if (onLogoClick) {
                                event.preventDefault();
                                onLogoClick();
                            }
                        }}
                        style={styles?.logo}
                        className={cx(
                            cn(
                                "flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[var(--sui-radius-md)] text-sm font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            ),
                            classNames?.logo
                        )}
                    >
                        {logo}
                    </a>
                </div>

                {items.length > 0 && (
                    <nav aria-label="Navigation" style={styles?.nav} className={cx(cn("hidden min-w-0 items-center gap-1 overflow-x-auto md:flex"), classNames?.nav)}>
                        {items.map((item) => renderItem(item))}
                    </nav>
                )}

                {actions && (
                    <div style={styles?.actions} className={cx(cn("flex shrink-0 items-center gap-2"), classNames?.actions)}>
                        {actions}
                    </div>
                )}
            </Container>

            {open && items.length > 0 && (
                <nav
                    id={mobileMenuId}
                    aria-label="Mobile navigation"
                    data-sui-motion="pop"
                    style={styles?.mobileNav}
                    className={cx(
                        cn("absolute inset-x-0 top-full z-40 flex flex-col gap-1 border-b border-border bg-background p-2 shadow-[var(--sui-shadow-popover)] md:hidden"),
                        classNames?.mobileNav
                    )}
                >
                    {items.map((item) => renderItem(item, true))}
                </nav>
            )}
        </header>
    );
}
