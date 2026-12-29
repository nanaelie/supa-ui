"use client";

import { forwardRef, type SVGProps } from "react";
import { cn, cx } from "../lib/cn";
import { useComponentDefaults } from "../theme/provider";
import { icons } from "./icons";
import type { IconName } from "./types";

export interface IconProps extends SVGProps<SVGSVGElement> {
    name: IconName;
    size?: number | string;
    color?: string;
    strokeWidth?: number | string;
}

export const Icon = forwardRef<SVGSVGElement, IconProps>(
    (
        {
            name,
            size: sizeProp,
            color: colorProp,
            strokeWidth: strokeWidthProp,
            className,
            role,
            "aria-hidden": ariaHidden,
            ...props
        },
        ref
    ) => {
        const ctx = useComponentDefaults("icon");
        const size = sizeProp ?? ctx.defaults.size ?? 24;
        const color = colorProp ?? ctx.defaults.color ?? "currentColor";
        const strokeWidth = strokeWidthProp ?? ctx.defaults.strokeWidth ?? 1.5;

        const path = icons[name];

        if (!path) {
            if (process.env.NODE_ENV !== "production") {
                console.warn(`Icon "${name}" does not exist`);
            }
            return null;
        }

        const hasLabel = Boolean(props["aria-label"] || props["aria-labelledby"]);

        return (
            <svg
                data-supa-ui="icon"
                data-supa-ui-icon={name}
                ref={ref}
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="none"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                role={role ?? (hasLabel ? "img" : undefined)}
                aria-hidden={ariaHidden ?? (!hasLabel ? true : undefined)}
                className={cx(cn("block shrink-0"), cx(ctx.className ?? "", className))}
                {...props}
            >
                <path d={path} />
            </svg>
        );
    }
);

Icon.displayName = "Icon";
