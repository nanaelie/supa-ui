import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!email || !password) {
        return NextResponse.json(
            {
                message: "Please complete all required fields.",
                fieldErrors: {
                    ...(!email ? { email: "Email is required." } : {}),
                    ...(!password ? { password: "Password is required." } : {})
                }
            },
            { status: 400 }
        );
    }

    if (email.toLowerCase() === "taken@example.com") {
        return NextResponse.json(
            {
                message: "An account with this email already exists.",
                fieldErrors: { email: "Email is already registered." }
            },
            { status: 409 }
        );
    }

    return NextResponse.json(
        {
            ok: true,
            user: { email, name: name || "New Member" },
            redirectTo: "/",
            receivedPayloadKeys: Object.keys(body ?? {})
        },
        { status: 201 }
    );
}
