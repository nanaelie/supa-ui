"use client";

import * as React from "react";
import { cn, cx } from "../lib/cn";
import { RADIUS_CLASS_MAP, useComponentDefaults } from "../theme/provider";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";

export type DropdownEntry =
    | {
          type?: "item";
          label: string;
          description?: string;
          icon?: React.ReactNode;
          onSelect?: () => void;
          danger?: boolean;
          disabled?: boolean;
      }
    | { type: "separator" }
    | { type: "label"; label: string };

export type DropdownSlot =
    | "root"
    | "menu"
    | "item"
    | "itemIcon"
    | "itemLabel"
    | "itemDescription"
    | "separator"
    | "groupLabel";

export type DropdownProps = {
    trigger: React.ReactNode;
    items: DropdownEntry[];
    align?: "start" | "center" | "end";
    radius?: SupaUIRadius;
    triggerLabel?: string;
    className?: string;
    menuClassName?: string;
    classNames?: SlotClassNames<DropdownSlot>;
    styles?: SlotStyles<DropdownSlot>;
};

const ALIGNMENTS: Record<NonNullable<DropdownProps["align"]>, string> = {
    start: "left-0 origin-top-left",
    center: "left-1/2 -translate-x-1/2 origin-top",
    end: "right-0 origin-top-right"
};

export default function Dropdown({
    trigger,
    items,
    align: alignProp,
    radius: radiusProp,
    triggerLabel = "Menu",
    className,
    menuClassName,
    classNames,
    styles
}: DropdownProps) {
    const ctx = useComponentDefaults("dropdown");
    const align = alignProp ?? ctx.defaults.align ?? "end";
    const radius = radiusProp ?? ctx.defaults.radius;

    const [open, setOpen] = React.useState(false);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const menuRef = React.useRef<HTMLDivElement>(null);
    const triggerRef = React.useRef<HTMLElement | null>(null);
    const menuId = React.useId();

    const closeAndFocusTrigger = React.useCallback(() => {
        setOpen(false);
        triggerRef.current?.focus();
    }, []);

    React.useEffect(() => {
        if (!open) return;

        const onPointerDown = (event: PointerEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.stopPropagation();
                closeAndFocusTrigger();
            } else if (event.key === "Tab") {
                setOpen(false);
            }
        };

        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);

        const frame = window.requestAnimationFrame(() => {
            menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]:not([disabled])')?.focus();
        });

        return () => {
            window.cancelAnimationFrame(frame);
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open, closeAndFocusTrigger]);

    const onMenuKeyDown = (event: React.KeyboardEvent) => {
        const nodes = Array.from(
            menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([disabled])') ?? []
        );
        if (nodes.length === 0) return;

        const index = nodes.indexOf(document.activeElement as HTMLElement);
        if (event.key === "ArrowDown") {
            nodes[(index + 1) % nodes.length]?.focus();
        } else if (event.key === "ArrowUp") {
            nodes[(index - 1 + nodes.length) % nodes.length]?.focus();
        } else if (event.key === "Home") {
            nodes[0]?.focus();
        } else if (event.key === "End") {
            nodes[nodes.length - 1]?.focus();
        } else {
            return;
        }
        event.preventDefault();
    };

    const setTriggerNode = (node: HTMLElement | null) => {
        triggerRef.current = node;
    };

    const triggerElement = React.isValidElement(trigger)
        ? (() => {
              const element = trigger as React.ReactElement<
                  React.ButtonHTMLAttributes<HTMLButtonElement> & { ref?: React.Ref<HTMLElement> }
              >;
              const originalRef = element.props.ref;
              return React.cloneElement(element, {
                  ref: (node: HTMLElement | null) => {
                      setTriggerNode(node);
                      if (typeof originalRef === "function") originalRef(node);
                      else if (originalRef && "current" in originalRef) {
                          (originalRef as React.MutableRefObject<HTMLElement | null>).current = node;
                      }
                  },
                  "aria-label": element.props["aria-label"] ?? triggerLabel,
                  "aria-haspopup": "menu",
                  "aria-expanded": open,
                  "aria-controls": open ? menuId : undefined,
                  onClick: (event) => {
                      element.props.onClick?.(event);
                      setOpen((value) => !value);
                  }
              });
          })()
        : (
              <button
                  ref={setTriggerNode}
                  type="button"
                  aria-label={triggerLabel}
                  aria-haspopup="menu"
                  aria-expanded={open}
                  aria-controls={open ? menuId : undefined}
                  onClick={() => setOpen((value) => !value)}
                  className={cn(
                      "inline-flex cursor-pointer items-center rounded-[var(--sui-radius-md)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  )}
              >
                  {trigger}
              </button>
          );

    return (
        <div
            ref={rootRef}
            data-supa-ui="dropdown"
            style={styles?.root}
            className={cx(
                cn("relative inline-flex"),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
        >
            {triggerElement}

            {open && (
                <div
                    ref={menuRef}
                    id={menuId}
                    role="menu"
                    onKeyDown={onMenuKeyDown}
                    data-supa-ui="dropdown-menu"
                    data-sui-motion="pop"
                    style={styles?.menu}
                    className={cx(
                        cn(
                            "absolute top-full z-50 mt-1.5 min-w-48 border border-border bg-popover p-1 text-sm text-foreground shadow-[var(--sui-shadow-popover)]",
                            radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-lg)]",
                            ALIGNMENTS[align]
                        ),
                        cx(classNames?.menu ?? "", menuClassName)
                    )}
                >
                    {items.map((entry, index) => {
                        if (entry.type === "separator") {
                            return (
                                <div
                                    key={`sep-${index}`}
                                    role="separator"
                                    style={styles?.separator}
                                    className={cx(cn("my-1 h-px bg-border"), classNames?.separator)}
                                />
                            );
                        }
                        if (entry.type === "label") {
                            return (
                                <div
                                    key={`label-${index}`}
                                    style={styles?.groupLabel}
                                    className={cx(cn("px-2.5 py-1.5 text-xs font-medium text-foreground-muted"), classNames?.groupLabel)}
                                >
                                    {entry.label}
                                </div>
                            );
                        }
                        return (
                            <button
                                key={`${entry.label}-${index}`}
                                role="menuitem"
                                type="button"
                                disabled={entry.disabled}
                                onClick={() => {
                                    entry.onSelect?.();
                                    closeAndFocusTrigger();
                                }}
                                style={styles?.item}
                                className={cx(
                                    cn(
                                        "flex w-full cursor-pointer items-start gap-2.5 rounded-[var(--sui-radius-sm)] px-2.5 py-1.5 text-left outline-none transition-colors duration-100 hover:bg-accent focus:bg-accent disabled:pointer-events-none disabled:opacity-50 [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0",
                                        entry.danger ? "text-destructive hover:bg-destructive/10 focus:bg-destructive/10" : "text-foreground"
                                    ),
                                    classNames?.item
                                )}
                            >
                                {entry.icon && (
                                    <span style={styles?.itemIcon} className={cx(cn("inline-flex shrink-0"), classNames?.itemIcon)}>
                                        {entry.icon}
                                    </span>
                                )}
                                <span className={cn("flex min-w-0 flex-1 flex-col")}>
                                    <span style={styles?.itemLabel} className={cx(cn("truncate leading-5"), classNames?.itemLabel)}>
                                        {entry.label}
                                    </span>
                                    {entry.description && (
                                        <span
                                            style={styles?.itemDescription}
                                            className={cx(cn("text-xs text-foreground-muted"), classNames?.itemDescription)}
                                        >
                                            {entry.description}
                                        </span>
                                    )}
                                </span>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
