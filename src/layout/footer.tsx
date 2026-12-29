import * as React from "react";
import Container from "./container";
import { cn, cx } from "../lib/cn";

export type FooterColumn = {
    title: string;
    content: React.ReactNode;
};

export type FooterProps = {
    brand?: React.ReactNode;
    columns?: FooterColumn[];
    bottom?: React.ReactNode;
    bottomRight?: React.ReactNode;
    className?: string;
};

const GRID_COLUMNS: Record<number, string> = {
    1: "md:grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
    5: "md:grid-cols-5"
};

export default function Footer({
    brand,
    columns = [],
    bottom,
    bottomRight,
    className
}: FooterProps) {
    const columnCount = Math.min(5, Math.max(1, (brand ? 1 : 0) + columns.length));

    return (
        <footer
            data-supa-ui="footer"
            className={cx(
                cn("mt-auto border-t border-border bg-background text-sm text-foreground-muted"),
                className
            )}
        >
            <Container className={cn("py-10")}>
                {(brand || columns.length > 0) && (
                    <div className={cn("grid grid-cols-1 gap-8 sm:grid-cols-2", GRID_COLUMNS[columnCount])}>
                        {brand && <div className={cn("flex flex-col gap-3 text-foreground")}>{brand}</div>}

                        {columns.map((column) => (
                            <div key={column.title} className={cn("flex flex-col gap-3")}>
                                <h4 className={cn("text-sm font-semibold text-foreground")}>{column.title}</h4>
                                <div className={cn("flex flex-col gap-2 [&_a]:transition-colors [&_a:hover]:text-foreground")}>
                                    {column.content}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {(bottom || bottomRight) && (
                    <div
                        className={cn(
                            "flex flex-col items-center justify-between gap-3 text-xs sm:flex-row",
                            (brand || columns.length > 0) && "mt-10 border-t border-border pt-6"
                        )}
                    >
                        <div>{bottom}</div>
                        {bottomRight && <div className={cn("flex items-center gap-4")}>{bottomRight}</div>}
                    </div>
                )}
            </Container>
        </footer>
    );
}
