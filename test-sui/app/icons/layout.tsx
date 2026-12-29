import type { Metadata } from "next";
import type { ReactNode } from "react";
import { serializeJsonLd, SITE_NAME, SITE_URL } from "../../lib/seo";

const TITLE = "145 SVG Icons";
const DESCRIPTION =
    "Browse, filter, and copy JSX for 145 accessible built-in SVG icons from Supa UI with live size and stroke-width preview.";

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: {
        canonical: "/icons"
    },
    openGraph: {
        title: `${TITLE} – ${SITE_NAME}`,
        description: DESCRIPTION,
        url: `${SITE_URL}/icons`,
        type: "website"
    },
    twitter: {
        card: "summary_large_image",
        title: `${TITLE} – ${SITE_NAME}`,
        description: DESCRIPTION
    }
};

export default function IconsLayout({ children }: { children: ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                name: `${TITLE} – ${SITE_NAME}`,
                url: `${SITE_URL}/icons`,
                description: DESCRIPTION,
                isPartOf: { "@id": `${SITE_URL}/#website` }
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
                    { "@type": "ListItem", position: 2, name: "Icons", item: `${SITE_URL}/icons` }
                ]
            }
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
