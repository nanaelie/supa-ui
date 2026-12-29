"use client";

import * as React from "react";
import Container from "./container";
import { cn, cx } from "../lib/cn";
import type { SlotClassNames, SlotStyles } from "../theme/types";

export type FooterColumn = {
    title: string;
    content: React.ReactNode;
};

export type FooterSlot =
    | "root"
    | "container"
    | "grid"
    | "brand"
    | "column"
    | "columnTitle"
    | "columnContent"
    | "bottom"
    | "bottomRight";

export type FooterProps = {
    brand?: React.ReactNode;
    columns?: FooterColumn[];
    bottom?: React.ReactNode;
    bottomRight?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
    classNames?: SlotClassNames<FooterSlot>;
    styles?: SlotStyles<FooterSlot>;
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
    className,
    style,
    classNames,
    styles
}: FooterProps) {
    const columnCount = Math.min(5, Math.max(1, (brand ? 1 : 0) + columns.length));

    return (
        <footer
            data-supa-ui="footer"
            style={{ ...styles?.root, ...style }}
            className={cx(
                cn("mt-auto border-t border-border bg-background text-sm text-foreground-muted"),
                cx(classNames?.root ?? "", className)
            )}
        >
            <Container style={styles?.container} className={cx(cn("py-10"), classNames?.container)}>
                {(brand || columns.length > 0) && (
                    <div
                        style={styles?.grid}
                        className={cx(cn("grid grid-cols-1 gap-8 sm:grid-cols-2", GRID_COLUMNS[columnCount]), classNames?.grid)}
                    >
                        {brand && (
                            <div style={styles?.brand} className={cx(cn("flex flex-col gap-3 text-foreground"), classNames?.brand)}>
                                {brand}
                            </div>
                        )}

                        {columns.map((column) => (
                            <div key={column.title} style={styles?.column} className={cx(cn("flex flex-col gap-3"), classNames?.column)}>
                                <h4
                                    style={styles?.columnTitle}
                                    className={cx(cn("text-sm font-semibold text-foreground"), classNames?.columnTitle)}
                                >
                                    {column.title}
                                </h4>
                                <div
                                    style={styles?.columnContent}
                                    className={cx(
                                        cn("flex flex-col gap-2 [&_a]:transition-colors [&_a:hover]:text-foreground"),
                                        classNames?.columnContent
                                    )}
                                >
                                    {column.content}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {(bottom || bottomRight) && (
                    <div
                        style={styles?.bottom}
                        className={cx(
                            cn(
                                "flex flex-col items-center justify-between gap-3 text-xs sm:flex-row",
                                (brand || columns.length > 0) && "mt-10 border-t border-border pt-6"
                            ),
                            classNames?.bottom
                        )}
                    >
                        <div>{bottom}</div>
                        {bottomRight && (
                            <div style={styles?.bottomRight} className={cx(cn("flex items-center gap-4"), classNames?.bottomRight)}>
                                {bottomRight}
                            </div>
                        )}
                    </div>
                )}
            </Container>
        </footer>
    );
}
