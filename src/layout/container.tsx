import * as React from "react";
import { cn, cx } from "../lib/cn";

export type ContainerProps = {
    size?: "sm" | "md" | "lg" | "xl" | "full";
} & React.HTMLAttributes<HTMLDivElement>;

const SIZES: Record<NonNullable<ContainerProps["size"]>, string> = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-6xl",
    xl: "max-w-7xl",
    full: "max-w-none"
};

export default function Container({ size = "xl", className, ...props }: ContainerProps) {
    return (
        <div
            className={cx(cn("mx-auto w-full px-4 sm:px-6 lg:px-8", SIZES[size]), className)}
            {...props}
            data-supa-ui="container"
        />
    );
}
