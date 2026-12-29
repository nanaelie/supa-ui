import * as React from "react";
import { cn, cx } from "../lib/cn";

export type LinkProps = {
    url: string;
    text?: string;
    icon?: React.ReactNode;
    active?: boolean;
    external?: boolean;
    as?: React.ElementType;
    variant?: "default" | "primary" | "secondary" | "ghost";
    size?: "sm" | "md" | "lg";
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

const VARIANTS: Record<NonNullable<LinkProps["variant"]>, string> = {
    default: "text-foreground-lighter hover:bg-accent hover:text-foreground",
    primary: "text-primary-text hover:bg-primary/10",
    secondary: "text-secondary-foreground hover:bg-secondary",
    ghost: "text-muted-foreground hover:bg-accent hover:text-foreground"
};

const SIZES: Record<NonNullable<LinkProps["size"]>, string> = {
    sm: "h-7 px-[var(--sui-link-padding-x-sm)] py-[var(--sui-link-padding-y-sm)] text-xs [&>svg]:size-3.5",
    md: "h-8 px-[var(--sui-link-padding-x-md)] py-[var(--sui-link-padding-y-md)] text-sm [&>svg]:size-4",
    lg: "h-10 px-[var(--sui-link-padding-x-lg)] py-[var(--sui-link-padding-y-lg)] text-sm [&>svg]:size-5"
};

export default function Link({
    url,
    text,
    icon,
    active = false,
    external = false,
    as,
    variant = "default",
    size = "md",
    className,
    children,
    target,
    rel,
    ...props
}: LinkProps) {
    const Component = as ?? "a";

    return (
        <Component
            href={url}
            target={external ? "_blank" : target}
            rel={external ? "noopener noreferrer" : rel}
            data-active={active || undefined}
            aria-current={active ? "page" : undefined}
            className={cx(
                cn(
                    "inline-flex w-full items-center gap-2 overflow-hidden whitespace-nowrap rounded-md text-left outline-none transition-[background-color,color] duration-150 focus-visible:ring-2 focus-visible:ring-ring active:bg-accent [&>span:last-child]:truncate [&>svg]:shrink-0",
                    VARIANTS[variant],
                    SIZES[size],
                    active && "bg-accent font-medium text-foreground"
                ),
                className
            )}
            {...props}
            data-supa-ui="link"
        >
            {icon}
            {text ? <span>{text}</span> : children}
        </Component>
    );
}
