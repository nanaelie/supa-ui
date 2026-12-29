"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles } from "../theme/types";

export type PageHeaderSlot = "root" | "content" | "breadcrumb" | "titleRow" | "title" | "description" | "actions";

export type PageHeaderProps = {
    title: string;
    description?: string;
    breadcrumb?: React.ReactNode;
    meta?: React.ReactNode;
    actions?: React.ReactNode;
    bordered?: boolean;
    className?: string;
    style?: React.CSSProperties;
    classNames?: SlotClassNames<PageHeaderSlot>;
    styles?: SlotStyles<PageHeaderSlot>;
};

export default function PageHeader({
    title,
    description,
    breadcrumb,
    meta,
    actions,
    bordered: borderedProp,
    className,
    style,
    classNames,
    styles
}: PageHeaderProps) {
    const ctx = useComponentDefaults("pageHeader");
    const bordered = borderedProp ?? ctx.defaults.bordered ?? false;

    return (
        <div
            data-supa-ui="page-header"
            style={{ ...styles?.root, ...style }}
            className={cx(
                cn(
                    "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between",
                    bordered && "border-b border-border pb-5"
                ),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
        >
            <div style={styles?.content} className={cx(cn("flex min-w-0 flex-col gap-1"), classNames?.content)}>
                {breadcrumb && (
                    <div style={styles?.breadcrumb} className={cx(cn("mb-0.5 text-xs text-foreground-muted"), classNames?.breadcrumb)}>
                        {breadcrumb}
                    </div>
                )}
                <div style={styles?.titleRow} className={cx(cn("flex flex-wrap items-center gap-2.5"), classNames?.titleRow)}>
                    <h1
                        style={styles?.title}
                        className={cx(cn("text-balance text-2xl font-semibold tracking-tight text-foreground"), classNames?.title)}
                    >
                        {title}
                    </h1>
                    {meta}
                </div>
                {description && (
                    <p
                        style={styles?.description}
                        className={cx(cn("max-w-2xl text-sm leading-relaxed text-foreground-muted"), classNames?.description)}
                    >
                        {description}
                    </p>
                )}
            </div>

            {actions && (
                <div style={styles?.actions} className={cx(cn("flex shrink-0 flex-wrap items-center gap-2 sm:pt-0.5"), classNames?.actions)}>
                    {actions}
                </div>
            )}
        </div>
    );
}
