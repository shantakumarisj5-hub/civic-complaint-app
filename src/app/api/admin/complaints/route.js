
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

const ALLOWED_STATUSES = [
  "PENDING",
  "IN_PROGRESS",
  "RESOLVED",
  "REJECTED",
];

// Verify the user's current database role.
async function requireAdmin() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      error: NextResponse.json(
        { message: "Authentication required." },
        { status: 401 }
      ),
    };
  }

  const user = await prisma.user.findUnique({
    where: {
      id: session.user.id,
    },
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

  return { session };
}

// GET: Fetch all complaints and departments.
export async function GET() {
  try {
    const auth = await requireAdmin();

    if (auth.error) return auth.error;

    const [complaints, departments] = await Promise.all([
      prisma.complaint.findMany({
        orderBy: {
          createdAt: "desc",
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
          updatedAt: true,
          departmentId: true,

          citizen: {
            select: {
              name: true,
              email: true,
            },
          },

          department: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      }),

      prisma.department.findMany({
        orderBy: {
          name: "asc",
        },
        select: {
          id: true,
          name: true,
        },
      }),
    ]);

    return NextResponse.json(
      {
        complaints,
        departments,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );
  } catch (error) {
    console.error("Admin complaints GET error:", error);

    return NextResponse.json(
      { message: "Unable to load complaints." },
      { status: 500 }
    );
  }
}

// PATCH: Update complaint status and department.
export async function PATCH(request) {
  try {
    const auth = await requireAdmin();

    if (auth.error) return auth.error;

    // Safely parse JSON.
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

    const { id, status } = body;

    // Validate complaint ID.
    if (
      typeof id !== "string" ||
      !id.trim() ||
      id.length > 100
    ) {
      return NextResponse.json(
        { message: "A valid complaint ID is required." },
        { status: 400 }
      );
    }

    // Validate status.
    if (
      typeof status !== "string" ||
      !ALLOWED_STATUSES.includes(status)
    ) {
      return NextResponse.json(
        { message: "Invalid complaint status." },
        { status: 400 }
      );
    }

    // Check whether departmentId was supplied.
    const hasDepartmentId = Object.hasOwn(
      body,
      "departmentId"
    );

    if (
      hasDepartmentId &&
      body.departmentId !== null &&
      (
        typeof body.departmentId !== "string" ||
        !body.departmentId.trim() ||
        body.departmentId.length > 100
      )
    ) {
      return NextResponse.json(
        { message: "Invalid department ID." },
        { status: 400 }
      );
    }

    const complaintId = id.trim();

    const departmentId = hasDepartmentId
      ? body.departmentId || null
      : undefined;

    // Verify complaint exists.
    const existing = await prisma.complaint.findUnique({
      where: {
        id: complaintId,
      },
      select: {
        id: true,
        status: true,
        departmentId: true,
      },
    });

    if (!existing) {
      return NextResponse.json(
        { message: "Complaint not found." },
        { status: 404 }
      );
    }

    // Verify selected department exists.
    if (departmentId) {
      const department = await prisma.department.findUnique({
        where: {
          id: departmentId,
        },
        select: {
          id: true,
        },
      });

      if (!department) {
        return NextResponse.json(
          { message: "Selected department does not exist." },
          { status: 400 }
        );
      }
    }

    const statusChanged = existing.status !== status;

    const departmentChanged =
      hasDepartmentId &&
      (existing.departmentId || null) !==
        (departmentId || null);

    // Update only the supplied fields.
    const updateData = {
      status,
    };

    if (hasDepartmentId) {
      updateData.departmentId = departmentId;
    }

    // Update complaint and status history atomically.
    const updated = await prisma.$transaction(async (tx) => {
      const complaint = await tx.complaint.update({
        where: {
          id: complaintId,
        },
        data: updateData,
        select: {
          id: true,
          uniqueId: true,
          title: true,
          status: true,
          departmentId: true,
          updatedAt: true,
        },
      });

      // Record history only when status actually changes.
      if (statusChanged) {
        await tx.statusHistory.create({
          data: {
            status,
            note: `Status updated by administrator to ${status.replaceAll("_", " ")}.`,
            complaintId,
            updatedById: auth.session.user.id,
          },
        });
      }

      return complaint;
    });

    return NextResponse.json(
      {
        message: "Complaint updated successfully.",
        complaint: updated,
        statusChanged,
        departmentChanged,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );
  } catch (error) {
    console.error("Admin complaints PATCH error:", error);

    return NextResponse.json(
      { message: "Unable to update complaint." },
      { status: 500 }
    );
  }
}
