"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles } from "../theme/types";
import Link, { type LinkProps } from "../ui/link";

export type SidebarGroup =
    | LinkProps[]
    | {
          title?: string;
          items: LinkProps[];
      };

export type SidebarSlot =
    | "root"
    | "header"
    | "content"
    | "nav"
    | "group"
    | "groupTitle"
    | "list"
    | "item"
    | "separator"
    | "footer";

export type SidebarProps = {
    groups: SidebarGroup[];
    pathname?: string;
    link?: React.ElementType<LinkProps>;
    linkAs?: React.ElementType;
    locales?: string[];
    width?: string;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
    classNames?: SlotClassNames<SidebarSlot>;
    styles?: SlotStyles<SidebarSlot>;
};

const normalizePath = (path: string, locales: string[]) => {
    const segments = path.split(/[?#]/)[0].split("/").filter(Boolean);
    if (locales.includes(segments[0])) segments.shift();
    return `/${segments.join("/")}`;
};

export default function Sidebar({
    groups,
    pathname = "",
    link: LinkComponent = Link,
    linkAs,
    locales = ["en", "fr"],
    width: widthProp,
    header,
    footer,
    className,
    style,
    classNames,
    styles
}: SidebarProps) {
    const ctx = useComponentDefaults("sidebar");
    const width = widthProp ?? ctx.defaults.width;
    const currentPath = normalizePath(pathname, locales);

    const isActive = (url: string) => {
        if (!url || url === "#") return false;
        const target = normalizePath(url, locales);
        if (target === "/") return currentPath === "/";
        return currentPath === target || currentPath.startsWith(`${target}/`);
    };

    return (
        <aside
            data-supa-ui="sidebar"
            style={{
                ...(width ? { width } : undefined),
                ...styles?.root,
                ...style
            }}
            className={cx(
                cn("flex h-full w-[var(--sui-layout-sidebar-width)] shrink-0 flex-col border-r border-border bg-background text-foreground"),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
        >
            {header && (
                <div style={styles?.header} className={cx(cn("shrink-0 border-b border-border px-3 py-3"), classNames?.header)}>
                    {header}
                </div>
            )}

            <div style={styles?.content} className={cx(cn("min-h-0 flex-1 overflow-y-auto py-3"), classNames?.content)}>
                <nav aria-label="Sidebar navigation" style={styles?.nav} className={cx(cn("flex flex-col gap-2"), classNames?.nav)}>
                    {groups.map((rawGroup, index) => {
                        const group = Array.isArray(rawGroup)
                            ? { title: undefined, items: rawGroup }
                            : rawGroup;
                        return (
                            <React.Fragment key={group.title ?? index}>
                                <div style={styles?.group} className={cx(cn("flex flex-col gap-1 px-2"), classNames?.group)}>
                                    {group.title && (
                                        <p
                                            style={styles?.groupTitle}
                                            className={cx(cn("px-2.5 pb-1 text-xs font-medium text-foreground-muted"), classNames?.groupTitle)}
                                        >
                                            {group.title}
                                        </p>
                                    )}
                                    <ul style={styles?.list} className={cx(cn("flex w-full flex-col gap-0.5"), classNames?.list)}>
                                        {group.items.map((item, idx) => (
                                            <li key={`${item.url}-${idx}`}>
                                                <LinkComponent
                                                    {...item}
                                                    as={linkAs ?? item.as}
                                                    active={item.active ?? isActive(item.url)}
                                                    variant={item.variant ?? "default"}
                                                    size={item.size ?? "md"}
                                                    className={cx(classNames?.item ?? "", item.className)}
                                                />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                {index !== groups.length - 1 && (
                                    <div
                                        aria-hidden="true"
                                        style={styles?.separator}
                                        className={cx(cn("mx-3 my-1 h-px bg-border"), classNames?.separator)}
                                    />
                                )}
                            </React.Fragment>
                        );
                    })}
                </nav>
            </div>

            {footer && (
                <div style={styles?.footer} className={cx(cn("mt-auto shrink-0 border-t border-border p-3"), classNames?.footer)}>
                    {footer}
                </div>
            )}
        </aside>
    );
}
