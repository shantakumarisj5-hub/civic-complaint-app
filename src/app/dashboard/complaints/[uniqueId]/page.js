
import { getServerSession } from "next-auth";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  CheckCircle2,
  Clock,
} from "lucide-react";

export const instant = false;

export default async function ComplaintDetailsPage({ params }) {
  const session = await getServerSession(authOptions);

  if (!session?.user) redirect("/login");

  const { uniqueId } = await params;

  const complaint = await prisma.complaint.findFirst({
    where: {
      uniqueId,
      citizenId: session.user.id,
    },
    include: {
      department: true,
      statusHistory: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!complaint) notFound();

  const statusStyles = {
    PENDING: "bg-amber-50 text-amber-700",
    IN_PROGRESS: "bg-blue-50 text-blue-700",
    RESOLVED: "bg-emerald-50 text-emerald-700",
    REJECTED: "bg-red-50 text-red-700",
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/dashboard/complaints"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-700"
        >
          <ArrowLeft size={17} /> Back to complaints
        </Link>

        <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-bold tracking-widest text-emerald-700">
            COMPLAINT TRACKING
          </p>

          <h1 className="mt-3 text-2xl font-bold text-slate-900">
            {complaint.title}
          </h1>

          <p className="mt-2 break-all text-sm text-slate-500">
            Tracking ID: {complaint.uniqueId}
          </p>

          <span className={`mt-5 inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${statusStyles[complaint.status] || "bg-slate-100 text-slate-700"}`}>
            {complaint.status.replace("_", " ")}
          </span>

          <div className="mt-7 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-400">Category</p>
              <p className="mt-1 font-semibold text-slate-800">
                {complaint.category}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">Department</p>
              <p className="mt-1 font-semibold text-slate-800">
                {complaint.department?.name || "Not assigned yet"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">Submitted on</p>
              <p className="mt-1 flex items-center gap-2 font-semibold text-slate-800">
                <CalendarDays size={15} />
                {new Date(complaint.createdAt).toLocaleDateString("en-IN")}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">Location</p>
              <p className="mt-1 flex items-center gap-2 font-semibold text-slate-800">
                <MapPin size={15} />
                {complaint.location || "Not provided"}
              </p>
            </div>
          </div>

          <div className="mt-7 border-t border-slate-100 pt-6">
            <h2 className="font-bold text-slate-900">Description</h2>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">
              {complaint.description}
            </p>
          </div>

          {complaint.imageUrl && (
            <div className="mt-7 border-t border-slate-100 pt-6">
              <h2 className="font-bold text-slate-900">Evidence image</h2>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={complaint.imageUrl}
                alt="Complaint evidence"
                className="mt-3 max-h-80 rounded-xl border border-slate-200 object-contain"
              />
            </div>
          )}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Clock size={19} className="text-emerald-700" />
            Status history
          </h2>

          <div className="mt-6 space-y-6">
            {complaint.statusHistory.map((item) => (
              <div key={item.id} className="flex gap-3">
                <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-emerald-600" />
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    {item.status.replace("_", " ")}
                  </p>
                  {item.note && (
                    <p className="mt-1 text-sm text-slate-500">{item.note}</p>
                  )}
                  <p className="mt-1 text-xs text-slate-400">
                    {new Date(item.createdAt).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            ))}

            {complaint.statusHistory.length === 0 && (
              <p className="text-sm text-slate-500">
                No status updates available.
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
