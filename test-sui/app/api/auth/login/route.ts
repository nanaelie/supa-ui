import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!email || !password) {
        return NextResponse.json(
            {
                message: "Email and password are required.",
                fieldErrors: {
                    ...(!email ? { email: "Email is required." } : {}),
                    ...(!password ? { password: "Password is required." } : {})
                }
            },
            { status: 400 }
        );
    }

    if (password === "wrong") {
        return NextResponse.json(
            {
                message: "Invalid credentials.",
                fieldErrors: { password: "Incorrect password (tip: try any other password)." }
            },
            { status: 401 }
        );
    }

    const mode = request.headers.get("x-demo-response");
    if (mode === "empty") {
        return new NextResponse(null, { status: 204 });
    }
    if (mode === "text") {
        return new NextResponse(`Signed in as ${email}`, {
            status: 200,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
    }

    return NextResponse.json({
        ok: true,
        user: { email, name: email.split("@")[0] || "Demo User" },
        redirectTo: "/layouts",
        receivedPayloadKeys: Object.keys(body ?? {})
    });
}
