"use client";

import * as React from "react";
import { Icon } from "../icons/Icon";
import { cn, cx } from "../lib/cn";
import Checkbox from "../ui/checkbox";
import AuthForm from "./AuthForm";
import type { AuthFieldConfig, LoginFormProps } from "./types";

export default function LoginForm<TResponse = unknown>({
    identifierType = "email",
    identifierName = "email",
    identifierLabel = "Email",
    identifierPlaceholder = "name@example.com",
    passwordName = "password",
    passwordLabel = "Password",
    passwordPlaceholder = "Enter your password",
    showRememberMe = false,
    rememberMeLabel = "Remember me",
    rememberMeName = "rememberMe",
    forgotPasswordHref,
    forgotPasswordLabel = "Forgot password?",
    onForgotPassword,
    signupHref,
    signupText = "Don't have an account?",
    signupLinkLabel = "Sign up",
    onSignup,
    title = "Sign in",
    description = "Enter your credentials to access your account.",
    submitLabel = "Sign in",
    extraFields,
    classNames,
    styles,
    ...rest
}: LoginFormProps<TResponse>) {
    const [rememberMe, setRememberMe] = React.useState(false);

    const fields = React.useMemo<AuthFieldConfig[]>(
        () => [
            {
                name: identifierName,
                label: identifierLabel,
                type: identifierType,
                placeholder: identifierPlaceholder,
                autoComplete: identifierType === "email" ? "email" : "username",
                required: true,
                icon: <Icon name={identifierType === "email" ? "mail" : "user"} size={16} />
            },
            {
                name: passwordName,
                label: passwordLabel,
                type: "password",
                placeholder: passwordPlaceholder,
                autoComplete: "current-password",
                required: true,
                icon: <Icon name="lock" size={16} />
            }
        ],
        [identifierName, identifierLabel, identifierType, identifierPlaceholder, passwordName, passwordLabel, passwordPlaceholder]
    );

    const hasAuxRow = showRememberMe || Boolean(forgotPasswordHref || onForgotPassword);
    const hasSignupRow = Boolean(signupHref || onSignup);

    const wrappedBuildPayload = rest.buildPayload
        ? (values: Record<string, string | boolean>) =>
              rest.buildPayload?.(showRememberMe ? { ...values, [rememberMeName]: rememberMe } : values)
        : showRememberMe
          ? (values: Record<string, string | boolean>) => ({
                ...values,
                [rememberMeName]: rememberMe,
                ...(rest.extraPayload ?? {})
            })
          : undefined;

    return (
        <AuthForm<TResponse>
            {...rest}
            fields={fields}
            extraFields={extraFields}
            buildPayload={wrappedBuildPayload}
            title={title}
            description={description}
            submitLabel={submitLabel}
            classNames={classNames}
            styles={styles}
            beforeSubmit={
                hasAuxRow ? (
                    <div className={cn("flex flex-wrap items-center justify-between gap-2 text-sm")}>
                        {showRememberMe ? (
                            <Checkbox
                                name={rememberMeName}
                                label={rememberMeLabel}
                                checked={rememberMe}
                                onChange={(event) => setRememberMe(event.target.checked)}
                            />
                        ) : (
                            <span />
                        )}
                        {forgotPasswordHref ? (
                            <a
                                href={forgotPasswordHref}
                                style={styles?.link}
                                className={cx(
                                    cn("text-xs font-medium text-primary-text hover:underline"),
                                    classNames?.link
                                )}
                            >
                                {forgotPasswordLabel}
                            </a>
                        ) : onForgotPassword ? (
                            <button
                                type="button"
                                onClick={onForgotPassword}
                                style={styles?.link}
                                className={cx(
                                    cn("cursor-pointer text-xs font-medium text-primary-text hover:underline"),
                                    classNames?.link
                                )}
                            >
                                {forgotPasswordLabel}
                            </button>
                        ) : null}
                    </div>
                ) : undefined
            }
            afterSubmit={
                hasSignupRow ? (
                    <p className={cn("text-center text-sm text-foreground-muted")}>
                        {signupText}{" "}
                        {signupHref ? (
                            <a
                                href={signupHref}
                                style={styles?.link}
                                className={cx(cn("font-medium text-primary-text hover:underline"), classNames?.link)}
                            >
                                {signupLinkLabel}
                            </a>
                        ) : (
                            <button
                                type="button"
                                onClick={onSignup}
                                style={styles?.link}
                                className={cx(
                                    cn("cursor-pointer font-medium text-primary-text hover:underline"),
                                    classNames?.link
                                )}
                            >
                                {signupLinkLabel}
                            </button>
                        )}
                    </p>
                ) : undefined
            }
        />
    );
}
