
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import {
  ShieldCheck,
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Building2,
} from "lucide-react";

export const instant = false;

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  const [total, pending, inProgress, resolved, rejected] =
    await Promise.all([
      prisma.complaint.count(),
      prisma.complaint.count({ where: { status: "PENDING" } }),
      prisma.complaint.count({ where: { status: "IN_PROGRESS" } }),
      prisma.complaint.count({ where: { status: "RESOLVED" } }),
      prisma.complaint.count({ where: { status: "REJECTED" } }),
    ]);

  const stats = [
    { label: "Total complaints", value: total, icon: ClipboardList, color: "text-slate-700", bg: "bg-slate-100" },
    { label: "Pending", value: pending, icon: Clock, color: "text-amber-700", bg: "bg-amber-50" },
    { label: "In progress", value: inProgress, icon: AlertCircle, color: "text-blue-700", bg: "bg-blue-50" },
    { label: "Resolved", value: resolved, icon: CheckCircle2, color: "text-emerald-700", bg: "bg-emerald-50" },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between border-b bg-white px-6 py-5 md:px-12">
        <Link href="/admin" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
            <ShieldCheck size={22} />
          </div>
          <span className="text-xl font-bold text-slate-900">
            Civic<span className="text-emerald-700">Connect</span>
            <span className="ml-2 text-xs font-semibold text-slate-400">ADMIN</span>
          </span>
        </Link>

        <Link
          href="/api/auth/signout"
          className="text-sm font-semibold text-slate-600"
        >
          Sign out
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
          Administration
        </p>

        <h1 className="mt-3 text-3xl font-bold text-slate-900">
          Welcome, {session.user.name}
        </h1>

        <p className="mt-2 text-slate-500">
          Monitor and manage civic complaints across the platform.
        </p>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}>
                  <Icon size={22} />
                </div>
                <p className="mt-5 text-sm text-slate-500">{stat.label}</p>
                <p className="mt-1 text-3xl font-bold text-slate-900">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Link
            href="/admin/complaints"
            className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-emerald-300 hover:shadow-md"
          >
            <ClipboardList className="text-emerald-700" size={28} />
            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Complaint management
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Review citizen reports, assign departments and update complaint statuses.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
              Manage complaints <ArrowRight size={16} />
            </span>
          </Link>

          <Link
            href="/admin/departments"
            className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-emerald-300 hover:shadow-md"
          >
            <Building2 className="text-emerald-700" size={28} />
            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Department management
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Create and organize departments responsible for civic services.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
              Manage departments <ArrowRight size={16} />
            </span>
          </Link>
        </div>

        <p className="mt-8 text-sm text-slate-500">
          Rejected complaints: <strong>{rejected}</strong>
        </p>
      </section>
    </main>
  );
}
