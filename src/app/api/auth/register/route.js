
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9\s()-]{7,20}$/;

export async function POST(request) {
  try {
    // Reject malformed JSON.
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid request data." },
        { status: 400 }
      );
    }

    // Ensure the request body is an object.
    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { message: "Invalid request data." },
        { status: 400 }
      );
    }

    // Validate input types before processing.
    if (
      typeof body.name !== "string" ||
      typeof body.email !== "string" ||
      typeof body.password !== "string"
    ) {
      return NextResponse.json(
        { message: "Name, email and password are required." },
        { status: 400 }
      );
    }

    if (
      body.phone !== undefined &&
      body.phone !== null &&
      typeof body.phone !== "string"
    ) {
      return NextResponse.json(
        { message: "Invalid phone number." },
        { status: 400 }
      );
    }

    const name = body.name.trim();
    const email = body.email.trim().toLowerCase();
    const password = body.password;
    const phone = body.phone?.trim() || null;

    // Name validation.
    if (name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { message: "Name must contain 2–80 characters." },
        { status: 400 }
      );
    }

    // Email validation.
    if (email.length > 254 || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Password validation.
    if (password.length < 8 || password.length > 72) {
      return NextResponse.json(
        {
          message:
            "Password must contain between 8 and 72 characters.",
        },
        { status: 400 }
      );
    }

    // Reject passwords containing only whitespace.
    if (!password.trim()) {
      return NextResponse.json(
        { message: "Please choose a valid password." },
        { status: 400 }
      );
    }

    // Optional phone validation.
    if (phone && !PHONE_REGEX.test(phone)) {
      return NextResponse.json(
        { message: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    // Check whether the email is already registered.
    const existingUser = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existingUser) {
      return NextResponse.json(
        {
          message: "An account with this email already exists.",
        },
        { status: 409 }
      );
    }

    // Hash password before storing it.
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create account.
    // Role is intentionally omitted so Prisma defaults to CITIZEN.
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        message: "Your CivicConnect account has been created.",
        user,
      },
      {
        status: 201,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    // Handle duplicate email, including simultaneous registrations.
    if (error?.code === "P2002") {
      return NextResponse.json(
        {
          message: "An account with this email already exists.",
        },
        { status: 409 }
      );
    }

    console.error("Registration error:", error);

    return NextResponse.json(
      {
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
