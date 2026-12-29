import * as React from "react";
import { cn, cx } from "../lib/cn";
import Link, { type LinkProps } from "../ui/link";

export type SidebarGroup =
    | LinkProps[]
    | {
          title?: string;
          items: LinkProps[];
      };

export type SidebarProps = {
    groups: SidebarGroup[];
    pathname?: string;
    link?: React.ElementType<LinkProps>;
    linkAs?: React.ElementType;
    locales?: string[];
    header?: React.ReactNode;
    footer?: React.ReactNode;
    className?: string;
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
    header,
    footer,
    className
}: SidebarProps) {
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
            className={cx(
                cn(
                    "flex h-full w-60 shrink-0 flex-col border-r border-border bg-background text-foreground"
                ),
                className
            )}
        >
            {header && (
                <div className={cn("shrink-0 border-b border-border px-3 py-3")}>
                    {header}
                </div>
            )}

            <div className={cn("min-h-0 flex-1 overflow-y-auto py-3")}>
                <nav aria-label="Sidebar navigation" className={cn("flex flex-col gap-2")}>
                    {groups.map((rawGroup, index) => {
                        const group = Array.isArray(rawGroup)
                            ? { title: undefined, items: rawGroup }
                            : rawGroup;
                        return (
                            <React.Fragment key={group.title ?? index}>
                                <div className={cn("flex flex-col gap-1 px-2")}>
                                    {group.title && (
                                        <p className={cn("px-2.5 pb-1 text-xs font-medium text-foreground-muted")}>
                                            {group.title}
                                        </p>
                                    )}
                                    <ul className={cn("flex w-full flex-col gap-0.5")}>
                                        {group.items.map((item, idx) => (
                                            <li key={`${item.url}-${idx}`}>
                                                <LinkComponent
                                                    {...item}
                                                    as={linkAs ?? item.as}
                                                    active={item.active ?? isActive(item.url)}
                                                    variant="default"
                                                    size="md"
                                                />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                {index !== groups.length - 1 && (
                                    <div
                                        aria-hidden="true"
                                        className={cn("mx-3 my-1 h-px bg-border")}
                                    />
                                )}
                            </React.Fragment>
                        );
                    })}
                </nav>
            </div>

            {footer && (
                <div className={cn("mt-auto shrink-0 border-t border-border p-3")}>
                    {footer}
                </div>
            )}
        </aside>
    );
}
