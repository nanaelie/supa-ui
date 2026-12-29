import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import {
    buildRootJsonLd,
    DEFAULT_DESCRIPTION,
    DEFAULT_TITLE,
    GITHUB_URL,
    serializeJsonLd,
    SITE_KEYWORDS,
    SITE_NAME,
    SITE_URL
} from "../lib/seo";
import "./globals.css";
import "supa-ui/styles.css";

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#0b0f14" }
    ],
    width: "device-width",
    initialScale: 1
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: DEFAULT_TITLE,
        template: `%s – ${SITE_NAME}`
    },
    description: DEFAULT_DESCRIPTION,
    applicationName: SITE_NAME,
    keywords: SITE_KEYWORDS,
    authors: [{ name: "Nana Elie", url: GITHUB_URL }],
    creator: "Nana Elie",
    publisher: SITE_NAME,
    category: "technology",
    alternates: {
        canonical: "/",
        types: {
            "text/plain": `${SITE_URL}/llms.txt`
        }
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        alternateLocale: ["fr_FR"],
        url: SITE_URL,
        siteName: SITE_NAME,
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION
    },
    twitter: {
        card: "summary_large_image",
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1
        }
    }
};

export default function RootLayout({ children }: { children: ReactNode }) {
    const jsonLd = buildRootJsonLd();

    return (
        <html lang="en" className="h-full antialiased">
            <head>
                <link rel="help" type="text/plain" href="/llms.txt" title="LLM Summary" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
                />
            </head>
            <body className="min-h-full flex flex-col font-sans">{children}</body>
        </html>
    );
}
