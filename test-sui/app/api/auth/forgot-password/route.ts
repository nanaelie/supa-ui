import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const email = typeof body?.email === "string" ? body.email.trim() : "";

    if (!email) {
        return NextResponse.json(
            { message: "Email is required.", fieldErrors: { email: "Email is required." } },
            { status: 400 }
        );
    }

    return NextResponse.json({
        ok: true,
        message: `Reset link simulated for ${email}.`,
        receivedPayloadKeys: Object.keys(body ?? {})
    });
}
