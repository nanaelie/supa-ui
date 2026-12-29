import type {
    AuthError,
    AuthFieldErrors,
    AuthFormValues,
    AuthMessages,
    AuthRequestOptions,
    AuthResponseType
} from "./types";

export const DEFAULT_AUTH_MESSAGES: AuthMessages = {
    required: "This field is required.",
    invalidEmail: "Please enter a valid email address.",
    minLength: "Must be at least {min} characters.",
    passwordMismatch: "Passwords do not match.",
    networkError: "Unable to reach the server. Please try again.",
    genericError: "Request failed. Please check your information and try again.",
    genericSuccess: "Success.",
    invalidRedirect: "Blocked unsafe redirect destination.",
    showPassword: "Show password",
    hidePassword: "Hide password"
};

/**
 * Validates redirect destinations to prevent open redirects and javascript:/data: URLs.
 * Allows relative paths starting with a single "/" or same-origin URLs by default.
 */
export function isSafeRedirectUrl(url: string, allowExternal = false): boolean {
    const trimmed = url.trim();
    if (!trimmed || /[\u0000-\u001F\u007F]/.test(trimmed)) return false;

    // Relative same-origin path: must start with "/" and not "//" or "/\"
    if (trimmed.startsWith("/")) {
        return !trimmed.startsWith("//") && !trimmed.startsWith("/\\");
    }

    try {
        const parsed = new URL(trimmed, typeof window !== "undefined" ? window.location.origin : "http://localhost");
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
            return false;
        }
        if (allowExternal) return true;
        if (typeof window === "undefined") return false;
        return parsed.origin === window.location.origin;
    } catch {
        return false;
    }
}

export async function parseAuthResponse<T>(response: Response, responseType: AuthResponseType): Promise<T> {
    if (responseType === "raw") {
        return response as unknown as T;
    }
    if (responseType === "empty" || response.status === 204) {
        return undefined as T;
    }
    if (responseType === "text") {
        return (await response.text()) as unknown as T;
    }

    // Default: JSON (fallback gracefully to text when server returns empty or non-JSON body)
    const contentType = response.headers.get("content-type") ?? "";
    const text = await response.text();
    if (!text) return undefined as T;
    if (contentType.includes("application/json") || text.trim().startsWith("{") || text.trim().startsWith("[")) {
        try {
            return JSON.parse(text) as T;
        } catch {
            return text as unknown as T;
        }
    }
    return text as unknown as T;
}

export function defaultExtractError(
    payload: unknown,
    response: Response,
    fallback = DEFAULT_AUTH_MESSAGES.genericError
): { message: string; fieldErrors?: AuthFieldErrors } {
    if (typeof payload === "string" && payload.trim()) {
        return { message: payload.trim() };
    }

    if (payload && typeof payload === "object") {
        const record = payload as Record<string, unknown>;
        const fieldErrors: AuthFieldErrors = {};

        const candidateMaps = [record.fieldErrors, record.errors];
        for (const map of candidateMaps) {
            if (map && typeof map === "object" && !Array.isArray(map)) {
                for (const [key, value] of Object.entries(map as Record<string, unknown>)) {
                    if (typeof value === "string" && value.trim()) {
                        fieldErrors[key] = value;
                    } else if (Array.isArray(value) && typeof value[0] === "string") {
                        fieldErrors[key] = value[0];
                    }
                }
            }
        }

        const rawMessage =
            (typeof record.message === "string" && record.message) ||
            (typeof record.error === "string" && record.error) ||
            (typeof record.detail === "string" && record.detail) ||
            (record.error &&
            typeof record.error === "object" &&
            typeof (record.error as Record<string, unknown>).message === "string"
                ? ((record.error as Record<string, unknown>).message as string)
                : undefined);

        return {
            message: rawMessage || response.statusText || fallback,
            fieldErrors: Object.keys(fieldErrors).length > 0 ? fieldErrors : undefined
        };
    }

    return { message: response.statusText || fallback };
}

export async function submitAuthRequest<T = unknown>({
    endpoint,
    method = "POST",
    responseType = "json",
    headers,
    credentials = "same-origin",
    body,
    signal,
    extractError,
    messages
}: AuthRequestOptions<T>): Promise<{ data: T; response: Response }> {
    const mergedMessages = { ...DEFAULT_AUTH_MESSAGES, ...messages };
    const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
    const isSearchParams = typeof URLSearchParams !== "undefined" && body instanceof URLSearchParams;
    const isRawBody =
        typeof body === "string" ||
        isFormData ||
        isSearchParams ||
        (typeof Blob !== "undefined" && body instanceof Blob);

    const requestHeaders = new Headers(headers);
    if (!requestHeaders.has("Accept")) {
        requestHeaders.set(
            "Accept",
            responseType === "text" ? "text/plain, */*" : "application/json, text/plain;q=0.9, */*;q=0.8"
        );
    }
    if (!isFormData && !isSearchParams && !requestHeaders.has("Content-Type") && body !== undefined) {
        requestHeaders.set("Content-Type", "application/json");
    }

    let response: Response;
    try {
        response = await fetch(endpoint, {
            method,
            headers: requestHeaders,
            credentials,
            signal,
            body: body === undefined ? undefined : isRawBody ? (body as BodyInit) : JSON.stringify(body)
        });
    } catch (err) {
        const error: AuthError = {
            message: mergedMessages.networkError,
            raw: err
        };
        throw error;
    }

    if (!response.ok) {
        const errorPayload = await parseAuthResponse<unknown>(response, "json").catch(() => undefined);
        const extracted = extractError?.(errorPayload, response);
        const fallback = defaultExtractError(errorPayload, response, mergedMessages.genericError);
        const authError: AuthError = {
            message: extracted?.message || fallback.message,
            status: response.status,
            fieldErrors: extracted?.fieldErrors ?? fallback.fieldErrors,
            raw: errorPayload
        };
        throw Object.assign(new Error(authError.message), authError, { __response: response });
    }

    const data = await parseAuthResponse<T>(response, responseType);
    return { data, response };
}

export function resolveRedirectUrl<T>(
    redirectTo: string | ((data: T, values: AuthFormValues) => string | undefined | null) | undefined,
    data: T,
    values: AuthFormValues
): string | undefined {
    if (!redirectTo) return undefined;
    const target = typeof redirectTo === "function" ? redirectTo(data, values) : redirectTo;
    return target ? target.trim() : undefined;
}

export function executeSafeRedirect<T>(
    url: string,
    data: T,
    options: { allowExternal?: boolean; onRedirect?: (url: string, data: T) => void }
): boolean {
    const trimmed = url.trim();
    if (!isSafeRedirectUrl(trimmed, options.allowExternal)) {
        return false;
    }
    if (options.onRedirect) {
        options.onRedirect(trimmed, data);
        return true;
    }
    if (typeof window !== "undefined") {
        window.location.assign(trimmed);
        return true;
    }
    return false;
}
