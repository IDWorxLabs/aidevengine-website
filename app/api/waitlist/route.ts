import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, projectIdea } = body;

    if (!name?.trim() || !email?.trim()) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Placeholder: log submission until a real waitlist backend is connected
    console.log("[Waitlist]", {
      name: name.trim(),
      email: email.trim(),
      projectIdea: projectIdea?.trim() || "",
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "You're on the list. We'll be in touch soon.",
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
