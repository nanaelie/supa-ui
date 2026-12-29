"use client";

import * as React from "react";
import { Icon } from "../icons/Icon";
import { cn, cx } from "../lib/cn";
import AuthForm from "./AuthForm";
import type { AuthFieldConfig, SignupFormProps } from "./types";
import { DEFAULT_AUTH_MESSAGES } from "./utils";

export default function SignupForm<TResponse = unknown>({
    showNameField = true,
    nameLabel = "Full name",
    namePlaceholder = "Alex Morgan",
    emailLabel = "Email",
    emailPlaceholder = "name@example.com",
    passwordLabel = "Password",
    passwordPlaceholder = "Create a password",
    minPasswordLength = 8,
    showConfirmPassword = true,
    confirmPasswordLabel = "Confirm password",
    confirmPasswordPlaceholder = "Repeat your password",
    showTerms = false,
    termsLabel = "I agree to the terms and privacy policy",
    termsDescription,
    loginHref,
    loginText = "Already have an account?",
    loginLinkLabel = "Sign in",
    onLogin,
    title = "Create account",
    description = "Fill in your details to get started.",
    submitLabel = "Create account",
    messages,
    classNames,
    styles,
    ...rest
}: SignupFormProps<TResponse>) {
    const mismatchMsg = messages?.passwordMismatch ?? DEFAULT_AUTH_MESSAGES.passwordMismatch;

    const fields = React.useMemo<AuthFieldConfig[]>(() => {
        const list: AuthFieldConfig[] = [];

        if (showNameField) {
            list.push({
                name: "name",
                label: nameLabel,
                type: "text",
                placeholder: namePlaceholder,
                autoComplete: "name",
                required: true,
                icon: <Icon name="user" size={16} />
            });
        }

        list.push(
            {
                name: "email",
                label: emailLabel,
                type: "email",
                placeholder: emailPlaceholder,
                autoComplete: "email",
                required: true,
                icon: <Icon name="mail" size={16} />
            },
            {
                name: "password",
                label: passwordLabel,
                type: "password",
                placeholder: passwordPlaceholder,
                autoComplete: "new-password",
                required: true,
                minLength: minPasswordLength,
                icon: <Icon name="lock" size={16} />
            }
        );

        if (showConfirmPassword) {
            list.push({
                name: "confirmPassword",
                label: confirmPasswordLabel,
                type: "password",
                placeholder: confirmPasswordPlaceholder,
                autoComplete: "new-password",
                required: true,
                icon: <Icon name="lock" size={16} />,
                validate: (val, all) => (val !== all.password ? mismatchMsg : undefined)
            });
        }

        if (showTerms) {
            list.push({
                name: "acceptTerms",
                label: termsLabel,
                description: termsDescription,
                type: "checkbox",
                required: true
            });
        }

        return list;
    }, [
        showNameField,
        nameLabel,
        namePlaceholder,
        emailLabel,
        emailPlaceholder,
        passwordLabel,
        passwordPlaceholder,
        minPasswordLength,
        showConfirmPassword,
        confirmPasswordLabel,
        confirmPasswordPlaceholder,
        showTerms,
        termsLabel,
        termsDescription,
        mismatchMsg
    ]);

    const hasLoginRow = Boolean(loginHref || onLogin);

    return (
        <AuthForm<TResponse>
            {...rest}
            fields={fields}
            messages={messages}
            title={title}
            description={description}
            submitLabel={submitLabel}
            classNames={classNames}
            styles={styles}
            afterSubmit={
                hasLoginRow ? (
                    <p className={cn("text-center text-sm text-foreground-muted")}>
                        {loginText}{" "}
                        {loginHref ? (
                            <a
                                href={loginHref}
                                style={styles?.link}
                                className={cx(cn("font-medium text-primary-text hover:underline"), classNames?.link)}
                            >
                                {loginLinkLabel}
                            </a>
                        ) : (
                            <button
                                type="button"
                                onClick={onLogin}
                                style={styles?.link}
                                className={cx(
                                    cn("cursor-pointer font-medium text-primary-text hover:underline"),
                                    classNames?.link
                                )}
                            >
                                {loginLinkLabel}
                            </button>
                        )}
                    </p>
                ) : undefined
            }
        />
    );
}
