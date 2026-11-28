
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

async function checkAdmin() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      error: NextResponse.json(
        { message: "Authentication required." },
        { status: 401 }
      ),
    };
  }

  // Verify the user's current role directly from the database.
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      role: true,
    },
  });

  if (!user) {
    return {
      error: NextResponse.json(
        { message: "User account not found." },
        { status: 401 }
      ),
    };
  }

  if (user.role !== "ADMIN") {
    return {
      error: NextResponse.json(
        { message: "Admin access required." },
        { status: 403 }
      ),
    };
  }

  return { user };
}

export async function GET() {
  try {
    const auth = await checkAdmin();

    if (auth.error) return auth.error;

    const departments = await prisma.department.findMany({
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        description: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      { departments },
      {
        status: 200,
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );
  } catch (error) {
    console.error("Department GET error:", error);

    return NextResponse.json(
      { message: "Unable to retrieve departments." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const auth = await checkAdmin();

    if (auth.error) return auth.error;

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid JSON request body." },
        { status: 400 }
      );
    }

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

    if (
      body.name !== undefined &&
      typeof body.name !== "string"
    ) {
      return NextResponse.json(
        { message: "Department name must be text." },
        { status: 400 }
      );
    }

    if (
      body.description !== undefined &&
      body.description !== null &&
      typeof body.description !== "string"
    ) {
      return NextResponse.json(
        { message: "Description must be text." },
        { status: 400 }
      );
    }

    const name = body.name?.trim() || "";
    const description = body.description?.trim() || "";

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        {
          message:
            "Department name must contain 2–100 characters.",
        },
        { status: 400 }
      );
    }

    if (description.length > 500) {
      return NextResponse.json(
        {
          message:
            "Description cannot exceed 500 characters.",
        },
        { status: 400 }
      );
    }

    const department = await prisma.department.create({
      data: {
        name,
        description: description || null,
      },
      select: {
        id: true,
        name: true,
        description: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        message: "Department created successfully.",
        department,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error?.code === "P2002") {
      return NextResponse.json(
        { message: "This department already exists." },
        { status: 409 }
      );
    }

    console.error("Department POST error:", error);

    return NextResponse.json(
      { message: "Unable to create department." },
      { status: 500 }
    );
  }
}
