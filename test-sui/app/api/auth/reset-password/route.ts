import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const password = typeof body?.password === "string" ? body.password : "";

    if (password.length < 8) {
        return NextResponse.json(
            {
                message: "Password is too short.",
                fieldErrors: { password: "Must be at least 8 characters." }
            },
            { status: 400 }
        );
    }

    return NextResponse.json({
        ok: true,
        message: "Password updated (demo response).",
        receivedPayloadKeys: Object.keys(body ?? {})
    });
}
