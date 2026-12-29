import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const code = typeof body?.code === "string" ? body.code.trim() : "";

    if (!/^\d{6}$/.test(code)) {
        return NextResponse.json(
            {
                message: "Enter a valid 6-digit verification code.",
                fieldErrors: { code: "Code must contain 6 digits." }
            },
            { status: 400 }
        );
    }

    return NextResponse.json({
        ok: true,
        verified: true,
        receivedPayloadKeys: Object.keys(body ?? {})
    });
}
