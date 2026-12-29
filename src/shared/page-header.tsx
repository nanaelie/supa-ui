import * as React from "react";
import { cn, cx } from "../lib/cn";

export type PageHeaderProps = {
    title: string;
    description?: string;
    breadcrumb?: React.ReactNode;
    meta?: React.ReactNode;
    actions?: React.ReactNode;
    bordered?: boolean;
    className?: string;
};

export default function PageHeader({
    title,
    description,
    breadcrumb,
    meta,
    actions,
    bordered = false,
    className
}: PageHeaderProps) {
    return (
        <div
            data-supa-ui="page-header"
            className={cx(
                cn(
                    "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between",
                    bordered && "border-b border-border pb-5"
                ),
                className
            )}
        >
            <div className={cn("flex min-w-0 flex-col gap-1")}>
                {breadcrumb && <div className={cn("mb-0.5 text-xs text-foreground-muted")}>{breadcrumb}</div>}
                <div className={cn("flex flex-wrap items-center gap-2.5")}>
                    <h1 className={cn("text-balance text-2xl font-semibold tracking-tight text-foreground")}>
                        {title}
                    </h1>
                    {meta}
                </div>
                {description && (
                    <p className={cn("max-w-2xl text-sm leading-relaxed text-foreground-muted")}>
                        {description}
                    </p>
                )}
            </div>

            {actions && (
                <div className={cn("flex shrink-0 flex-wrap items-center gap-2 sm:pt-0.5")}>
                    {actions}
                </div>
            )}
        </div>
    );
}
