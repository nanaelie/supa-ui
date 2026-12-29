"use client";

import { forwardRef, type SVGProps } from "react";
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
      size = 24,
      color = "currentColor",
      strokeWidth = 1.5,
      className,
      ...props
    },
    ref
  ) => {
    const path = icons[name];

    if (!path) {
      console.warn(`Icon "${name}" does not exist`);
      return null;
    }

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
        className={className}
        {...props}
      >
        <path d={path} />
      </svg>
    );
  }
);

Icon.displayName = "Icon";
