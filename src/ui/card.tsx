import * as React from "react";
import { cn, cx } from "../lib/cn";

type DivProps = React.HTMLAttributes<HTMLDivElement>;

export type CardHeaderProps = {
    bordered?: boolean;
} & DivProps;

export function CardHeader({ bordered = true, className, ...props }: CardHeaderProps) {
    return (
        <div
            className={cx(
                cn("flex flex-col gap-1 px-5 py-4", bordered && "border-b border-border"),
                className
            )}
            {...props}
            data-supa-ui="card-header"
        />
    );
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h3
            className={cx(cn("text-sm font-semibold tracking-tight text-card-foreground"), className)}
            {...props}
            data-supa-ui="card-title"
        />
    );
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
    return (
        <p
            className={cx(cn("text-sm leading-relaxed text-foreground-muted"), className)}
            {...props}
            data-supa-ui="card-description"
        />
    );
}

export function CardContent({ className, ...props }: DivProps) {
    return (
        <div
            className={cx(cn("px-5 py-4"), className)}
            {...props}
            data-supa-ui="card-content"
        />
    );
}

export function CardFooter({ className, ...props }: DivProps) {
    return (
        <div
            className={cx(
                cn("flex flex-wrap items-center gap-2 border-t border-border px-5 py-3"),
                className
            )}
            {...props}
            data-supa-ui="card-footer"
        />
    );
}

export type CardProps = {
    interactive?: boolean;
} & DivProps;

const Card = React.forwardRef<HTMLDivElement, CardProps>(function Card(
    { interactive = false, className, ...props },
    ref
) {
    return (
        <div
            ref={ref}
            className={cx(
                cn(
                    "overflow-hidden rounded-lg border border-border bg-card text-card-foreground",
                    interactive &&
                        "cursor-pointer transition-[border-color,background-color,transform] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                ),
                className
            )}
            {...props}
            data-supa-ui="card"
        />
    );
});

export default Card;
