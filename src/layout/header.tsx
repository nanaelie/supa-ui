"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles } from "../theme/types";

export type HeaderSegment = {
    label: string;
    href?: string;
    icon?: React.ReactNode;
    badge?: string;
    active?: boolean;
    menu?: React.ReactNode;
};

export type HeaderSlot =
    | "root"
    | "inner"
    | "logo"
    | "nav"
    | "segment"
    | "segmentLink"
    | "segmentBadge"
    | "separator"
    | "actions"
    | "utilities";

export type HeaderProps = {
    logo?: React.ReactNode;
    brandHref?: string;
    brandLabel?: string;
    segments?: HeaderSegment[];
    separator?: React.ReactNode;
    actions?: React.ReactNode;
    utilities?: React.ReactNode;
    mobile?: boolean;
    classNames?: SlotClassNames<HeaderSlot>;
    styles?: SlotStyles<HeaderSlot>;
} & React.HTMLAttributes<HTMLElement>;

export default function Header({
    logo,
    brandHref = "/",
    brandLabel = "Home",
    segments = [],
    separator,
    actions,
    utilities,
    mobile: mobileProp,
    className,
    style,
    classNames,
    styles,
    ...props
}: HeaderProps) {
    const ctx = useComponentDefaults("header");
    const mobile = mobileProp ?? ctx.defaults.mobile ?? true;

    return (
        <header
            style={{ ...styles?.root, ...style }}
            className={cx(
                cn(
                    "flex min-h-14 w-full items-center justify-between border-b border-border bg-background px-4 py-2.5 text-foreground sm:px-6"
                ),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
            {...props}
            data-supa-ui="header"
        >
            <div style={styles?.inner} className={cx(cn("flex min-w-0 w-full items-center justify-between gap-4"), classNames?.inner)}>
                <div className={cn("flex min-w-0 items-center gap-3 sm:gap-4")}>
                    {logo && (
                        <a
                            href={brandHref}
                            style={styles?.logo}
                            className={cx(
                                cn(
                                    "flex shrink-0 items-center justify-center rounded-[var(--sui-radius-md)] text-foreground outline-none transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring"
                                ),
                                classNames?.logo
                            )}
                            aria-label={brandLabel}
                        >
                            {logo}
                        </a>
                    )}

                    {segments.length > 0 && (
                        <nav
                            aria-label="Breadcrumb"
                            style={styles?.nav}
                            className={cx(cn("min-w-0 items-center gap-2", mobile ? "flex" : "hidden sm:flex"), classNames?.nav)}
                        >
                            {segments.map((segment, index) => (
                                <React.Fragment key={`${segment.label}-${index}`}>
                                    {(logo || index > 0) && (
                                        <span
                                            aria-hidden="true"
                                            style={styles?.separator}
                                            className={cx(cn("inline-flex shrink-0 items-center text-border-strong"), classNames?.separator)}
                                        >
                                            {separator ?? (
                                                <svg viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={cn("h-4 w-2.5")}>
                                                    <path d="M9 2 3 18" />
                                                </svg>
                                            )}
                                        </span>
                                    )}

                                    <div style={styles?.segment} className={cx(cn("flex min-w-0 shrink-0 items-center gap-1.5"), classNames?.segment)}>
                                        {segment.href ? (
                                            <a
                                                href={segment.href}
                                                aria-current={segment.active ? "page" : undefined}
                                                style={styles?.segmentLink}
                                                className={cx(
                                                    cn(
                                                        "flex min-w-0 items-center gap-1.5 whitespace-nowrap rounded-sm text-sm outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4 [&_svg]:shrink-0",
                                                        segment.active ? "font-medium text-foreground" : "text-foreground-muted"
                                                    ),
                                                    classNames?.segmentLink
                                                )}
                                            >
                                                {segment.icon}
                                                <span className={cn("max-w-32 truncate lg:max-w-64")}>{segment.label}</span>
                                            </a>
                                        ) : (
                                            <span
                                                aria-current={segment.active ? "page" : undefined}
                                                style={styles?.segmentLink}
                                                className={cx(
                                                    cn("flex min-w-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-foreground [&_svg]:size-4 [&_svg]:shrink-0"),
                                                    classNames?.segmentLink
                                                )}
                                            >
                                                {segment.icon}
                                                <span className={cn("max-w-32 truncate lg:max-w-64")}>{segment.label}</span>
                                            </span>
                                        )}

                                        {segment.badge && (
                                            <span
                                                style={styles?.segmentBadge}
                                                className={cx(
                                                    cn(
                                                        "inline-flex shrink-0 items-center rounded-[var(--sui-radius-sm)] border border-border bg-muted px-1.5 py-0.5 text-[11px] font-medium leading-none text-foreground-muted"
                                                    ),
                                                    classNames?.segmentBadge
                                                )}
                                            >
                                                {segment.badge}
                                            </span>
                                        )}

                                        {segment.menu}
                                    </div>
                                </React.Fragment>
                            ))}
                        </nav>
                    )}

                    {actions && (
                        <div style={styles?.actions} className={cx(cn("hidden shrink-0 items-center gap-2 sm:flex"), classNames?.actions)}>
                            {actions}
                        </div>
                    )}
                </div>

                {utilities && (
                    <div style={styles?.utilities} className={cx(cn("flex shrink-0 items-center gap-2"), classNames?.utilities)}>
                        {utilities}
                    </div>
                )}
            </div>
        </header>
    );
}
