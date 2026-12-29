export const SITE_NAME = "Supa UI";
export const PACKAGE_NAME = "supa-ui";
export const PACKAGE_VERSION = "0.4.1";

export const SITE_URL = (
    process.env.APP_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : undefined) ||
    "https://supa-ui-three.vercel.app"
).replace(/\/$/, "");

export const GITHUB_URL = "https://github.com/nanaelie/supa-ui";
export const NPM_URL = "https://www.npmjs.com/package/supa-ui";

export const DEFAULT_TITLE = "Supa UI – Scoped React & Next.js Component Library";
export const DEFAULT_DESCRIPTION =
    "Lightweight React & Next.js UI kit with scoped Tailwind CSS v4 (sui:), SupaUIProvider theming, PortalModal, 145 SVG icons, and Toastly notifications.";

export const SITE_KEYWORDS = [
    "supa-ui",
    "Supa UI",
    "React UI kit",
    "Next.js component library",
    "scoped Tailwind CSS",
    "Tailwind CSS v4 prefix",
    "sui prefix",
    "React design system",
    "TypeScript UI components",
    "PortalModal",
    "bottom sheet React",
    "Toastly",
    "React toast notifications",
    "SupaUIProvider",
    "SVG icon library React",
    "accessible React components",
    "open source UI kit"
];

export function serializeJsonLd(data: unknown): string {
    return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildRootJsonLd() {
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: SITE_URL,
                name: SITE_NAME,
                description: DEFAULT_DESCRIPTION,
                inLanguage: ["en", "fr"],
                publisher: {
                    "@id": `${SITE_URL}/#author`
                }
            },
            {
                "@type": "Person",
                "@id": `${SITE_URL}/#author`,
                name: "Nana Elie",
                url: GITHUB_URL
            },
            {
                "@type": "SoftwareApplication",
                "@id": `${SITE_URL}/#software`,
                name: SITE_NAME,
                alternateName: PACKAGE_NAME,
                applicationCategory: "DeveloperApplication",
                operatingSystem: "All",
                softwareVersion: PACKAGE_VERSION,
                license: "https://opensource.org/licenses/MIT",
                url: SITE_URL,
                downloadUrl: NPM_URL,
                codeRepository: GITHUB_URL,
                description: DEFAULT_DESCRIPTION,
                author: {
                    "@id": `${SITE_URL}/#author`
                },
                offers: {
                    "@type": "Offer",
                    price: "0",
                    priceCurrency: "USD"
                },
                featureList: [
                    "Strictly scoped Tailwind CSS v4 utilities using the sui: prefix and --sui-* CSS variables",
                    "Zero interference with host project global resets, html/body styles, or unprefixed Tailwind classes",
                    "Full theming and customisation via SupaUIProvider, 6 built-in presets, radius, density, defaults, and slot classNames/styles",
                    "PortalModal bottom-sheet and centered dialog component with bottom, responsive, and center placement modes",
                    "145 accessible SVG icons exported via the Icon component",
                    "Integrated Toastly notification system supporting toasts, promises, alerts, and confirm dialogs",
                    "TypeScript strict types and Next.js App Router SSR compatibility"
                ]
            },
            {
                "@type": "FAQPage",
                "@id": `${SITE_URL}/#faq`,
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "What is Supa UI?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Supa UI (npm package supa-ui) is an open-source React and Next.js UI component library featuring 25+ accessible components, full theming via SupaUIProvider, PortalModal bottom sheets, 145 built-in SVG icons, and Toastly notifications."
                        }
                    },
                    {
                        "@type": "Question",
                        name: "Does Supa UI conflict with an existing Tailwind CSS project?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "No. All internal Supa UI Tailwind CSS v4 utilities use the sui: prefix, all theme tokens use --sui-* custom properties, and all base resets and animations are strictly scoped to [data-supa-ui]. Consumer-passed className and classNames values are never prefixed."
                        }
                    },
                    {
                        "@type": "Question",
                        name: "How do I install and import Supa UI styles?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Run npm install supa-ui, then import supa-ui/styles.css once in your app entry point (such as app/layout.tsx or app/globals.css after @import 'tailwindcss';). It works in projects both with and without Tailwind CSS."
                        }
                    },
                    {
                        "@type": "Question",
                        name: "How do I customize Supa UI components globally or per slot?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wrap your app with SupaUIProvider to configure light/dark/system mode, color tokens or SUPA_UI_PRESETS, radius, density, and global component defaults. Every component also accepts classNames and styles props to override individual slots with your own unprefixed classes."
                        }
                    },
                    {
                        "@type": "Question",
                        name: "How do I keep PortalModal docked to the bottom on desktop?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Pass placement=\"bottom\" to PortalModal. It also supports placement=\"responsive\" (bottom sheet on mobile, centered modal on desktop — default) and placement=\"center\" (centered everywhere)."
                        }
                    }
                ]
            }
        ]
    };
}
