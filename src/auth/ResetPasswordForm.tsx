"use client";

import * as React from "react";
import { Icon } from "../icons/Icon";
import { cn, cx } from "../lib/cn";
import AuthForm from "./AuthForm";
import type { AuthFieldConfig, ResetPasswordFormProps } from "./types";
import { DEFAULT_AUTH_MESSAGES } from "./utils";

export default function ResetPasswordForm<TResponse = unknown>({
    token,
    tokenFieldName = "token",
    passwordLabel = "New password",
    passwordPlaceholder = "Enter a new password",
    confirmPasswordLabel = "Confirm new password",
    confirmPasswordPlaceholder = "Repeat your new password",
    minPasswordLength = 8,
    backToLoginHref,
    backToLoginLabel = "Back to sign in",
    onBackToLogin,
    title = "Reset password",
    description = "Choose a strong new password for your account.",
    submitLabel = "Update password",
    successMessage = "Your password has been updated.",
    messages,
    extraPayload,
    classNames,
    styles,
    ...rest
}: ResetPasswordFormProps<TResponse>) {
    const mismatchMsg = messages?.passwordMismatch ?? DEFAULT_AUTH_MESSAGES.passwordMismatch;

    const fields = React.useMemo<AuthFieldConfig[]>(
        () => [
            {
                name: "password",
                label: passwordLabel,
                type: "password",
                placeholder: passwordPlaceholder,
                autoComplete: "new-password",
                required: true,
                minLength: minPasswordLength,
                icon: <Icon name="lock" size={16} />
            },
            {
                name: "confirmPassword",
                label: confirmPasswordLabel,
                type: "password",
                placeholder: confirmPasswordPlaceholder,
                autoComplete: "new-password",
                required: true,
                icon: <Icon name="lock" size={16} />,
                validate: (val, all) => (val !== all.password ? mismatchMsg : undefined)
            }
        ],
        [passwordLabel, passwordPlaceholder, confirmPasswordLabel, confirmPasswordPlaceholder, minPasswordLength, mismatchMsg]
    );

    const mergedExtraPayload = React.useMemo(() => {
        if (!token && !extraPayload) return undefined;
        return {
            ...(token ? { [tokenFieldName]: token } : {}),
            ...(extraPayload ?? {})
        };
    }, [token, tokenFieldName, extraPayload]);

    const hasBackLink = Boolean(backToLoginHref || onBackToLogin);

    return (
        <AuthForm<TResponse>
            {...rest}
            fields={fields}
            extraPayload={mergedExtraPayload}
            messages={messages}
            title={title}
            description={description}
            submitLabel={submitLabel}
            successMessage={successMessage}
            classNames={classNames}
            styles={styles}
            afterSubmit={
                hasBackLink ? (
                    <div className={cn("text-center text-sm")}>
                        {backToLoginHref ? (
                            <a
                                href={backToLoginHref}
                                style={styles?.link}
                                className={cx(
                                    cn("inline-flex items-center gap-1.5 font-medium text-primary-text hover:underline"),
                                    classNames?.link
                                )}
                            >
                                <Icon name="arrow-left" size={14} />
                                {backToLoginLabel}
                            </a>
                        ) : (
                            <button
                                type="button"
                                onClick={onBackToLogin}
                                style={styles?.link}
                                className={cx(
                                    cn("inline-flex cursor-pointer items-center gap-1.5 font-medium text-primary-text hover:underline"),
                                    classNames?.link
                                )}
                            >
                                <Icon name="arrow-left" size={14} />
                                {backToLoginLabel}
                            </button>
                        )}
                    </div>
                ) : undefined
            }
        />
    );
}
