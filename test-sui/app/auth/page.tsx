"use client";

import { useEffect, useState } from "react";
import {
    Badge,
    Button,
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    Checkbox,
    ForgotPasswordForm,
    Header,
    Icon,
    Input,
    LoginForm,
    OtpInput,
    PageHeader,
    ResetPasswordForm,
    SignupForm,
    SupaUIProvider,
    Tabs,
    ToastlyProvider,
    toastly,
    VerifyOtpForm,
    type AuthError,
    type AuthFormVariant,
    type AuthResponseType
} from "supa-ui";

const VERSION = "v0.5.0";

type DemoResponse = {
    ok?: boolean;
    message?: string;
    user?: { email?: string; name?: string };
    redirectTo?: string;
    verified?: boolean;
    receivedPayloadKeys?: string[];
};

export default function AuthPage() {
    const [dark, setDark] = useState(false);
    const [activeTab, setActiveTab] = useState("login");
    const [variant, setVariant] = useState<AuthFormVariant>("card");
    const [responseType, setResponseType] = useState<AuthResponseType>("json");
    const [useCustomPayload, setUseCustomPayload] = useState(true);
    const [redirectTarget, setRedirectTarget] = useState("/layouts");
    const [otpVariant, setOtpVariant] = useState<"default" | "filled" | "underline">("default");
    const [otpMask, setOtpMask] = useState(false);
    const [standaloneOtp, setStandaloneOtp] = useState("");
    const [lastResult, setLastResult] = useState<string>("Aucune requête envoyée.");
    const [lastStatus, setLastStatus] = useState<"idle" | "success" | "error">("idle");

    useEffect(() => {
        const frame = window.requestAnimationFrame(() => {
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            setDark(document.documentElement.classList.contains("dark") || prefersDark);
        });
        return () => window.cancelAnimationFrame(frame);
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", dark);
    }, [dark]);

    const handleSuccess = (label: string, data: unknown) => {
        setLastStatus("success");
        setLastResult(
            JSON.stringify(
                {
                    form: label,
                    responseType,
                    data: data === undefined ? "(empty 204)" : data
                },
                null,
                2
            )
        );
        toastly.success(`${label} réussi.`);
    };

    const handleError = (label: string, error: AuthError) => {
        setLastStatus("error");
        setLastResult(
            JSON.stringify(
                {
                    form: label,
                    status: error.status ?? "validation",
                    message: error.message,
                    fieldErrors: error.fieldErrors
                },
                null,
                2
            )
        );
        toastly.error(error.message);
    };

    const handleRedirect = (url: string) => {
        toastly.info(`Redirection sécurisée interceptée : ${url}`);
    };

    const buildDemoPayload = useCustomPayload
        ? (values: Record<string, string | boolean>) => ({
              ...values,
              source: "supa-ui-playground",
              locale: "fr"
          })
        : undefined;

    const demoHeaders =
        activeTab === "login" && responseType !== "json"
            ? { "x-demo-response": responseType }
            : undefined;

    return (
        <SupaUIProvider theme={{ mode: dark ? "dark" : "light" }}>
            <ToastlyProvider position="bottom-right" maxVisible={3}>
                <div className="flex min-h-dvh flex-col bg-background text-foreground">
                    <Header
                        logo={
                            <div className="flex items-center gap-2">
                                <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                                    S
                                </span>
                                <span className="text-sm font-semibold">Supa UI</span>
                            </div>
                        }
                        segments={[
                            { label: "Playground", href: "/" },
                            { label: "Layouts", href: "/layouts" },
                            { label: "Icons", href: "/icons" },
                            { label: "Auth", active: true, badge: "New" }
                        ]}
                        actions={<Badge variant="primary">{VERSION}</Badge>}
                        utilities={
                            <Button
                                size="sm"
                                variant="outline"
                                leftIcon={<Icon name={dark ? "sun" : "moon"} size={16} />}
                                onClick={() => setDark((value) => !value)}
                                aria-pressed={dark}
                            >
                                <span className="hidden sm:inline">{dark ? "Mode clair" : "Mode sombre"}</span>
                            </Button>
                        }
                    />

                    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 p-4 sm:p-6">
                        <PageHeader
                            title="Authentication forms"
                            description="Composants d'authentification réutilisables avec envoi HTTP, gestion des réponses/erreurs serveur, payload personnalisé et redirection sécurisée."
                        />

                        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
                            <div className="flex flex-col gap-4">
                                <Tabs
                                    variant="segmented"
                                    size="sm"
                                    value={activeTab}
                                    onChange={setActiveTab}
                                    items={[
                                        {
                                            value: "login",
                                            label: "Login",
                                            content: (
                                                <div className="flex justify-center pt-4">
                                                    <LoginForm<DemoResponse>
                                                        endpoint="/api/auth/login"
                                                        responseType={responseType}
                                                        headers={demoHeaders}
                                                        variant={variant}
                                                        showRememberMe
                                                        redirectTo={redirectTarget || undefined}
                                                        onRedirect={handleRedirect}
                                                        buildPayload={buildDemoPayload}
                                                        onSuccess={(data) => handleSuccess("LoginForm", data)}
                                                        onError={(err) => handleError("LoginForm", err)}
                                                        onForgotPassword={() => setActiveTab("forgot")}
                                                        onSignup={() => setActiveTab("signup")}
                                                        successMessage={(data) =>
                                                            typeof data === "string"
                                                                ? data
                                                                : data?.user?.email
                                                                  ? `Connecté en tant que ${data.user.email}`
                                                                  : "Connexion réussie."
                                                        }
                                                    />
                                                </div>
                                            )
                                        },
                                        {
                                            value: "signup",
                                            label: "Signup",
                                            content: (
                                                <div className="flex justify-center pt-4">
                                                    <SignupForm<DemoResponse>
                                                        endpoint="/api/auth/signup"
                                                        variant={variant}
                                                        showTerms
                                                        redirectTo={redirectTarget || undefined}
                                                        onRedirect={handleRedirect}
                                                        buildPayload={buildDemoPayload}
                                                        onSuccess={(data) => handleSuccess("SignupForm", data)}
                                                        onError={(err) => handleError("SignupForm", err)}
                                                        onLogin={() => setActiveTab("login")}
                                                        successMessage="Compte créé (réponse simulée)."
                                                    />
                                                </div>
                                            )
                                        },
                                        {
                                            value: "forgot",
                                            label: "Forgot",
                                            content: (
                                                <div className="flex justify-center pt-4">
                                                    <ForgotPasswordForm<DemoResponse>
                                                        endpoint="/api/auth/forgot-password"
                                                        variant={variant}
                                                        buildPayload={buildDemoPayload}
                                                        onSuccess={(data) => handleSuccess("ForgotPasswordForm", data)}
                                                        onError={(err) => handleError("ForgotPasswordForm", err)}
                                                        onBackToLogin={() => setActiveTab("login")}
                                                    />
                                                </div>
                                            )
                                        },
                                        {
                                            value: "reset",
                                            label: "Reset",
                                            content: (
                                                <div className="flex justify-center pt-4">
                                                    <ResetPasswordForm<DemoResponse>
                                                        endpoint="/api/auth/reset-password"
                                                        variant={variant}
                                                        buildPayload={buildDemoPayload}
                                                        onSuccess={(data) => handleSuccess("ResetPasswordForm", data)}
                                                        onError={(err) => handleError("ResetPasswordForm", err)}
                                                        onBackToLogin={() => setActiveTab("login")}
                                                    />
                                                </div>
                                            )
                                        },
                                        {
                                            value: "otp",
                                            label: "OTP",
                                            content: (
                                                <div className="flex justify-center pt-4">
                                                    <VerifyOtpForm<DemoResponse>
                                                        endpoint="/api/auth/verify-otp"
                                                        identifier="demo@example.com"
                                                        variant={variant}
                                                        otpVariant={otpVariant}
                                                        otpMask={otpMask}
                                                        otpGroupSize={3}
                                                        buildPayload={buildDemoPayload}
                                                        onResend={() => {
                                                            toastly.info("Nouveau code simulé.");
                                                        }}
                                                        onSuccess={(data) => handleSuccess("VerifyOtpForm", data)}
                                                        onError={(err) => handleError("VerifyOtpForm", err)}
                                                        onBackToLogin={() => setActiveTab("login")}
                                                    />
                                                </div>
                                            )
                                        }
                                    ]}
                                />
                            </div>

                            <div className="flex flex-col gap-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Options du test</CardTitle>
                                        <CardDescription>
                                            Essayez le mot de passe <code className="font-mono">wrong</code> sur Login
                                            ou <code className="font-mono">taken@example.com</code> sur Signup pour voir
                                            la gestion d&apos;erreur serveur.
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex flex-col gap-4">
                                        <div className="flex flex-col gap-1.5">
                                            <span className="text-xs font-medium text-foreground-muted">Variant</span>
                                            <div className="flex gap-1">
                                                {(["card", "bordered", "plain"] as const).map((option) => (
                                                    <Button
                                                        key={option}
                                                        size="tiny"
                                                        variant={variant === option ? "primary" : "ghost"}
                                                        onClick={() => setVariant(option)}
                                                    >
                                                        {option}
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-1.5">
                                            <span className="text-xs font-medium text-foreground-muted">
                                                Response type (Login)
                                            </span>
                                            <div className="flex gap-1">
                                                {(["json", "text", "empty"] as const).map((option) => (
                                                    <Button
                                                        key={option}
                                                        size="tiny"
                                                        variant={responseType === option ? "primary" : "ghost"}
                                                        onClick={() => setResponseType(option)}
                                                    >
                                                        {option}
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>

                                        <Input
                                            label="redirectTo (intercepté en démo)"
                                            value={redirectTarget}
                                            onChange={(event) => setRedirectTarget(event.target.value)}
                                            hint="Testez aussi https://evil.example pour voir le blocage."
                                        />

                                        <Checkbox
                                            label="Activer custom buildPayload"
                                            description="Ajoute source et locale au payload JSON envoyé."
                                            checked={useCustomPayload}
                                            onChange={(event) => setUseCustomPayload(event.target.checked)}
                                        />

                                        <div className="flex flex-col gap-1.5 border-t border-border pt-3">
                                            <span className="text-xs font-medium text-foreground-muted">
                                                OtpInput variant
                                            </span>
                                            <div className="flex gap-1">
                                                {(["default", "filled", "underline"] as const).map((option) => (
                                                    <Button
                                                        key={option}
                                                        size="tiny"
                                                        variant={otpVariant === option ? "primary" : "ghost"}
                                                        onClick={() => setOtpVariant(option)}
                                                    >
                                                        {option}
                                                    </Button>
                                                ))}
                                            </div>
                                            <Checkbox
                                                label="Masquer les chiffres (PIN)"
                                                checked={otpMask}
                                                onChange={(event) => setOtpMask(event.target.checked)}
                                            />
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader>
                                        <CardTitle>OtpInput autonome</CardTitle>
                                        <CardDescription>Collez un code à 6 chiffres pour tester la saisie rapide.</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <OtpInput
                                            length={6}
                                            groupSize={3}
                                            variant={otpVariant}
                                            mask={otpMask}
                                            value={standaloneOtp}
                                            onChange={setStandaloneOtp}
                                            onComplete={(code) => toastly.success(`Code complet : ${code}`)}
                                            hint={standaloneOtp ? `Valeur : ${standaloneOtp.length} / 6` : "Ex. collez 482913"}
                                        />
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader>
                                        <div className="flex items-center justify-between gap-2">
                                            <CardTitle>Réponse serveur</CardTitle>
                                            <Badge
                                                variant={
                                                    lastStatus === "success"
                                                        ? "success"
                                                        : lastStatus === "error"
                                                          ? "danger"
                                                          : "outline"
                                                }
                                                size="sm"
                                            >
                                                {lastStatus === "idle" ? "En attente" : lastStatus}
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <pre className="max-h-72 overflow-auto rounded-lg border border-border bg-muted p-3 font-mono text-xs leading-relaxed text-foreground">
                                            <code>{lastResult}</code>
                                        </pre>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </main>
                </div>
            </ToastlyProvider>
        </SupaUIProvider>
    );
}
