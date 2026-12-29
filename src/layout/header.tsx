import * as React from "react";
import { cn, cx } from "../lib/cn";

export type HeaderSegment = {
    label: string;
    href?: string;
    icon?: React.ReactNode;
    badge?: string;
    active?: boolean;
    menu?: React.ReactNode;
};

export type HeaderProps = {
    logo?: React.ReactNode;
    brandHref?: string;
    brandLabel?: string;
    segments?: HeaderSegment[];
    actions?: React.ReactNode;
    utilities?: React.ReactNode;
    mobile?: boolean;
} & React.HTMLAttributes<HTMLElement>;

export default function Header({
    logo,
    brandHref = "/",
    brandLabel = "Home",
    segments = [],
    actions,
    utilities,
    mobile = true,
    className,
    ...props
}: HeaderProps) {
    return (
        <header
            className={cx(
                cn(
                    "flex min-h-14 w-full items-center justify-between border-b border-border bg-background px-4 py-2.5 text-foreground sm:px-6"
                ),
                className
            )}
            {...props}
            data-supa-ui="header"
        >
            <div className={cn("flex min-w-0 w-full items-center justify-between gap-4")}>
                <div className={cn("flex min-w-0 items-center gap-3 sm:gap-4")}>
                    {logo && (
                        <a
                            href={brandHref}
                            className={cn(
                                "flex shrink-0 items-center justify-center rounded-md text-foreground outline-none transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring"
                            )}
                            aria-label={brandLabel}
                        >
                            {logo}
                        </a>
                    )}

                    {segments.length > 0 && (
                        <nav
                            aria-label="Breadcrumb"
                            className={cn(
                                "min-w-0 items-center gap-2",
                                mobile ? "flex" : "hidden sm:flex"
                            )}
                        >
                            {segments.map((segment, index) => (
                                <React.Fragment key={`${segment.label}-${index}`}>
                                    {(logo || index > 0) && (
                                        <svg
                                            viewBox="0 0 12 20"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            aria-hidden="true"
                                            className={cn("h-4 w-2.5 shrink-0 text-border-strong")}
                                        >
                                            <path d="M9 2 3 18" />
                                        </svg>
                                    )}

                                    <div className={cn("flex min-w-0 shrink-0 items-center gap-1.5")}>
                                        {segment.href ? (
                                            <a
                                                href={segment.href}
                                                aria-current={segment.active ? "page" : undefined}
                                                className={cn(
                                                    "flex min-w-0 items-center gap-1.5 whitespace-nowrap rounded-sm text-sm outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4 [&_svg]:shrink-0",
                                                    segment.active
                                                        ? "font-medium text-foreground"
                                                        : "text-foreground-muted"
                                                )}
                                            >
                                                {segment.icon}
                                                <span className={cn("max-w-32 truncate lg:max-w-64")}>
                                                    {segment.label}
                                                </span>
                                            </a>
                                        ) : (
                                            <span
                                                aria-current={segment.active ? "page" : undefined}
                                                className={cn(
                                                    "flex min-w-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-foreground [&_svg]:size-4 [&_svg]:shrink-0"
                                                )}
                                            >
                                                {segment.icon}
                                                <span className={cn("max-w-32 truncate lg:max-w-64")}>
                                                    {segment.label}
                                                </span>
                                            </span>
                                        )}

                                        {segment.badge && (
                                            <span
                                                className={cn(
                                                    "inline-flex shrink-0 items-center rounded-md border border-border bg-muted px-1.5 py-0.5 text-[11px] font-medium leading-none text-foreground-muted"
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
                        <div className={cn("hidden shrink-0 items-center gap-2 sm:flex")}>
                            {actions}
                        </div>
                    )}
                </div>

                {utilities && (
                    <div className={cn("flex shrink-0 items-center gap-2")}>
                        {utilities}
                    </div>
                )}
            </div>
        </header>
    );
}
