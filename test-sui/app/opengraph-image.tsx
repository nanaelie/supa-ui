import { ImageResponse } from "next/og";
import { PACKAGE_VERSION } from "../lib/seo";

export const alt = "Supa UI – Scoped React & Next.js Component Library";
export const size = {
    width: 1200,
    height: 630
};
export const contentType = "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "64px 72px",
                    background: "linear-gradient(135deg, #0b1117 0%, #101820 55%, #0c221b 100%)",
                    color: "#f8fafc",
                    fontFamily: "sans-serif"
                }}
            >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                        <div
                            style={{
                                width: "56px",
                                height: "56px",
                                borderRadius: "14px",
                                background: "#3ecf8e",
                                color: "#032b1c",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "30px",
                                fontWeight: 800
                            }}
                        >
                            S
                        </div>
                        <div style={{ fontSize: "32px", fontWeight: 700, letterSpacing: "-0.02em" }}>Supa UI</div>
                    </div>
                    <div
                        style={{
                            display: "flex",
                            padding: "8px 18px",
                            borderRadius: "9999px",
                            border: "1px solid rgba(62, 207, 142, 0.4)",
                            background: "rgba(62, 207, 142, 0.14)",
                            color: "#6ee7b7",
                            fontSize: "22px",
                            fontWeight: 600
                        }}
                    >
                        {`v${PACKAGE_VERSION}`}
                    </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
                    <div
                        style={{
                            fontSize: "62px",
                            fontWeight: 800,
                            lineHeight: 1.08,
                            letterSpacing: "-0.03em"
                        }}
                    >
                        Scoped React &amp; Next.js UI Component Library
                    </div>
                    <div style={{ fontSize: "26px", color: "#94a3b8", lineHeight: 1.4 }}>
                        Zero CSS collisions with Tailwind v4 sui: prefix, full SupaUIProvider theming, PortalModal, 145
                        SVG icons, and Toastly notifications.
                    </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
                    {["sui: Scoped CSS", "SupaUIProvider", "PortalModal", "145 SVG Icons", "Toastly"].map((tag) => (
                        <div
                            key={tag}
                            style={{
                                padding: "10px 18px",
                                borderRadius: "10px",
                                background: "rgba(255,255,255,0.06)",
                                border: "1px solid rgba(255,255,255,0.12)",
                                color: "#e2e8f0",
                                fontSize: "20px",
                                fontWeight: 500
                            }}
                        >
                            {tag}
                        </div>
                    ))}
                </div>
            </div>
        ),
        { ...size }
    );
}
