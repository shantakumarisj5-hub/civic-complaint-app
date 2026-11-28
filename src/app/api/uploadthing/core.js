
import { createUploadthing } from "uploadthing/next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

const f = createUploadthing();

export const ourFileRouter = {
  complaintImage: f({
    image: {
      maxFileSize: "4MB",
      maxFileCount: 1,
    },
  })
    .middleware(async () => {
      // 1. Verify authentication
      const session = await getServerSession(authOptions);

      if (!session?.user?.id) {
        throw new Error("Authentication required.");
      }

      // 2. Verify the user's current role in the database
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
        throw new Error("User account not found.");
      }

      // 3. Only citizens can upload complaint evidence
      if (user.role !== "CITIZEN") {
        throw new Error("Only citizens can upload complaint images.");
      }

      // 4. Pass trusted server-side metadata
      return {
        userId: user.id,
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // UploadThing calls this after a successful upload
      return {
        uploadedBy: metadata.userId,
        url: file.ufsUrl,
      };
    }),
};
