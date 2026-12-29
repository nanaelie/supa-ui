"use client";

import * as React from "react";
import { Icon } from "../icons/Icon";
import { cn, cx } from "../lib/cn";
import { RADIUS_CLASS_MAP, useComponentDefaults } from "../theme/provider";
import Button from "../ui/button";
import Checkbox from "../ui/checkbox";
import Input from "../ui/input";
import type { AuthError, AuthFieldConfig, AuthFieldErrors, AuthFormProps, AuthFormValues } from "./types";
import { DEFAULT_AUTH_MESSAGES, executeSafeRedirect, resolveRedirectUrl, submitAuthRequest } from "./utils";

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

function buildInitialValues(fields: AuthFieldConfig[]): AuthFormValues {
    const initial: AuthFormValues = {};
    for (const field of fields) {
        if (field.defaultValue !== undefined) {
            initial[field.name] = field.defaultValue;
        } else {
            initial[field.name] = field.type === "checkbox" ? false : "";
        }
    }
    return initial;
}

export default function AuthForm<TResponse = unknown>({
    fields,
    extraFields,
    endpoint,
    method = "POST",
    responseType: responseTypeProp,
    headers,
    credentials: credentialsProp,
    redirectTo,
    allowExternalRedirect = false,
    onRedirect,
    buildPayload,
    extraPayload,
    onSubmit,
    extractError,
    onSuccess,
    onError,
    successMessage,
    messages: messagesProp,
    title,
    description,
    submitLabel = "Continue",
    loadingLabel,
    header,
    footer,
    socialProviders,
    dividerLabel = "or",
    variant: variantProp,
    radius: radiusProp,
    showPasswordToggle: showPasswordToggleProp,
    disabled = false,
    resetOnSuccess = false,
    beforeSubmit,
    afterSubmit,
    className,
    style,
    classNames,
    styles
}: AuthFormProps<TResponse>) {
    const ctx = useComponentDefaults("auth");
    const variant = variantProp ?? ctx.defaults.variant ?? "card";
    const radius = radiusProp ?? ctx.defaults.radius;
    const responseType = responseTypeProp ?? ctx.defaults.responseType ?? "json";
    const credentials = credentialsProp ?? ctx.defaults.credentials ?? "same-origin";
    const showPasswordToggle = showPasswordToggleProp ?? ctx.defaults.showPasswordToggle ?? true;

    const messages = React.useMemo(
        () => ({ ...DEFAULT_AUTH_MESSAGES, ...messagesProp }),
        [messagesProp]
    );

    const allFields = React.useMemo(
        () => (extraFields?.length ? [...fields, ...extraFields] : fields),
        [fields, extraFields]
    );

    const [values, setValues] = React.useState<AuthFormValues>(() => buildInitialValues(allFields));
    const [fieldErrors, setFieldErrors] = React.useState<AuthFieldErrors>({});
    const [formError, setFormError] = React.useState<string | null>(null);
    const [formSuccess, setFormSuccess] = React.useState<string | null>(null);
    const [submitting, setSubmitting] = React.useState(false);
    const [visiblePasswords, setVisiblePasswords] = React.useState<Record<string, boolean>>({});
    const abortRef = React.useRef<AbortController | null>(null);

    React.useEffect(() => {
        return () => {
            abortRef.current?.abort();
        };
    }, []);

    const setValue = (name: string, nextValue: string | boolean) => {
        setValues((prev) => ({ ...prev, [name]: nextValue }));
        setFieldErrors((prev) => {
            if (!prev[name]) return prev;
            const copy = { ...prev };
            delete copy[name];
            return copy;
        });
        if (formError) setFormError(null);
    };

    const validateAll = (): AuthFieldErrors => {
        const errors: AuthFieldErrors = {};
        for (const field of allFields) {
            const raw = values[field.name];
            if (field.type === "checkbox") {
                if (field.required && raw !== true) {
                    errors[field.name] = messages.required;
                }
            } else {
                const text = typeof raw === "string" ? raw : "";
                if (field.required && !text.trim()) {
                    errors[field.name] = messages.required;
                } else if (field.type === "email" && text.trim() && !EMAIL_PATTERN.test(text.trim())) {
                    errors[field.name] = messages.invalidEmail;
                } else if (field.minLength && text.length > 0 && text.length < field.minLength) {
                    errors[field.name] = messages.minLength.replace("{min}", String(field.minLength));
                }
            }

            if (!errors[field.name] && field.validate) {
                const customError = field.validate(raw, values);
                if (customError) {
                    errors[field.name] = customError;
                }
            }
        }
        return errors;
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (disabled || submitting) return;

        setFormError(null);
        setFormSuccess(null);

        const validationErrors = validateAll();
        if (Object.keys(validationErrors).length > 0) {
            setFieldErrors(validationErrors);
            const authError: AuthError = {
                message: Object.values(validationErrors)[0],
                fieldErrors: validationErrors
            };
            onError?.(authError);
            return;
        }

        setFieldErrors({});
        const defaultPayload: Record<string, unknown> = { ...values, ...(extraPayload ?? {}) };
        const payload = buildPayload ? buildPayload(values) : defaultPayload;

        // If buildPayload returns a plain object and extraPayload was supplied, merge extraPayload safely unless buildPayload replaced it intentionally.
        setSubmitting(true);
        abortRef.current?.abort();
        const controller = new AbortController();
        abortRef.current = controller;

        try {
            let data: TResponse;
            let response: Response | undefined;

            if (onSubmit) {
                data = await onSubmit(values, payload);
            } else {
                if (!endpoint) {
                    throw new Error("Missing endpoint or onSubmit handler.");
                }
                const result = await submitAuthRequest<TResponse>({
                    endpoint,
                    method,
                    responseType,
                    headers,
                    credentials,
                    body: payload,
                    signal: controller.signal,
                    extractError,
                    messages
                });
                data = result.data;
                response = result.response;
            }

            const resolvedSuccess =
                typeof successMessage === "function" ? successMessage(data) : successMessage;
            if (resolvedSuccess) {
                setFormSuccess(resolvedSuccess);
            }

            if (resetOnSuccess) {
                setValues(buildInitialValues(allFields));
            }

            onSuccess?.(data, response);

            const targetUrl = resolveRedirectUrl(redirectTo, data, values);
            if (targetUrl) {
                const redirected = executeSafeRedirect(targetUrl, data, {
                    allowExternal: allowExternalRedirect,
                    onRedirect
                });
                if (!redirected) {
                    const redirectErr: AuthError = { message: messages.invalidRedirect };
                    setFormError(redirectErr.message);
                    onError?.(redirectErr, response);
                }
            }
        } catch (err) {
            if (err instanceof DOMException && err.name === "AbortError") {
                return;
            }
            const candidate = err as AuthError & { __response?: Response };
            const authError: AuthError = {
                message: candidate?.message || messages.genericError,
                status: candidate?.status,
                fieldErrors: candidate?.fieldErrors,
                raw: candidate?.raw
            };
            if (authError.fieldErrors) {
                setFieldErrors(authError.fieldErrors);
            }
            setFormError(authError.message);
            onError?.(authError, candidate?.__response);
        } finally {
            setSubmitting(false);
        }
    };

    const hasHeader = Boolean(header || title || description);

    return (
        <div
            data-supa-ui="auth-form"
            data-variant={variant}
            style={{ ...styles?.root, ...style }}
            className={cx(
                cn(
                    "flex w-full max-w-md flex-col gap-5 text-foreground",
                    variant === "card" && [
                        "border border-border bg-card p-6 shadow-[var(--sui-shadow-card)]",
                        radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-xl)]"
                    ],
                    variant === "bordered" && [
                        "border border-border bg-transparent p-6",
                        radius ? RADIUS_CLASS_MAP[radius] : "rounded-[var(--sui-radius-xl)]"
                    ],
                    variant === "plain" && "bg-transparent p-0"
                ),
                cx(ctx.className ?? "", cx(classNames?.root ?? "", className))
            )}
        >
            {hasHeader && (
                <div
                    style={styles?.header}
                    className={cx(cn("flex flex-col gap-1.5"), classNames?.header)}
                >
                    {header}
                    {title && (
                        <h2
                            style={styles?.title}
                            className={cx(cn("text-xl font-semibold tracking-tight text-foreground"), classNames?.title)}
                        >
                            {title}
                        </h2>
                    )}
                    {description && (
                        <p
                            style={styles?.description}
                            className={cx(cn("text-sm leading-relaxed text-foreground-muted"), classNames?.description)}
                        >
                            {description}
                        </p>
                    )}
                </div>
            )}

            {socialProviders && (
                <>
                    <div
                        style={styles?.social}
                        className={cx(cn("flex flex-col gap-2"), classNames?.social)}
                    >
                        {socialProviders}
                    </div>
                    <div
                        style={styles?.divider}
                        className={cx(cn("flex items-center gap-3 text-xs uppercase tracking-wide text-foreground-muted"), classNames?.divider)}
                    >
                        <span className={cn("h-px flex-1 bg-border")} />
                        <span>{dividerLabel}</span>
                        <span className={cn("h-px flex-1 bg-border")} />
                    </div>
                </>
            )}

            <form
                noValidate
                onSubmit={handleSubmit}
                style={styles?.form}
                className={cx(cn("flex flex-col gap-4"), classNames?.form)}
            >
                {formError && (
                    <div
                        role="alert"
                        style={styles?.error}
                        className={cx(
                            cn(
                                "flex items-start gap-2 rounded-[var(--sui-radius-md)] border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
                            ),
                            classNames?.error
                        )}
                    >
                        <Icon name="alert" size={16} className={cn("mt-0.5 shrink-0")} />
                        <span>{formError}</span>
                    </div>
                )}

                {formSuccess && (
                    <div
                        role="status"
                        style={styles?.success}
                        className={cx(
                            cn(
                                "flex items-start gap-2 rounded-[var(--sui-radius-md)] border border-primary/30 bg-primary/10 px-3 py-2.5 text-sm text-primary-text"
                            ),
                            classNames?.success
                        )}
                    >
                        <Icon name="check-circle" size={16} className={cn("mt-0.5 shrink-0")} />
                        <span>{formSuccess}</span>
                    </div>
                )}

                <div
                    style={styles?.fields}
                    className={cx(cn("flex flex-col gap-3.5"), classNames?.fields)}
                >
                    {allFields.map((field) => {
                        const fieldError = fieldErrors[field.name];
                        const isPassword = field.type === "password";
                        const isVisible = Boolean(visiblePasswords[field.name]);
                        const fieldDisabled = disabled || submitting || field.disabled;

                        if (field.render) {
                            return (
                                <div key={field.name} style={styles?.field} className={cx("", classNames?.field)}>
                                    {field.render({
                                        value: values[field.name],
                                        error: fieldError,
                                        disabled: Boolean(fieldDisabled),
                                        onChange: (nextVal) => setValue(field.name, nextVal)
                                    })}
                                </div>
                            );
                        }

                        if (field.type === "checkbox") {
                            return (
                                <div key={field.name} style={styles?.field} className={cx("", classNames?.field)}>
                                    <Checkbox
                                        name={field.name}
                                        label={field.label}
                                        description={field.description}
                                        checked={values[field.name] === true}
                                        onChange={(event) => setValue(field.name, event.target.checked)}
                                        error={fieldError}
                                        disabled={fieldDisabled}
                                    />
                                </div>
                            );
                        }

                        return (
                            <div key={field.name} style={styles?.field} className={cx(cn("relative"), classNames?.field)}>
                                <Input
                                    name={field.name}
                                    label={field.label}
                                    type={isPassword && isVisible ? "text" : field.type ?? "text"}
                                    placeholder={field.placeholder}
                                    autoComplete={field.autoComplete}
                                    inputMode={field.inputMode}
                                    required={field.required}
                                    minLength={field.minLength}
                                    maxLength={field.maxLength}
                                    pattern={field.pattern}
                                    icon={field.icon}
                                    hint={field.hint}
                                    error={fieldError}
                                    disabled={fieldDisabled}
                                    radius={radius}
                                    value={typeof values[field.name] === "string" ? (values[field.name] as string) : ""}
                                    onChange={(event) => setValue(field.name, event.target.value)}
                                    classNames={isPassword && showPasswordToggle ? { input: "pr-10" } : undefined}
                                    rightElement={
                                        isPassword && showPasswordToggle ? (
                                            <button
                                                type="button"
                                                tabIndex={-1}
                                                disabled={fieldDisabled}
                                                aria-label={isVisible ? messages.hidePassword : messages.showPassword}
                                                onClick={() =>
                                                    setVisiblePasswords((prev) => ({
                                                        ...prev,
                                                        [field.name]: !prev[field.name]
                                                    }))
                                                }
                                                className={cn(
                                                    "inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--sui-radius-sm)] text-foreground-muted transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                                                )}
                                            >
                                                <Icon name={isVisible ? "eye-off" : "eye"} size={16} />
                                            </button>
                                        ) : undefined
                                    }
                                />
                            </div>
                        );
                    })}
                </div>

                {beforeSubmit}

                <Button
                    type="submit"
                    loading={submitting}
                    disabled={disabled}
                    radius={radius}
                    style={styles?.submit}
                    className={cx(cn("w-full"), classNames?.submit)}
                >
                    {submitting && loadingLabel ? loadingLabel : submitLabel}
                </Button>

                {afterSubmit}
            </form>

            {footer && (
                <div
                    style={styles?.footer}
                    className={cx(cn("text-center text-sm text-foreground-muted"), classNames?.footer)}
                >
                    {footer}
                </div>
            )}
        </div>
    );
}
