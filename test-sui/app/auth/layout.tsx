import type { Metadata } from "next";
import type { ReactNode } from "react";
import { serializeJsonLd, SITE_NAME, SITE_URL } from "../../lib/seo";

const TITLE = "Authentication Forms";
const DESCRIPTION =
    "Reusable LoginForm, SignupForm, ForgotPasswordForm, ResetPasswordForm, VerifyOtpForm, AuthForm, and segmented OtpInput with custom payload, responseType, and safe redirect handling.";

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: {
        canonical: "/auth"
    },
    openGraph: {
        title: `${TITLE} – ${SITE_NAME}`,
        description: DESCRIPTION,
        url: `${SITE_URL}/auth`,
        type: "website"
    },
    twitter: {
        card: "summary_large_image",
        title: `${TITLE} – ${SITE_NAME}`,
        description: DESCRIPTION
    }
};

export default function AuthLayout({ children }: { children: ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Auth", item: `${SITE_URL}/auth` }
        ]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
            />
            {children}
        </>
    );
}
