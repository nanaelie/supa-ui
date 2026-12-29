"use client";

import * as React from "react";
import { Icon } from "../icons/Icon";
import { cn, cx } from "../lib/cn";
import OtpInput from "../ui/otp-input";
import AuthForm from "./AuthForm";
import type { AuthFieldConfig, VerifyOtpFormProps } from "./types";

export default function VerifyOtpForm<TResponse = unknown>({
    identifier,
    identifierFieldName = "email",
    codeFieldName = "code",
    codeLabel = "Verification code",
    codeLength = 6,
    otpMode = "numeric",
    otpMask = false,
    otpGroupSize = 3,
    otpSeparator,
    otpSize = "md",
    otpVariant = "default",
    resendLabel = "Resend code",
    onResend,
    backToLoginHref,
    backToLoginLabel = "Back to sign in",
    onBackToLogin,
    title = "Verify your code",
    description = "Enter the verification code we sent to you.",
    submitLabel = "Verify code",
    successMessage = "Code verified.",
    extraPayload,
    radius,
    classNames,
    styles,
    ...rest
}: VerifyOtpFormProps<TResponse>) {
    const [resending, setResending] = React.useState(false);

    const fields = React.useMemo<AuthFieldConfig[]>(
        () => [
            {
                name: codeFieldName,
                label: codeLabel,
                type: "text",
                required: true,
                minLength: codeLength,
                maxLength: codeLength,
                render: ({ value, error, disabled, onChange }) => (
                    <OtpInput
                        name={codeFieldName}
                        label={codeLabel}
                        length={codeLength}
                        mode={otpMode}
                        mask={otpMask}
                        groupSize={otpGroupSize}
                        separator={otpSeparator}
                        size={otpSize}
                        variant={otpVariant}
                        radius={radius}
                        disabled={disabled}
                        error={error}
                        value={typeof value === "string" ? value : ""}
                        onChange={(next) => onChange(next)}
                        classNames={{ label: cn("text-center") }}
                    />
                )
            }
        ],
        [codeFieldName, codeLabel, codeLength, otpMode, otpMask, otpGroupSize, otpSeparator, otpSize, otpVariant, radius]
    );

    const mergedExtraPayload = React.useMemo(() => {
        if (!identifier && !extraPayload) return undefined;
        return {
            ...(identifier ? { [identifierFieldName]: identifier } : {}),
            ...(extraPayload ?? {})
        };
    }, [identifier, identifierFieldName, extraPayload]);

    const handleResend = async () => {
        if (!onResend || resending) return;
        setResending(true);
        try {
            await onResend();
        } finally {
            setResending(false);
        }
    };

    const hasFooterLinks = Boolean(onResend || backToLoginHref || onBackToLogin);

    return (
        <AuthForm<TResponse>
            {...rest}
            fields={fields}
            extraPayload={mergedExtraPayload}
            radius={radius}
            title={title}
            description={description}
            submitLabel={submitLabel}
            successMessage={successMessage}
            classNames={classNames}
            styles={styles}
            afterSubmit={
                hasFooterLinks ? (
                    <div className={cn("flex flex-wrap items-center justify-between gap-2 text-sm")}>
                        {onResend ? (
                            <button
                                type="button"
                                disabled={resending}
                                onClick={handleResend}
                                style={styles?.link}
                                className={cx(
                                    cn("cursor-pointer font-medium text-primary-text hover:underline disabled:opacity-50"),
                                    classNames?.link
                                )}
                            >
                                {resending ? "Sending..." : resendLabel}
                            </button>
                        ) : (
                            <span />
                        )}

                        {backToLoginHref ? (
                            <a
                                href={backToLoginHref}
                                style={styles?.link}
                                className={cx(
                                    cn("inline-flex items-center gap-1.5 font-medium text-foreground-muted hover:text-foreground hover:underline"),
                                    classNames?.link
                                )}
                            >
                                <Icon name="arrow-left" size={14} />
                                {backToLoginLabel}
                            </a>
                        ) : onBackToLogin ? (
                            <button
                                type="button"
                                onClick={onBackToLogin}
                                style={styles?.link}
                                className={cx(
                                    cn("inline-flex cursor-pointer items-center gap-1.5 font-medium text-foreground-muted hover:text-foreground hover:underline"),
                                    classNames?.link
                                )}
                            >
                                <Icon name="arrow-left" size={14} />
                                {backToLoginLabel}
                            </button>
                        ) : null}
                    </div>
                ) : undefined
            }
        />
    );
}
