import { cn, cx } from "../lib/cn";
import Spinner, { type SpinnerProps } from "../ui/spinner";

export type LoadingStateProps = {
    label?: string;
    size?: SpinnerProps["size"];
    inline?: boolean;
    className?: string;
};

export default function LoadingState({
    label = "Loading...",
    size = "lg",
    inline = false,
    className
}: LoadingStateProps) {
    return (
        <div
            data-supa-ui="loading-state"
            role="status"
            aria-live="polite"
            className={cx(
                cn(
                    "flex items-center justify-center text-sm text-foreground-muted",
                    inline ? "inline-flex flex-row gap-2 py-0" : "w-full flex-col gap-3 py-14"
                ),
                className
            )}
        >
            <Spinner size={size} variant="primary" label={label} />
            <span>{label}</span>
        </div>
    );
}
