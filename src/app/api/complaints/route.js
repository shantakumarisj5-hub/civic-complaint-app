
import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

const ALLOWED_CATEGORIES = [
  "Roads & Potholes",
  "Water Supply",
  "Streetlights",
  "Waste Management",
  "Drainage & Sewage",
  "Public Safety",
  "Other",
];

function isString(value) {
  return typeof value === "string";
}

export async function POST(request) {
  try {
    // 1. Authenticate user
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Please sign in to submit a complaint." },
        { status: 401 }
      );
    }

    // 2. Only citizens can submit complaints
    if (session.user.role !== "CITIZEN") {
      return NextResponse.json(
        { message: "Only citizens can submit complaints." },
        { status: 403 }
      );
    }

    // 3. Safely parse request body
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid request data." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { message: "Invalid request data." },
        { status: 400 }
      );
    }

    // 4. Validate input types
    if (
      !isString(body.title) ||
      !isString(body.description) ||
      !isString(body.category)
    ) {
      return NextResponse.json(
        { message: "Title, description and category are required." },
        { status: 400 }
      );
    }

    if (
      body.location !== undefined &&
      body.location !== null &&
      !isString(body.location)
    ) {
      return NextResponse.json(
        { message: "Invalid location." },
        { status: 400 }
      );
    }

    if (
      body.imageUrl !== undefined &&
      body.imageUrl !== null &&
      !isString(body.imageUrl)
    ) {
      return NextResponse.json(
        { message: "Invalid image URL." },
        { status: 400 }
      );
    }

    // 5. Normalize input
    const title = body.title.trim();
    const description = body.description.trim();
    const category = body.category.trim();
    const location = body.location?.trim() || null;
    const imageUrl = body.imageUrl?.trim() || null;

    // 6. Validate required fields
    if (!title || !description || !category) {
      return NextResponse.json(
        { message: "Title, description and category are required." },
        { status: 400 }
      );
    }

    // 7. Validate title
    if (title.length < 5 || title.length > 120) {
      return NextResponse.json(
        { message: "Title must contain between 5 and 120 characters." },
        { status: 400 }
      );
    }

    // 8. Validate description
    if (description.length < 10 || description.length > 5000) {
      return NextResponse.json(
        { message: "Description must contain between 10 and 5000 characters." },
        { status: 400 }
      );
    }

    // 9. Validate category
    if (!ALLOWED_CATEGORIES.includes(category)) {
      return NextResponse.json(
        { message: "Please select a valid complaint category." },
        { status: 400 }
      );
    }

    // 10. Validate location
    if (location && location.length > 300) {
      return NextResponse.json(
        { message: "Location must not exceed 300 characters." },
        { status: 400 }
      );
    }

    // 11. Validate image URL
    if (imageUrl) {
      try {
        const parsedUrl = new URL(imageUrl);

        if (parsedUrl.protocol !== "https:") {
          throw new Error("HTTPS is required.");
        }

        if (parsedUrl.username || parsedUrl.password) {
          throw new Error("Credentials in URLs are not allowed.");
        }
      } catch {
        return NextResponse.json(
          { message: "Please provide a valid HTTPS image URL." },
          { status: 400 }
        );
      }
    }

    // 12. Generate unique complaint tracking ID
    const uniqueId = `CC-${Date.now()}-${randomBytes(8)
      .toString("hex")
      .toUpperCase()}`;

    // 13. Create complaint and initial history together
    const complaint = await prisma.complaint.create({
      data: {
        uniqueId,
        title,
        description,
        category,
        location,
        imageUrl,

        // Never accept status or citizenId from the browser
        status: "PENDING",
        citizenId: session.user.id,

        statusHistory: {
          create: {
            status: "PENDING",
            note: "Complaint submitted successfully.",
            updatedById: session.user.id,
          },
        },
      },

      select: {
        id: true,
        uniqueId: true,
        title: true,
        description: true,
        category: true,
        location: true,
        imageUrl: true,
        status: true,
        createdAt: true,
      },
    });

    // 14. Return successful response
    return NextResponse.json(
      {
        message: "Your complaint has been submitted successfully.",
        complaint,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Complaint submission error:", error);

    // Handle unlikely tracking ID collision
    if (error?.code === "P2002") {
      return NextResponse.json(
        { message: "Unable to generate a unique tracking ID. Please try again." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: "Unable to submit complaint. Please try again." },
      { status: 500 }
    );
  }
}
