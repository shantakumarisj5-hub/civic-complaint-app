
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import {
  ArrowLeft,
  Plus,
  FileText,
  Clock,
  ArrowRight,
} from "lucide-react";

export const instant = false;

export default async function ComplaintsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) redirect("/login");

  const complaints = await prisma.complaint.findMany({
    where: { citizenId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  const statusStyles = {
    PENDING: "bg-amber-50 text-amber-700",
    IN_PROGRESS: "bg-blue-50 text-blue-700",
    RESOLVED: "bg-emerald-50 text-emerald-700",
    REJECTED: "bg-red-50 text-red-700",
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
          <ArrowLeft size={16} /> Dashboard
        </Link>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">My complaints</h1>
            <p className="mt-2 text-sm text-slate-500">
              Track all civic issues reported through CivicConnect.
            </p>
          </div>

          <Link
            href="/dashboard/complaints/new"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            <Plus size={17} /> New complaint
          </Link>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <FileText className="text-emerald-700" />
            <div>
              <p className="text-sm text-slate-500">Total complaints</p>
              <p className="text-2xl font-bold text-slate-900">
                {complaints.length}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {complaints.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <FileText size={36} className="mx-auto text-slate-400" />
              <h2 className="mt-4 text-lg font-bold text-slate-900">
                No complaints found
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Submit your first complaint to get started.
              </p>
              <Link
                href="/dashboard/complaints/new"
                className="mt-5 inline-flex rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white"
              >
                Report an issue
              </Link>
            </div>
          ) : (
            complaints.map((complaint) => (
              <Link
                key={complaint.id}
                href={`/dashboard/complaints/${encodeURIComponent(complaint.uniqueId)}`}
                className="block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-emerald-700">
                      {complaint.uniqueId}
                    </p>
                    <h2 className="mt-2 text-lg font-bold text-slate-900">
                      {complaint.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {complaint.category}
                    </p>
                  </div>

                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyles[complaint.status] || "bg-slate-100 text-slate-700"}`}>
                    {complaint.status.replace("_", " ")}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span className="flex items-center gap-2">
                    <Clock size={14} />
                    {new Date(complaint.createdAt).toLocaleDateString("en-IN")}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-emerald-700">
                    Track complaint <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
