"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { RADIUS_CLASS_MAP, useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";

export type TabItem = {
    value: string;
    label: string;
    icon?: React.ReactNode;
    content?: React.ReactNode;
    disabled?: boolean;
};

export type TabsSlot = "root" | "list" | "tab" | "panel";

export type TabsProps = {
    items: TabItem[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    variant?: "underline" | "segmented";
    size?: "sm" | "md";
    radius?: SupaUIRadius;
    fullWidth?: boolean;
    className?: string;
    style?: React.CSSProperties;
    classNames?: SlotClassNames<TabsSlot>;
    styles?: SlotStyles<TabsSlot>;
};

export default function Tabs({
    items,
    value,
    defaultValue,
    onChange,
    variant: variantProp,
    size: sizeProp,
    radius: radiusProp,
    fullWidth = false,
    className,
    style,
    classNames,
    styles
}: TabsProps) {
    const ctx = useComponentDefaults("tabs");
    const variant = variantProp ?? ctx.defaults.variant ?? "underline";
    const size = sizeProp ?? ctx.defaults.size ?? "md";
    const radius = radiusProp ?? ctx.defaults.radius;

    const [inner, setInner] = React.useState(defaultValue ?? items[0]?.value);
    const current = value ?? inner;
    const baseId = React.useId();

    const select = (next: string) => {
        if (value === undefined) setInner(next);
        onChange?.(next);
    };

    const onKeyDown = (event: React.KeyboardEvent) => {
        const enabled = items.filter((item) => !item.disabled);
        if (enabled.length === 0) return;

        const index = enabled.findIndex((item) => item.value === current);
        let next = index;

        if (event.key === "ArrowRight") next = (index + 1) % enabled.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + enabled.length) % enabled.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = enabled.length - 1;
        else return;

        event.preventDefault();
        select(enabled[next].value);
        document.getElementById(`${baseId}-tab-${enabled[next].value}`)?.focus();
    };

    const active = items.find((item) => item.value === current);
    const isSegmented = variant === "segmented";

    return (
        <div
            data-supa-ui="tabs"
            style={{ ...styles?.root, ...style }}
            className={cx(
                cn("flex w-full flex-col gap-4"),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
        >
            <div
                role="tablist"
                aria-orientation="horizontal"
                onKeyDown={onKeyDown}
                style={styles?.list}
                className={cx(
                    cn(
                        "flex items-center overflow-x-auto",
                        isSegmented
                            ? [
                                  "w-fit max-w-full gap-1 bg-muted p-1",
                                  radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-lg)]"
                              ]
                            : "gap-1 border-b border-border",
                        fullWidth && "w-full"
                    ),
                    classNames?.list
                )}
            >
                {items.map((item) => {
                    const selected = item.value === current;
                    return (
                        <button
                            key={item.value}
                            id={`${baseId}-tab-${item.value}`}
                            role="tab"
                            type="button"
                            aria-selected={selected}
                            aria-controls={`${baseId}-panel-${item.value}`}
                            tabIndex={selected ? 0 : -1}
                            disabled={item.disabled}
                            onClick={() => select(item.value)}
                            style={styles?.tab}
                            className={cx(
                                cn(
                                    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,color,border-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
                                    fullWidth && "flex-1",
                                    size === "sm" ? "h-8 px-2.5 text-xs" : "h-9 px-3 text-sm",
                                    isSegmented
                                        ? [
                                              radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-md)]",
                                              selected
                                                  ? "bg-card text-foreground shadow-xs"
                                                  : "text-foreground-muted hover:text-foreground"
                                          ]
                                        : [
                                              "-mb-px border-b-2",
                                              selected
                                                  ? "border-primary text-foreground"
                                                  : "border-transparent text-foreground-muted hover:border-border-strong hover:text-foreground"
                                          ]
                                ),
                                classNames?.tab
                            )}
                        >
                            {item.icon}
                            {item.label}
                        </button>
                    );
                })}
            </div>

            {active?.content !== undefined && (
                <div
                    role="tabpanel"
                    id={`${baseId}-panel-${active.value}`}
                    aria-labelledby={`${baseId}-tab-${active.value}`}
                    tabIndex={0}
                    style={styles?.panel}
                    className={cx(
                        cn("outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"),
                        classNames?.panel
                    )}
                >
                    {active.content}
                </div>
            )}
        </div>
    );
}
