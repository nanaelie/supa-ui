import type * as React from "react";
import type { SlotClassNames, SlotStyles, SupaUIRadius } from "../theme/types";

export type AuthResponseType = "json" | "text" | "empty" | "raw";
export type AuthMethod = "POST" | "PUT" | "PATCH";
export type AuthFormVariant = "card" | "bordered" | "plain";

export type AuthFieldErrors = Record<string, string>;
export type AuthFormValues = Record<string, string | boolean>;

export type AuthError = {
    message: string;
    status?: number;
    fieldErrors?: AuthFieldErrors;
    raw?: unknown;
};

export type AuthFieldConfig = {
    name: string;
    label: string;
    type?: "text" | "email" | "password" | "tel" | "url" | "number" | "checkbox";
    placeholder?: string;
    autoComplete?: string;
    inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
    required?: boolean;
    defaultValue?: string | boolean;
    disabled?: boolean;
    icon?: React.ReactNode;
    hint?: string;
    description?: string;
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    validate?: (value: string | boolean, values: AuthFormValues) => string | undefined;
    render?: (ctx: {
        value: string | boolean;
        error?: string;
        disabled: boolean;
        onChange: (value: string | boolean) => void;
    }) => React.ReactNode;
};

export type AuthMessages = {
    required: string;
    invalidEmail: string;
    minLength: string;
    passwordMismatch: string;
    networkError: string;
    genericError: string;
    genericSuccess: string;
    invalidRedirect: string;
    showPassword: string;
    hidePassword: string;
};

export type AuthFormSlot =
    | "root"
    | "header"
    | "title"
    | "description"
    | "social"
    | "divider"
    | "form"
    | "fields"
    | "field"
    | "error"
    | "success"
    | "submit"
    | "footer"
    | "link";

export type AuthRequestOptions<TResponse = unknown> = {
    endpoint: string;
    method?: AuthMethod;
    responseType?: AuthResponseType;
    headers?: HeadersInit;
    credentials?: RequestCredentials;
    body?: unknown;
    signal?: AbortSignal;
    extractError?: (payload: unknown, response: Response) => { message?: string; fieldErrors?: AuthFieldErrors };
    messages?: Partial<AuthMessages>;
    /** Used only for type inference of TResponse */
    _responseTypeRef?: TResponse;
};

export type AuthBaseProps<TResponse = unknown> = {
    /** API endpoint URL that receives the authentication payload. */
    endpoint?: string;
    /** HTTP method used for submission. Defaults to "POST". */
    method?: AuthMethod;
    /** Expected server response type. Defaults to "json". */
    responseType?: AuthResponseType;
    /** Additional request headers merged with defaults. */
    headers?: HeadersInit;
    /** Fetch credentials mode. Defaults to "same-origin". */
    credentials?: RequestCredentials;
    /** Redirect URL (or function computing it from server response). */
    redirectTo?: string | ((data: TResponse, values: AuthFormValues) => string | undefined | null);
    /** Allows redirecting to external http/https origins. Defaults to false (blocks open redirects). */
    allowExternalRedirect?: boolean;
    /** Custom redirect handler (e.g. Next.js router.push). */
    onRedirect?: (url: string, data: TResponse) => void;
    /** Transforms form values into a custom request payload (object or FormData). */
    buildPayload?: (values: AuthFormValues) => unknown;
    /** Extra static fields merged into the outgoing JSON payload. */
    extraPayload?: Record<string, unknown>;
    /** Custom submit handler overriding the default fetch request. */
    onSubmit?: (values: AuthFormValues, payload: unknown) => Promise<TResponse> | TResponse;
    /** Extracts error message and optional field-level errors from non-2xx responses. */
    extractError?: (payload: unknown, response: Response) => { message?: string; fieldErrors?: AuthFieldErrors };
    /** Called when the server returns a 2xx response. */
    onSuccess?: (data: TResponse, response?: Response) => void;
    /** Called when validation, network, or server submission fails. */
    onError?: (error: AuthError, response?: Response) => void;
    /** Custom success message shown inside the form after a 2xx response. */
    successMessage?: string | ((data: TResponse) => string | undefined);
    /** Additional fields appended to the form. */
    extraFields?: AuthFieldConfig[];
    /** Override built-in validation and feedback messages (i18n). */
    messages?: Partial<AuthMessages>;
    title?: string;
    description?: string;
    submitLabel?: string;
    loadingLabel?: string;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    socialProviders?: React.ReactNode;
    dividerLabel?: string;
    variant?: AuthFormVariant;
    radius?: SupaUIRadius;
    showPasswordToggle?: boolean;
    disabled?: boolean;
    resetOnSuccess?: boolean;
    className?: string;
    style?: React.CSSProperties;
    classNames?: SlotClassNames<AuthFormSlot>;
    styles?: SlotStyles<AuthFormSlot>;
};

export type AuthFormProps<TResponse = unknown> = AuthBaseProps<TResponse> & {
    fields: AuthFieldConfig[];
    /** Content rendered between the fields and the submit button (e.g. "Forgot password?" row). */
    beforeSubmit?: React.ReactNode;
    /** Extra content rendered after the submit button (e.g. sign up link). */
    afterSubmit?: React.ReactNode;
};

export type LoginFormProps<TResponse = unknown> = AuthBaseProps<TResponse> & {
    /** Identifier field type. Defaults to "email". */
    identifierType?: "email" | "text";
    identifierName?: string;
    identifierLabel?: string;
    identifierPlaceholder?: string;
    passwordName?: string;
    passwordLabel?: string;
    passwordPlaceholder?: string;
    showRememberMe?: boolean;
    rememberMeLabel?: string;
    rememberMeName?: string;
    forgotPasswordHref?: string;
    forgotPasswordLabel?: string;
    onForgotPassword?: () => void;
    signupHref?: string;
    signupText?: string;
    signupLinkLabel?: string;
    onSignup?: () => void;
};

export type SignupFormProps<TResponse = unknown> = AuthBaseProps<TResponse> & {
    showNameField?: boolean;
    nameLabel?: string;
    namePlaceholder?: string;
    emailLabel?: string;
    emailPlaceholder?: string;
    passwordLabel?: string;
    passwordPlaceholder?: string;
    minPasswordLength?: number;
    showConfirmPassword?: boolean;
    confirmPasswordLabel?: string;
    confirmPasswordPlaceholder?: string;
    showTerms?: boolean;
    termsLabel?: string;
    termsDescription?: string;
    loginHref?: string;
    loginText?: string;
    loginLinkLabel?: string;
    onLogin?: () => void;
};

export type ForgotPasswordFormProps<TResponse = unknown> = AuthBaseProps<TResponse> & {
    emailLabel?: string;
    emailPlaceholder?: string;
    backToLoginHref?: string;
    backToLoginLabel?: string;
    onBackToLogin?: () => void;
};

export type ResetPasswordFormProps<TResponse = unknown> = AuthBaseProps<TResponse> & {
    /** Reset token merged into the outgoing payload when provided. */
    token?: string;
    tokenFieldName?: string;
    passwordLabel?: string;
    passwordPlaceholder?: string;
    confirmPasswordLabel?: string;
    confirmPasswordPlaceholder?: string;
    minPasswordLength?: number;
    backToLoginHref?: string;
    backToLoginLabel?: string;
    onBackToLogin?: () => void;
};

export type VerifyOtpFormProps<TResponse = unknown> = AuthBaseProps<TResponse> & {
    /** Optional email/identifier sent alongside the OTP code in the payload. */
    identifier?: string;
    identifierFieldName?: string;
    codeFieldName?: string;
    codeLabel?: string;
    codePlaceholder?: string;
    codeLength?: number;
    otpMode?: "numeric" | "alphanumeric";
    otpMask?: boolean;
    otpGroupSize?: number;
    otpSeparator?: React.ReactNode;
    otpSize?: "sm" | "md" | "lg";
    otpVariant?: "default" | "filled" | "underline";
    resendLabel?: string;
    onResend?: () => Promise<void> | void;
    backToLoginHref?: string;
    backToLoginLabel?: string;
    onBackToLogin?: () => void;
};
