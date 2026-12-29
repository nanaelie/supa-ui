"use client";

import * as React from "react";
import { Icon } from "../icons/Icon";
import { cn, cx } from "../lib/cn";
import AuthForm from "./AuthForm";
import type { AuthFieldConfig, ForgotPasswordFormProps } from "./types";

export default function ForgotPasswordForm<TResponse = unknown>({
    emailLabel = "Email",
    emailPlaceholder = "name@example.com",
    backToLoginHref,
    backToLoginLabel = "Back to sign in",
    onBackToLogin,
    title = "Forgot password",
    description = "Enter your email address and we'll send you a reset link.",
    submitLabel = "Send reset link",
    successMessage = "If an account exists for that email, a reset link has been sent.",
    classNames,
    styles,
    ...rest
}: ForgotPasswordFormProps<TResponse>) {
    const fields = React.useMemo<AuthFieldConfig[]>(
        () => [
            {
                name: "email",
                label: emailLabel,
                type: "email",
                placeholder: emailPlaceholder,
                autoComplete: "email",
                required: true,
                icon: <Icon name="mail" size={16} />
            }
        ],
        [emailLabel, emailPlaceholder]
    );

    const hasBackLink = Boolean(backToLoginHref || onBackToLogin);

    return (
        <AuthForm<TResponse>
            {...rest}
            fields={fields}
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
