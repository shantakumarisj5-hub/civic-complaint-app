
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import LogoutButton from "./logout-button";
import {
  Building2,
  ClipboardList,
  PlusCircle,
  ArrowRight,
  FileText,
  Clock,
  CheckCircle2,
} from "lucide-react";

export const instant = false;

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  const [totalComplaints, pendingComplaints, resolvedComplaints] =
    await Promise.all([
      prisma.complaint.count({
        where: { citizenId: session.user.id },
      }),
      prisma.complaint.count({
        where: {
          citizenId: session.user.id,
          status: "PENDING",
        },
      }),
      prisma.complaint.count({
        where: {
          citizenId: session.user.id,
          status: "RESOLVED",
        },
      }),
    ]);

  return (
    <main className="min-h-screen bg-[#f7f8fa]">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5 md:px-12">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white">
            <Building2 size={21} />
          </div>
          <span className="text-xl font-bold">
            Civic<span className="text-emerald-700">Connect</span>
          </span>
        </Link>

        <LogoutButton />
      </header>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
          Citizen dashboard
        </p>

        <h1 className="mt-3 text-3xl font-bold text-slate-900">
          Welcome, {session.user.name}
        </h1>

        <p className="mt-2 text-slate-500">
          Manage your civic complaints and follow their progress.
        </p>

        {/* Complaint statistics */}
        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Total complaints</p>
              <FileText className="text-emerald-600" size={21} />
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {totalComplaints}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Pending complaints</p>
              <Clock className="text-amber-600" size={21} />
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {pendingComplaints}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Resolved complaints</p>
              <CheckCircle2 className="text-emerald-600" size={21} />
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {resolvedComplaints}
            </p>
          </div>
        </div>

        {/* Complaint actions */}
        <div className="mt-9 grid gap-6 sm:grid-cols-2">
          <Link
            href="/dashboard/complaints/new"
            className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <PlusCircle size={24} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Report an issue
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Submit a new complaint about a civic problem in your area.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
              Submit complaint
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </span>
          </Link>

          <Link
            href="/dashboard/complaints"
            className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <ClipboardList size={24} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              My complaints
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              View your submitted complaints and track their current status.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
              View complaints
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </span>
          </Link>
        </div>

        {/* Account information */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-slate-900">
            Account information
          </h2>

          <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <p className="text-slate-500">
              Name:{" "}
              <span className="font-medium text-slate-900">
                {session.user.name}
              </span>
            </p>

            <p className="text-slate-500">
              Email:{" "}
              <span className="font-medium text-slate-900">
                {session.user.email}
              </span>
            </p>

            <p className="text-slate-500">
              Role:{" "}
              <span className="font-medium text-emerald-700">
                {session.user.role}
              </span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
