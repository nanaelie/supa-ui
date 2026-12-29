"use client";

import * as React from "react";
import Container from "./container";
import { cn, cx } from "../lib/cn";

export type NavbarItem = {
    label: string;
    href?: string;
    active?: boolean;
    onClick?: () => void;
};

export type NavbarProps = {
    logo: React.ReactNode;
    onLogoClick?: () => void;
    brandHref?: string;
    items?: NavbarItem[];
    actions?: React.ReactNode;
    blur?: boolean;
    className?: string;
};

export default function Navbar({
    logo,
    onLogoClick,
    brandHref = "/",
    items = [],
    actions,
    blur = true,
    className
}: NavbarProps) {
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
        cn(
            "inline-flex shrink-0 cursor-pointer items-center whitespace-nowrap rounded-md text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            mobile ? "h-10 w-full px-3" : "h-8 px-2.5",
            active
                ? "bg-accent font-medium text-foreground"
                : "text-foreground-lighter hover:bg-accent hover:text-foreground"
        );

    const renderItem = (item: NavbarItem, mobile?: boolean) =>
        item.href ? (
            <a
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                onClick={() => setOpen(false)}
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
                className={itemClass(item.active, mobile)}
            >
                {item.label}
            </button>
        );

    return (
        <header
            ref={rootRef}
            data-supa-ui="navbar"
            className={cx(
                cn(
                    "relative z-30 w-full border-b border-border text-foreground",
                    blur ? "bg-background/85 backdrop-blur-md" : "bg-background"
                ),
                className
            )}
        >
            <Container className={cn("flex h-14 items-center justify-between gap-4 sm:gap-6")}>
                <div className={cn("flex min-w-0 items-center gap-2")}>
                    {items.length > 0 && (
                        <button
                            type="button"
                            aria-label={open ? "Close menu" : "Open menu"}
                            aria-expanded={open}
                            aria-controls={mobileMenuId}
                            onClick={() => setOpen((value) => !value)}
                            className={cn(
                                "-ml-2 inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-foreground-lighter transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
                            )}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                aria-hidden="true"
                                className={cn("size-5")}
                            >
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
                        className={cn(
                            "flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        )}
                    >
                        {logo}
                    </a>
                </div>

                {items.length > 0 && (
                    <nav aria-label="Navigation" className={cn("hidden min-w-0 items-center gap-1 overflow-x-auto md:flex")}>
                        {items.map((item) => renderItem(item))}
                    </nav>
                )}

                {actions && <div className={cn("flex shrink-0 items-center gap-2")}>{actions}</div>}
            </Container>

            {open && items.length > 0 && (
                <nav
                    id={mobileMenuId}
                    aria-label="Mobile navigation"
                    data-sui-motion="pop"
                    className={cn(
                        "absolute inset-x-0 top-full z-40 flex flex-col gap-1 border-b border-border bg-background p-2 shadow-[var(--sui-shadow-popover)] md:hidden"
                    )}
                >
                    {items.map((item) => renderItem(item, true))}
                </nav>
            )}
        </header>
    );
}
